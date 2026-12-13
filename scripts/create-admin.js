const readline = require("node:readline/promises");
const { stdin, stdout } = require("node:process");
const { closeDatabase, initializeDatabase, normalizeEmail, setUserRole } = require("../server/database");
const { createAdminAuthUser, resendSignupCode } = require("../server/supabase-auth");

function askHidden(question) {
  if (!stdin.isTTY || typeof stdin.setRawMode !== "function") {
    throw new Error("Uruchom to polecenie w terminalu, aby bezpiecznie wpisać hasło.");
  }

  return new Promise((resolve, reject) => {
    let value = "";
    const onData = (chunk) => {
      for (const character of chunk) {
        if (character === "\u0003") {
          finish(new Error("Operacja anulowana."));
          return;
        }
        if (character === "\r" || character === "\n") {
          finish(null, value);
          return;
        }
        if (character === "\u007f" || character === "\b") {
          value = value.slice(0, -1);
        } else if (character >= " ") {
          value += character;
        }
      }
    };

    const finish = (error, result) => {
      stdin.removeListener("data", onData);
      stdin.setRawMode(false);
      stdin.pause();
      stdout.write("\n");
      if (error) reject(error);
      else resolve(result);
    };

    stdout.write(question);
    stdin.setEncoding("utf8");
    stdin.setRawMode(true);
    stdin.resume();
    stdin.on("data", onData);
  });
}

async function main() {
  const prompt = readline.createInterface({ input: stdin, output: stdout });
  try {
    await initializeDatabase();
    const name = (await prompt.question("Imię administratora: ")).trim();
    const email = normalizeEmail(await prompt.question("Adres e-mail administratora: "));
    prompt.close();

    if (name.length < 2 || name.length > 60) throw new Error("Imię musi mieć od 2 do 60 znaków.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) throw new Error("Podaj prawidłowy adres e-mail.");

    const password = await askHidden("Hasło administratora (min. 12 znaków): ");
    const confirmation = await askHidden("Powtórz hasło: ");
    if (password.length < 12 || Buffer.byteLength(password, "utf8") > 256) {
      throw new Error("Hasło musi mieć co najmniej 12 znaków i nie może przekraczać 256 bajtów.");
    }
    if (password !== confirmation) throw new Error("Hasła nie są takie same.");

    const user = await createAdminAuthUser({ name, email, password });
    if (!user.id) throw new Error("Supabase Auth nie zwrócił identyfikatora administratora.");
    if (await setUserRole(user.id, "admin") !== 1) {
      throw new Error("Nie udało się przypisać roli administratora.");
    }
    await resendSignupCode(email);
    stdout.write(`Utworzono konto administratora: ${email}\nKod weryfikacyjny został wysłany na ten adres.\n`);
  } finally {
    if (!prompt.closed) prompt.close();
    await closeDatabase();
  }
}

main().catch((error) => {
  console.error("Nie udało się utworzyć administratora:", error.message);
  process.exitCode = 1;
});
