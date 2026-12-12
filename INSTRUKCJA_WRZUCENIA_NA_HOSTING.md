# Instrukcja publikacji portalu na `https://inf-zajecia.github.io/lab`

Cały folder `przedmiotyzawodowecos/` jest **w 100% statyczną stroną HTML5/CSS3/JS** z gotowymi paczkami `.zip` i plikami startowymi. Wszystko działa na **ścieżkach względnych**, dzięki czemu identycznie uruchamia się zarówno pod adresem **`https://inf-zajecia.github.io/lab`**, jak i lokalnie z dysku.

---

## Bezpieczeństwo (co trafia do uczniów, a co zostaje prywatne)

- **Folder publiczny (`przedmiotyzawodowecos/` → repo `inf-zajecia.github.io/lab`):**
  - zawiera wyłącznie stronę główną, strony kursów, kody startowe „Kopiuj” (tylko do odczytu), paczki `.zip`, pliki `.sql`/`.csv`/`.txt`/grafiki, prace domowe bez rozwiązań oraz **uczniowskie wersje prezentacji** (bez klawisza `N` i notatek).
- **Foldery prywatne (zostają wyłącznie w prywatnym repozytorium nauczyciela):**
  - `START.md`, `00_Dziennik_Postepu/`, foldery `00_...` do `04_...` (scenariusze lekcji z odpowiedziami, podręczniki, prezentacje nauczyciela) oraz `sprawdziany/` (PDF-y, HTML i klucz odpowiedzi).
  - **Nigdy** nie kopiuj ich do publicznego repozytorium GitHub Pages!

---

## Szybka synchronizacja z GitHub Pages (`inf-zajecia.github.io/lab`)

Zakładając, że masz sklonowane obok siebie dwa repozytoria:
- prywatne: `...\podstawa_programowa_ulepszona`
- publiczne (GitHub Pages): `...\inf-zajecia.github.io` (z podfolderem `lab/`)

1. Skopiuj zawartość `podstawa_programowa_ulepszona\przedmiotyzawodowecos\` do `inf-zajecia.github.io\lab\` (nadpisując `index.html`, `assets/`, `kursy/`, `paczki/`, `pliki/`, `prezentacje/`).
2. W repozytorium publicznym wykonaj:
   ```bash
   git add .
   git commit -m "Aktualizacja materiałów lekcyjnych i paczek ZIP"
   git push
   ```
3. Po ok. 30–60 sekundach zmiany są widoczne dla całej klasy pod adresem `https://inf-zajecia.github.io/lab`.

---

## Opcjonalna „Tablica na żywo” (zamiast Codeshare / Pastebina)

Jeśli chcesz czasem w trakcie lekcji wrzucić uczniom nieplanowany fragment kodu tak, by **nie mogli go popsuć ani skasować**:
1. Wejdź na [gist.github.com](https://gist.github.com) (zalogowany na swoje konto GitHub) i utwórz jednego stałego Gista (może być *Public* lub *Secret*), np. `tablica.txt`.
2. Skopiuj jego adres URL (np. `https://gist.github.com/twoj-login/1234567890abcdef`).
3. W pliku `przedmiotyzawodowecos/assets/app.js` w linii 4 wpisz ten adres w stałą `LIVE_BOARD_URL`:
   ```js
   const LIVE_BOARD_URL = "https://gist.github.com/twoj-login/1234567890abcdef";
   ```
4. Po wrzuceniu aktualizacji na stronę w górnym menu automatycznie pojawi się przycisk **📌 Tablica na żywo**. Ty edytujesz Gista i klikasz *Update*, a uczniowie klikają tylko `F5` i kopiują kod.
