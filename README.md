# Składane z głową

## Konfiguracja Supabase

Wymagany jest Node.js 24 lub nowszy.

1. W Supabase otwórz **SQL Editor**, wklej zawartość `supabase/schema.sql` i uruchom ją. Skrypt tworzy tabele profili, sesji i zgłoszeń powiązane z `auth.users`; nie usuwa tabel z wcześniejszego schematu. Uruchom go ponownie po aktualizacji schematu, aby dodać nowe kolumny.
2. W ustawieniach Supabase Auth:
   - włącz potwierdzanie adresu e-mail dla dostawcy Email;
   - ustaw długość kodu OTP na 6 cyfr;
   - w szablonie **Confirm signup** umieść `{{ .Token }}`, aby e-mail zawierał kod OTP;
   - skonfiguruj SMTP w **Authentication → SMTP Settings**. Bez SMTP Supabase może ograniczać wysyłkę do testowych adresów.
3. Skopiuj `.env.example` jako `.env` i uzupełnij:
   - `DATABASE_URL` — serwerowy connection string PostgreSQL z Supabase;
   - `SUPABASE_URL` i `SUPABASE_PUBLISHABLE_KEY` — dane API z **Project Settings → API**. Jeśli projekt udostępnia tylko starszy klucz `anon`, wpisz go w `SUPABASE_ANON_KEY`;
   - `SUPABASE_SERVICE_ROLE_KEY` — wyłącznie do jednorazowego tworzenia administratora.

   Nie umieszczaj connection stringu ani klucza service role w kodzie przeglądarki, repozytorium ani publicznie dostępnych plikach.
4. W folderze projektu uruchom:

   ```powershell
   npm.cmd install
   npm start
   ```

Otwórz `http://127.0.0.1:3000`. Nie otwieraj stron przez dwuklik — logowanie korzysta z serwera Node.js. Plik `.env` jest ignorowany przez Git.

## Pierwsze konto administratora

Uruchom `npm.cmd run create-admin`. Polecenie poprosi o imię, e-mail i hasło; hasło nie będzie wyświetlane. Konto administratora również musi potwierdzić e-mail kodem. Rejestracja na stronie zawsze tworzy konto klienta.

## Panele i zgłoszenia

- `logowanie.html` — logowanie oraz rejestracja klientów.
- `panel-klienta.html` — składanie zgłoszeń i podgląd ich statusów.
- `panel-admina.html` — lista klientów, zgłoszeń i wybranych podzespołów oraz zmiana statusu.

Wybrana konfiguracja z konfiguratora lub gotowy zestaw zostaje wstawiony do formularza klienta. Po wysłaniu zgłoszenia administrator widzi specyfikację w swoim panelu.
Po rejestracji Supabase wysyła jednorazowy kod OTP. Sesja aplikacji powstaje dopiero po poprawnym potwierdzeniu kodu, a serwer dodatkowo blokuje logowanie i wysyłanie zgłoszeń kontom niezweryfikowanym.
Formularz zgłoszenia zapisuje również przykładową formę płatności i dostawy (przelew, BLIK, karta, pobranie; kurier, paczkomat lub odbiór osobisty). Wybory są widoczne w historii klienta i panelu administratora, ale na razie nie uruchamiają prawdziwej płatności ani wysyłki.

## Ważne

Serwer domyślnie nasłuchuje tylko na `127.0.0.1`, więc działa lokalnie na tym komputerze. Samo Supabase nie hostuje aplikacji Node.js, a GitHub Pages nie uruchamia backendu. Publiczne uruchomienie paneli wymaga hostingu Node.js z HTTPS oraz kopii zapasowych bazy danych.
