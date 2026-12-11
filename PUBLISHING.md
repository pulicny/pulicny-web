# Zverejnenie a aktualizácie webu pulicny

Návod pre človeka bez programátorských skúseností. Každý krok môžete urobiť sami, alebo
požiadať Claude: „urob krok X z PUBLISHING.md“.

## Ako to funguje

| Čo | Kde | Cena |
| --- | --- | --- |
| Uložené verzie webu (história všetkých zmien) | GitHub, repozitár `pulicny-web` | zadarmo |
| Hosting (kde web beží) | GitHub Pages | zadarmo |
| Doména `pulicny.sk` | slovenský registrátor (napr. Websupport, WebHouse, Active24) | ročný poplatok registrátorovi |
| Nasadenie novej verzie | ručne, tlačidlom **Run workflow** na GitHube | zadarmo |

- **Ručné nasadenie:** uložením zmeny sa web nezmení. Na internet ide až verzia, ktorú vyberiete
  a potvrdíte tlačidlom.
- **Kontrola verzií:** každá zverejnená verzia má štítok (`v1.0`, `v1.1` …). Návrat na staršiu
  verziu znamená nasadiť jej štítok.
- **Repozitár je verejný.** GitHub Pages je na bezplatnom účte len pre verejné repozitáre, takže
  zdrojový kód webu uvidí ktokoľvek. Súkromné súbory (pôvodné CV, originál fotky, screenshoty)
  sú v `.gitignore` a na GitHub sa nikdy nenahrajú. Na internet ide len `index.html`,
  `styles.css`, `script.js` a priečinok `assets/`.

---

## Časť A: prvé zverejnenie (raz)

### A1. Účet na GitHube
1. Otvorte <https://github.com/signup> a vytvorte si účet.
2. Zvoľte si používateľské meno, napríklad `pulicny`. Bez vlastnej domény bude web na adrese
   `https://<meno>.github.io/pulicny-web/`.
3. Zapnite si dvojfaktorové overenie (Settings → Password and authentication). GitHub ho
   aj tak bude vyžadovať.

### A2. Program na ukladanie verzií
Vyberte si jednu možnosť:
- **GitHub Desktop** (klikanie, odporúčané): stiahnite z <https://desktop.github.com>,
  prihláste sa svojím GitHub účtom.
- **Claude to robí za vás:** Claude potrebuje nástroj `gh`. Inštaláciu urobí Claude,
  vy sa raz prihlásite príkazom `gh auth login` (otvorí prehliadač, kliknete na potvrdenie).

### A3. Nahranie webu na GitHub
Lokálny repozitár je už pripravený (priečinok `WEB`).
- **GitHub Desktop:** File → Add Local Repository → vyberte priečinok `WEB`.
  1. Vľavo dole do „Summary“ napíšte `Prvá verzia webu` a kliknite **Commit to main**.
  2. Kliknite **Publish repository**, názov `pulicny-web`.
  3. **Odškrtnite „Keep this code private“**. Pages na bezplatnom účte funguje len pre
     verejné repozitáre.
- **Claude:** povedzte „nahraj web na GitHub“.

### A4. Zapnutie GitHub Pages
1. Na GitHube otvorte repozitár `pulicny-web` → **Settings** → **Pages**.
2. V časti „Build and deployment“ nastavte **Source: GitHub Actions**.
3. Ochrana: Settings → **Environments** → `github-pages` → „Deployment branches and tags“ →
   **Selected branches and tags** → pridajte `main`. Nasadiť sa tak dá len z hlavnej vetvy.

### A5. Prvé nasadenie
1. Záložka **Actions** → vľavo **Deploy website** → vpravo **Run workflow**.
2. Do poľa „Version to publish“ nechajte `main` → zelené **Run workflow**.
3. Po 1–2 minútach sa objaví zelená fajka. Adresa webu je v Settings → Pages.

### A6. Vlastná doména `pulicny.sk`
1. Kúpte doménu `pulicny.sk` u registrátora. Hosting nekupujte, stačí doména.
2. Overenie domény (ochrana pred zneužitím): na GitHube kliknite na profilovú fotku →
   **Settings** → **Pages** → **Add a domain** → `pulicny.sk`. GitHub zobrazí TXT záznam,
   ktorý pridáte v DNS u registrátora, a potom kliknete **Verify**.
3. V DNS nastaveniach domény u registrátora pridajte:

   | Typ | Názov | Hodnota |
   | --- | --- | --- |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153` |
   | AAAA | `@` | `2606:50c0:8001::153` |
   | AAAA | `@` | `2606:50c0:8002::153` |
   | AAAA | `@` | `2606:50c0:8003::153` |
   | CNAME | `www` | `<vaše-meno>.github.io` |

   Ak tam registrátor má staré A záznamy (napríklad parkovaciu stránku), zmažte ich.
4. V repozitári → Settings → Pages → **Custom domain**: `pulicny.sk` → Save.
5. Keď GitHub ukáže, že DNS je v poriadku (zvyčajne do niekoľkých hodín, niekedy až 24 h),
   zaškrtnite **Enforce HTTPS**.

### A7. Štítok prvej verzie
- **GitHub Desktop:** záložka History → pravý klik na posledný záznam → **Create Tag…** →
  `v1.0` → potom hore **Push origin**.
- **Claude:** „označ aktuálny stav ako v1.0“.

---

## Časť B: každá ďalšia zmena webu

1. **Úprava.** Zmeňte text v súboroch, alebo napíšte Claude, čo chcete zmeniť.
2. **Kontrola u vás.** Dvojklikom otvorte `index.html` v prehliadači a pozrite si výsledok.
   Na internete sa zatiaľ nič nezmenilo.
3. **Uloženie verzie.**
   - **GitHub Desktop:** vľavo uvidíte zmenené súbory → do „Summary“ napíšte, čo ste zmenili
     (napr. `Nový projekt v Skúsenostiach`) → **Commit to main** → **Push origin**.
   - **Claude:** „ulož zmeny na GitHub s popisom …“.
4. **Štítok verzie.** Ak túto verziu chcete zverejniť, dajte jej ďalšie číslo:
   - `v1.1`, `v1.2` … pre bežné úpravy textu,
   - `v2.0` pre väčší redizajn.
   
   Postup je rovnaký ako v kroku A7.
5. **Nasadenie.** Actions → **Deploy website** → **Run workflow** → do poľa napíšte štítok
   (napr. `v1.1`) → **Run workflow**.
6. **Kontrola na internete.** Otvorte `https://pulicny.sk`. Prehliadač si môže pamätať starú
   verziu, preto obnovte stránku: Cmd+Shift+R.

### Návrat na staršiu verziu
Actions → **Deploy website** → **Run workflow** → napíšte starší štítok (napr. `v1.0`) →
**Run workflow**. Novšie verzie ostávajú uložené, nič sa nestratí.

### Prehľad verzií
- **Zoznam štítkov:** repozitár na GitHube → **Tags**.
- **Ktorá verzia je práve na internete:** Actions → Deploy website → posledné zelené
  spustenie; v ňom je zadaná verzia.
- **Čo sa medzi verziami zmenilo:** GitHub Desktop → History, alebo na GitHube „Compare“:
  `https://github.com/<meno>/pulicny-web/compare/v1.0...v1.1`.

---

## CV
Zdroj CV je `cv/cv.html`. Postup na vytvorenie nového PDF je v `cv/README.md`. Nové PDF
musí mať rovnaký názov `assets/Peter_Ulicny_CV_2026.pdf`, potom pokračujte časťou B.
