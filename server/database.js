const { Pool } = require("pg");

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("Brak DATABASE_URL. Uzupełnij plik .env na podstawie .env.example.");
}

const pool = new Pool({
  connectionString,
  max: 10,
  connectionTimeoutMillis: 10000,
  idleTimeoutMillis: 30000
});

pool.on("error", (error) => {
  console.error("Błąd bezczynnego połączenia z Supabase:", error.message);
});

async function initializeDatabase() {
  await pool.query("SELECT 1");
  await pool.query("SELECT id FROM public.site_profiles LIMIT 0");
  await pool.query("SELECT token_hash FROM public.site_sessions LIMIT 0");
  await pool.query("SELECT id FROM public.site_requests LIMIT 0");
  await pool.query("SELECT payment_method, shipping_method FROM public.site_requests LIMIT 0");
  await pool.query("ALTER TABLE public.site_requests ADD COLUMN IF NOT EXISTS request_number TEXT");
  await pool.query("ALTER TABLE public.site_requests ADD COLUMN IF NOT EXISTS estimated_total NUMERIC");
  await pool.query("ALTER TABLE public.site_requests ADD COLUMN IF NOT EXISTS status_history JSONB NOT NULL DEFAULT '[]'::jsonb");
  await pool.query("DELETE FROM public.site_sessions WHERE expires_at <= $1", [Date.now()]);
}

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

async function findUserById(userId) {
  const result = await pool.query(`
    SELECT profiles.id, profiles.name, auth_users.email, profiles.role,
           profiles.created_at, profiles.email_verified_at,
           auth_users.email_confirmed_at
    FROM public.site_profiles AS profiles
    JOIN auth.users AS auth_users ON auth_users.id = profiles.id
    WHERE profiles.id = $1
  `, [userId]);
  return result.rows[0];
}

async function markEmailVerified(userId) {
  await pool.query(`
    UPDATE public.site_profiles
    SET email_verified_at = COALESCE(email_verified_at, $2)
    WHERE id = $1
  `, [userId, Date.now()]);
}

async function setUserRole(userId, role) {
  const result = await pool.query(`
    UPDATE public.site_profiles SET role = $2 WHERE id = $1
  `, [userId, role]);
  return result.rowCount;
}

async function createSession(tokenHash, userId, expiresAt) {
  await pool.query(`
    INSERT INTO public.site_sessions (token_hash, user_id, expires_at, created_at)
    VALUES ($1, $2, $3, $4)
  `, [tokenHash, userId, expiresAt, Date.now()]);
}

async function findSession(tokenHash) {
  const result = await pool.query(`
    SELECT profiles.id, profiles.name, auth_users.email, profiles.role, profiles.created_at,
           sessions.token_hash
    FROM public.site_sessions AS sessions
    JOIN public.site_profiles AS profiles ON profiles.id = sessions.user_id
    JOIN auth.users AS auth_users ON auth_users.id = profiles.id
    WHERE sessions.token_hash = $1
      AND sessions.expires_at > $2
      AND profiles.email_verified_at IS NOT NULL
      AND auth_users.email_confirmed_at IS NOT NULL
  `, [tokenHash, Date.now()]);
  return result.rows[0];
}

async function deleteSession(tokenHash) {
  await pool.query("DELETE FROM public.site_sessions WHERE token_hash = $1", [tokenHash]);
}

function withNumericDates(row) {
  return {
    ...row,
    created_at: Number(row.created_at),
    updated_at: Number(row.updated_at)
  };
}

async function listClientRequests(userId) {
  const result = await pool.query(`
    SELECT id, request_number, estimated_total, status_history,
           title, details, budget, payment_method, shipping_method, status, created_at, updated_at
    FROM public.site_requests
    WHERE user_id = $1
    ORDER BY created_at DESC
    LIMIT 200
  `, [userId]);
  return result.rows.map(withNumericDates);
}

