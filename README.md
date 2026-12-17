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
   - `PUBLIC_COMPANY_NAME`, `PUBLIC_ADDRESS`, `PUBLIC_EMAIL`, `PUBLIC_PHONE` — dane publiczne firmy i kontaktu.
   - `APP_ORIGIN` — pełna domena publikacji z protokołem HTTPS.
   - `HOST`, `PORT`, `LOG_FILE` — adres serwera i opcjonalna ścieżka do pliku logów.

   Nie umieszczaj connection stringu ani klucza service role w kodzie przeglądarki, repozytorium ani publicznie dostępnych plikach.
4. W folderze projektu uruchom:

   ```powershell
   npm.cmd install
   npm start
   ```

Otwórz `http://127.0.0.1:3000`. Nie otwieraj stron przez dwuklik — logowanie korzysta z serwera Node.js. Plik `.env` jest ignorowany przez Git.
Stan serwera można sprawdzić pod `http://127.0.0.1:3000/api/health`.

## Pierwsze konto administratora

Uruchom `npm.cmd run create-admin`. Polecenie poprosi o imię, e-mail i hasło; hasło nie będzie wyświetlane. Konto administratora również musi potwierdzić e-mail kodem. Rejestracja na stronie zawsze tworzy konto klienta.

## Publikacja i HTTPS

Serwer Node.js nie uruchamia certyfikatu HTTPS samodzielnie. Wdrożenie na hostingu Node/VPS należy skonfigurować przez reverse proxy (Nginx lub Caddy) i dostawcę domeny. Obecnie `APP_ORIGIN` jest ustawiony na domenę Vercel, ale backend Node.js musi być uruchomiony na serwerze obsługującym Node i zmienne środowiskowe.

Domenę z HTTPS należy potwierdzić również jako dopuszczone żródło w ustawieniach Supabase Auth.

## Zdjęcia realizacji

Zdjęcia używane na stronie są poglądowe, dopóki nie zostaną zastąpione własnymi zdjęciami zmontowanych komputerów. Dodaj własne pliki do `assets/`, a następnie podmień adresy `images.unsplash.com` w stronach.

## Panele i zgłoszenia

- W konfiguratorze wybór części podzielono na cztery kroki; między krokami można przechodzić bez utraty wybranych opcji.
- Części wybiera się w katalogu z wyszukiwaniem i sortowaniem według ceny lub nazwy. Lista płyt, pamięci i obudów nadal dopasowuje się do wybranych części.
- Szybki dobór uwzględnia w limicie budżetu również wybrane dodatki, monitor, system, montaż i dostawę. Gdy żadna gotowa propozycja się nie mieści, nie zmienia konfiguracji i wyświetla komunikat.
- Ceny w katalogu są orientacyjne, nie są aktualizowane automatycznie i mogą znacząco odbiegać od cen rynkowych. Część pozycji opisuje jedynie parametry, bez konkretnego modelu. Przed wyceną należy potwierdzić modele, ceny i dostępność u dostawcy.
- Kontrola zgodności jest wstępna. Nie sprawdza m.in. wersji BIOS-u, możliwości sekcji zasilania płyty głównej, obsługiwanej pojemności i taktowania pamięci oraz profili XMP/EXPO, wszystkich złączy dysków ani miejsca na chłodzenie; wymiary ogólnie opisanych kart graficznych są orientacyjne.
- Wyniki FPS w konfiguratorze są szacunkami, nie wynikami pomiarów.
- `logowanie.html` — logowanie oraz rejestracja klientów.
- `panel-klienta.html` — składanie zgłoszeń i podgląd ich statusów.
- W panelu klienta dostępne są po zalogowaniu przykładowe wzory TXT: faktura, paragon, protokół montażu i testów oraz warunki gwarancji z instrukcją zgłoszenia usterki. Nie są przypisane do zamówień ani nie stanowią rzeczywistych dokumentów. Integracja księgowa, wystawianie dokumentów i przechowywanie dokumentów klientów nie są jeszcze wdrożone; warunki gwarancji wymagają ustalenia i weryfikacji prawnej.
- `panel-admina.html` — lista klientów, zgłoszeń i wybranych podzespołów oraz zmiana statusu.

Wybrana konfiguracja z konfiguratora lub gotowy zestaw zostaje wstawiony do formularza klienta. Po wysłaniu zgłoszenia administrator widzi specyfikację w swoim panelu.
Po rejestracji Supabase wysyła jednorazowy kod OTP. Sesja aplikacji powstaje dopiero po poprawnym potwierdzeniu kodu, a serwer dodatkowo blokuje logowanie i wysyłanie zgłoszeń kontom niezweryfikowanym.
Formularz zgłoszenia zapisuje również przykładową formę płatności i dostawy (przelew, BLIK, karta, pobranie; kurier, paczkomat lub odbiór osobisty). Wybory są widoczne w historii klienta i panelu administratora, ale na razie nie uruchamiają prawdziwej płatności ani wysyłki.

## Ważne

Serwer domyślnie nasłuchuje tylko na `127.0.0.1`, więc działa lokalnie na tym komputerze. Samo Supabase nie hostuje aplikacji Node.js, a GitHub Pages nie uruchamia backendu. Publiczne uruchomienie paneli wymaga hostingu Node.js z HTTPS oraz kopii zapasowych bazy danych.
