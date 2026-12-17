const statusMessage = document.querySelector("#auth-status");

async function apiRequest(url, options = {}) {
  let response;
  try {
    response = await fetch(url, {
      credentials: "same-origin",
      ...options,
      headers: { ...(options.headers || {}), ...(options.body ? { "Content-Type": "application/json" } : {}) }
    });
  } catch {
    throw new Error("Nie można połączyć się z serwerem. Uruchom go poleceniem „npm start”.");
  }

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(result.error || "Wystąpił błąd.");
    error.status = response.status;
    error.code = result.code;
    throw error;
  }
  return result;
}

function showStatus(message, type = "error") {
  statusMessage.textContent = message;
  statusMessage.classList.toggle("success", type === "success");
}

function showVerificationForm(email) {
  const card = document.querySelector("#verification-card");
  document.querySelector("#verification-email").value = email;
  document.querySelector("#verification-recipient").textContent = `Wpisz kod wysłany na ${email}.`;
  card.hidden = false;
  document.querySelector("#verification-code").focus();
}

function openPanel(user) {
  if (user.role === "admin") {
    window.location.assign("panel-admina.html");
    return;
  }

  const query = new URLSearchParams(window.location.search);
  const configuration = query.get("konfiguracja");
  if (configuration && configuration.length <= 4000) {
    window.location.assign(`panel-klienta.html?${new URLSearchParams({ konfiguracja: configuration })}`);
    return;
  }

  const readySet = query.get("zestaw");
  if (readySet && /^[A-Za-z0-9-]{1,40}$/.test(readySet)) {
    window.location.assign(`panel-klienta.html?${new URLSearchParams({ zestaw: readySet })}`);
    return;
  }

  window.location.assign("panel-klienta.html");
}

async function redirectIfSignedIn() {
  try {
    const result = await apiRequest("/api/auth/me");
    openPanel(result.user);
  } catch (error) {
    if (error.status !== 401) showStatus(error.message);
  }
}

function bindAuthForm(formId, endpoint, submitLabel, onSuccess) {
  const form = document.querySelector(`#${formId}`);
  const submitButton = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    showStatus("");
    submitButton.disabled = true;
    submitButton.textContent = "Chwilka…";
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      const result = await apiRequest(endpoint, {
        method: "POST",
        body: JSON.stringify(data)
      });
      onSuccess(result, data);
    } catch (error) {
      showStatus(error.message);
      if (error.code === "email_not_confirmed") showVerificationForm(data.email);
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = submitLabel;
    }
  });
}

bindAuthForm("login-form", "/api/auth/login", "Zaloguj się", (result) => openPanel(result.user));
bindAuthForm("register-form", "/api/auth/register", "Załóż konto", (result) => {
  showVerificationForm(result.email);
  showStatus("Wysłaliśmy kod weryfikacyjny. Sprawdź również folder ze spamem.", "success");
});

const verificationForm = document.querySelector("#verification-form");
verificationForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  showStatus("");
  const button = verificationForm.querySelector('button[type="submit"]');
  button.disabled = true;
  button.textContent = "Sprawdzam kod…";
  const data = Object.fromEntries(new FormData(verificationForm).entries());

  try {
    const result = await apiRequest("/api/auth/verify-email", {
      method: "POST",
      body: JSON.stringify(data)
    });
    openPanel(result.user);
  } catch (error) {
    showStatus(error.message);
  } finally {
    button.disabled = false;
    button.textContent = "Potwierdź e-mail i kontynuuj";
  }
});

const resendButton = document.querySelector("#resend-code");
resendButton.addEventListener("click", async () => {
  showStatus("");
  resendButton.disabled = true;
  resendButton.textContent = "Wysyłam…";
  const email = document.querySelector("#verification-email").value;

  try {
    await apiRequest("/api/auth/resend-verification", {
      method: "POST",
      body: JSON.stringify({ email })
    });
    showStatus("Wysłaliśmy nowy kod. Poprzedni kod może już nie działać.", "success");
  } catch (error) {
    showStatus(error.message);
  } finally {
    resendButton.disabled = false;
    resendButton.textContent = "Wyślij nowy kod";
  }
});

redirectIfSignedIn();

export {}