async function addClientRequest({ userId, title, details, budget, paymentMethod, shippingMethod, estimatedTotal }) {
  const now = Date.now();
  const requestNumber = `ZN-${new Intl.NumberFormat("pl-PL", { useGrouping: false }).format(now).slice(-8)}-${Math.floor(Math.random() * 900 + 100)}`;
  const history = [{ status: "new", at: now, note: "Zgłoszenie utworzone" }];
  const result = await pool.query(`
    INSERT INTO public.site_requests
      (user_id, title, details, budget, payment_method, shipping_method, request_number,
       estimated_total, status_history, created_at, updated_at)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10, $11)
    RETURNING id, request_number, estimated_total, status_history,
              title, details, budget, payment_method, shipping_method, status, created_at, updated_at
  `, [userId, title, details, budget, paymentMethod, shippingMethod, requestNumber,
      estimatedTotal, JSON.stringify(history), now, now]);
  return withNumericDates(result.rows[0]);
}

async function listAdminRequests() {
  const result = await pool.query(`
    SELECT requests.id, requests.request_number, requests.estimated_total, requests.status_history,
           requests.title, requests.details, requests.budget,
           requests.payment_method, requests.shipping_method,
           requests.status, requests.created_at, requests.updated_at,
           profiles.id AS client_id, profiles.name AS client_name, auth_users.email AS client_email
    FROM public.site_requests AS requests
    JOIN public.site_profiles AS profiles ON profiles.id = requests.user_id
    JOIN auth.users AS auth_users ON auth_users.id = profiles.id
    ORDER BY requests.created_at DESC
    LIMIT 500
  `);
  return result.rows.map(withNumericDates);
}

async function listAdminUsers() {
  const result = await pool.query(`
    SELECT profiles.id, profiles.name, auth_users.email, profiles.created_at,
           COUNT(requests.id) AS request_count
    FROM public.site_profiles AS profiles
    JOIN auth.users AS auth_users ON auth_users.id = profiles.id
    LEFT JOIN public.site_requests AS requests ON requests.user_id = profiles.id
    WHERE profiles.role = 'client'
      AND profiles.email_verified_at IS NOT NULL
      AND auth_users.email_confirmed_at IS NOT NULL
    GROUP BY profiles.id, auth_users.email
    ORDER BY profiles.created_at DESC
    LIMIT 500
  `);
  return result.rows.map((row) => ({
    ...row,
    created_at: Number(row.created_at),
    request_count: Number(row.request_count)
  }));
}

async function getAdminCounts() {
  const result = await pool.query(`
    SELECT
      (
        SELECT COUNT(*)
        FROM public.site_profiles AS profiles
        JOIN auth.users AS auth_users ON auth_users.id = profiles.id
        WHERE profiles.role = 'client'
          AND profiles.email_verified_at IS NOT NULL
          AND auth_users.email_confirmed_at IS NOT NULL
      ) AS clients,
      (SELECT COUNT(*) FROM public.site_requests) AS requests
  `);
  return {
    clients: Number(result.rows[0].clients),
    requests: Number(result.rows[0].requests)
  };
}

async function setRequestStatus(id, status) {
  const now = Date.now();
  const result = await pool.query(`
    UPDATE public.site_requests
    SET status = $1,
        updated_at = $2,
        status_history = COALESCE(status_history, '[]'::jsonb) || $3::jsonb
    WHERE id = $4
  `, [status, now, JSON.stringify([{ status, at: now, note: "Zmieniono status zgłoszenia" }]), id]);
  return result.rowCount;
}

async function closeDatabase() {
  await pool.end();
}

module.exports = {
  addClientRequest,
  closeDatabase,
  createSession,
  deleteSession,
  findSession,
  findUserById,
  getAdminCounts,
  initializeDatabase,
  listAdminRequests,
  listAdminUsers,
  listClientRequests,
  markEmailVerified,
  normalizeEmail,
  setRequestStatus,
  setUserRole
};
