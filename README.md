<p align="center"><img src="icon-180.png" width="128" alt="Autohändler-Icon"></p>

# Autohändler · v0.60.0

Autohändler-Tycoon im Browser, gemacht fürs Handy. Kauf Gebrauchtwagen, verhandle, schraub, tune und verkauf mit Gewinn – und bau dein Unternehmen vom Hinterhof bis zum Showroom aus. Läuft komplett offline, ohne Anmeldung und ohne Server.

---

## 1. Einfach spielen

1. Die GitHub-Pages-Adresse dieses Repositorys in **Safari** (iPhone/iPad) oder **Chrome** (Android) öffnen.
2. Einmal warten, bis alles geladen ist (beim ersten Start ca. 16 MB – danach läuft das Spiel auch ohne Internet).
3. **iPhone:** *Teilen → Zum Home-Bildschirm*. **Android:** *⋮ → App installieren* (läuft dann im Vollbild ohne Statusleiste).
   **Samsung Internet:** Unter *Einstellungen → Labs* „Website-Dunkeldesign verwenden“ einschalten – sonst färbt der Browser im Dunkelmodus das Spiel um (Gold wird braun).
4. Ab jetzt über das Icon starten – dann läuft es wie eine echte App im Vollbild.

> Der Spielstand liegt nur auf deinem Gerät. Sichere ihn regelmäßig über **☰ Menü → 💾 Backup** (siehe Abschnitt 5).

---

## 2. Eigene Kopie auf GitHub veröffentlichen

Du brauchst nur ein kostenloses GitHub-Konto. Es gibt zwei Wege:

### Weg A – Fork (am einfachsten, Updates per Klick)
1. Oben rechts auf **Fork** → **Create fork**.
2. In deinem Fork: **Settings → Pages**.
3. Bei *Source* **Deploy from a branch** wählen, Branch **`main`**, Ordner **`/ (root)`** → **Save**.
4. Nach 1–2 Minuten steht oben die Adresse, z. B. `https://DEINNAME.github.io/car-dealer-mobile/`.

**Neue Versionen übernehmen:** In deinem Fork auf **Sync fork → Update branch** tippen.

### Weg B – Dateien selbst hochladen (geht auch komplett am iPhone)
1. Hier im Repository **Code → Download ZIP** und die ZIP-Datei entpacken (iPhone: in der Dateien-App antippen).
2. Auf GitHub ein **neues Repository** anlegen (*+ → New repository*, öffentlich, Name frei wählbar).
3. Im neuen Repository **Add file → Upload files** → alle Dateien aus dem Hauptordner auswählen (Liste siehe Abschnitt 7) → **Commit changes**.
   Der Ordner `cloudflare/` ist nur für Push-Benachrichtigungen nötig und kann weggelassen werden.
4. **Settings → Pages** einschalten wie bei Weg A, Schritt 2–4.

> Tipp: Beim Hochladen am iPhone dürfen mehrere Dateien auf einmal markiert werden. Die vier Dateien `bilder-1-….js` bis `bilder-4-….js` sind groß (ca. 13, 18, 13 und 12 MB) – bei schlechtem Netz kann das etwas dauern.

---

## 3. Eigene Änderungen hochladen

1. Datei bearbeiten (am Computer mit einem Texteditor oder direkt auf GitHub über das ✏️-Symbol).
2. **Ganz wichtig – Versionsnummer erhöhen**, sonst zeigen bereits installierte Apps weiter die alte Version (Offline-Cache):
   - in `index.html` die Zeile `const VERSION='0.60.0';`
   - in `sw.js` die Zeile `const VERSION = 'autohaendler-0.60.0';`
   Beide auf dieselbe neue Nummer setzen, z. B. `0.47.3`.
3. Geänderte Dateien hochladen (**Add file → Upload files**, gleichnamige Dateien werden ersetzt) → **Commit changes**.
4. Nach 1–2 Minuten ist die neue Version online. Die App holt sie beim nächsten Start (eventuell einmal schließen und neu öffnen).

**Was steckt wo?**
| Datei | Inhalt |
|---|---|
| `index.html` | Das komplette Spiel: Regeln, Fahrzeugdaten, Preise, Oberfläche |
| `bilder-1-….js` | VW-Fotos (als Daten in `window.IMG`, Schlüssel = ursprünglicher Dateipfad) |
| `bilder-2-….js` | Fotos der Marken A bis H und Felgenbilder |
| `bilder-3-….js` | Fotos der Marken I bis O |
| `bilder-4-….js` | Fotos der Marken P bis Z (ohne VW) |
| `sw.js` | Offline-Cache und Push-Empfang |
| `manifest.webmanifest` | App-Name, Farben und Icons für die Installation |
| `CHANGELOG.md` | Was sich in welcher Version geändert hat |

Für reine Spieländerungen reichen meist `index.html` + `sw.js`. Die Bilderpakete `bilder-1-….js` bis `bilder-4-….js` nur hochladen, wenn sich ihr Name geändert hat (der Zusatz ist ein Fingerabdruck des Inhalts). Die alten Dateien mit anderem Zusatz und die früheren `bilder.js` bis `bilder4.js` kannst du dann löschen.

**Eigenes App-Icon:** iPhone: `icon-180.png` (+ 192/512/1024) quadratisch, **ohne** durchsichtige Ecken und **ohne** eigene Abrundung. Android: `icon-any-192.png` / `icon-any-512.png` abgerundet mit durchsichtigen Ecken, dazu `icon-maskable-512.png` (Motiv mit viel Rand). Danach in `index.html` die Zahl bei `icon-180.png?v=3` erhöhen und die App vom Home-Bildschirm löschen und neu hinzufügen.

---

## 4. Push-Benachrichtigungen (optional)

Im **Realismus-Modus** kann dich das Spiel benachrichtigen, wenn die App zu ist (Recherche fertig, Auto angekommen, Werkstatt fertig, Energie voll …). Dafür braucht jede Kopie einen eigenen kleinen, kostenlosen **Cloudflare-Worker**. Am einfachsten: Repository bei Cloudflare über *Workers & Pages → Create → Import a repository* verbinden – `wrangler.jsonc` im Hauptordner richtet Spiel **und** Push automatisch ein (Worker-Name in der Datei anpassen). Schritt-für-Schritt-Anleitung: [`cloudflare/ANLEITUNG.md`](cloudflare/ANLEITUNG.md). Danach im Spiel: **☰ → 🔔 Benachrichtigungen** → Worker-Adresse eintragen.

Auf dem iPhone funktioniert Push nur, wenn das Spiel vom Home-Bildschirm gestartet wird (ab iOS 16.4).

---

## 5. Spielstände sichern und umziehen

- **☰ → 💾 Backup → ⬇️ Backup sichern:** alle 3 Speicherplätze + Einstellungen als JSON-Datei (iPhone: *In Dateien sichern*).
- **☰ → 💾 Backup → ⬆️ Backup laden:** Datei auswählen → Vorschau → *Wiederherstellen*.
- So kannst du Spielstände auf ein neues Handy mitnehmen, nach dem Löschen der App wiederherstellen oder von einer Kopie zur anderen wechseln.
- Ohne Backup gilt: App löschen oder Browserdaten löschen = Spielstand weg.

---

## 6. Inhalt des Spiels

- **Spielmodi:** *Klassisch* (Zeit läuft nur bei Aktionen) oder *Realismus* (echte Zeit, Startdatum frei, Tempo 1× bis 60×, läuft auch bei geschlossener App weiter)
- **Fahrzeuge:** über 100 echte Modelle mit Generation, Bauzeit, Motoren und Ausstattungslinien; viele VW-Modelle mit Fotos, umlackierbar, mit Original-Felgen und Konfigurator
- **Einkauf:** fahrzeugbörse.de, mobilkauf.de, eBuy, hollandautotrade.nl (freischaltbar), globalcarimport.com (Import aus USA/Dubai/Japan, freischaltbar), Auktionsportal Worldwide Cars und darkweb.de – mit Umkreis-Filter, Verhandlungs-Chat, Marktwert-Recherche und Unfallregister
- **Käufer:** vier Stufen Technik-Ahnung, FIN-Prüfung je nach Käufer, Skills „Kundeneinschätzung“ und „Dubiose Kontakte“ (neue Identität für heiße Autos)
- **Carsharing:** eigener Preis je Auto (Kilometer oder Minuten), Startgebühr, Zusatzschutz, acht Mietertypen
- **Abholung:** Bahn, eigenes Gespann mit Anhänger, Fahrer, drei Speditionen (Express ohne Risiko, Standard, Billig mit Schadensrisiko) oder Container-Seefracht
- **Werkstatt:** Durchchecken, Reparieren, Aufbereiten, TÜV, Folierung, Felgen, Nachrüstungen (z. B. IQ.LIGHT, Kameras, Einparkhilfe), Tuning mit Prüfstand
- **Verkauf:** Inserate, Kundenchats, Online-Verkauf mit Lieferung gegen Aufpreis (selbst, Fahrer, Anhänger oder Spedition), Reklamationen, Kundenaufträge
- **Unternehmen:** Standorte, Personal, Skills, Marketing, Banken und Kredite, Börse, Immobilien
- **Designs:** 10 Looks zur Auswahl (Showroom, Neon Limette, Werkstatt, Rennsport, Ozean, Retro 80er, Klar, Elektro, Bordeaux, Schwarz-Weiß) – Menü → Design
- **Karte und Fahrten:** echte Straßen, Bahnlinien und echtes Gelände in Mitteleuropa, 342 Stadtteile, simulierte Fahrten mit Tempolimits je Land, Verkehr nach Tageszeit, Live-Fahrt im Realismus-Modus, Kurzfilm im klassischen Modus
- **Sprachen:** Deutsch, Englisch, Türkisch, Französisch, Spanisch – Menü → Sprache (auch ohne Internet)
- **Du selbst:** Stress und Energie, Pausen, freie Tage, Burnout

---

## 7. Alle Dateien

```
index.html            Das Spiel
bilder-1-….js         VW-Fotos
bilder-2-….js         Fotos der Marken A–H + Felgenbilder
bilder-3-….js         Fotos der Marken I–O
bilder-4-….js         Fotos der Marken P–Z (ohne VW)
sprache-en-….js       Übersetzungen: Englisch, dazu sprache-tr, sprache-fr, sprache-es
karte-….js            Straßen, Bahnlinien, Grenzen und Orte für die Fahrten
sw.js                 Offline-Cache + Push
manifest.webmanifest  App-Installation
manrope.ttf           Schrift fürs Spiel (lokal, offline)
figtree.ttf           Schrift für den Hersteller-Konfigurator
f-inter.ttf  f-nunito.ttf  f-source.ttf  f-jbmono.ttf   Schriften der Verkaufs-Chats je Börse
fx-….woff2            Türkische Buchstaben für die Markenschriften
icon-180.png  icon-192.png  icon-512.png  icon-1024.png  (iPhone, randlos)
icon-any-192.png  icon-any-512.png  (Android, abgerundet)
icon-maskable-512.png  apple-touch-icon.png  logo.svg  favicon.svg
README.md  CHANGELOG.md
cloudflare/           Optional: Worker für Push-Benachrichtigungen
```

Alles liegt im Hauptordner – es gibt keine weiteren Unterordner. Alte Ordner `autos/`, `felgen/` oder `icons/` aus früheren Versionen werden nicht mehr gebraucht und dürfen gelöscht werden.

---

## Hinweise

- Fahrzeugnamen und technische Daten sind echte Angaben; Neupreise und Wertfaktoren sind Richtwerte fürs Spiel.
- Marktplätze, Banken, Firmen und Personen im Spiel sind frei erfunden.
- Wer eine eigene **öffentliche** Kopie betreibt, sollte vorher den Abschnitt zu den Bildrechten lesen.

## Icons & Schriften

- Icons: [Lucide](https://lucide.dev) – ISC-Lizenz, © Lucide Icons and Contributors.
- Schriften: Manrope, Figtree, Inter, Nunito, Source Sans 3, JetBrains Mono – alle unter der SIL Open Font License (über Google Fonts).

## Bildnachweis

**Herkunft der Fotos:** Fahrzeugfotos © Volkswagen AG
- **Volkswagen Online-Konfigurator** (https://www.volkswagen.de) – Fahrzeugansichten in den einzelnen Lackfarben, Felgen, Ausstattungslinien und Pakete (z. B. T-Roc Cabrio, ID.7 Tourer)
- **Volkswagen Newsroom** – Pressebilder (https://www.volkswagen-newsroom.com/de/bilder/alben)
 Schriften Montserrat, Gelasio, DM Sans, Anton, Open Sans und Roboto unter SIL Open Font License (siehe `FONTS-OFL.txt`). Audi-Fotos © AUDI AG, BMW-Fotos © BMW AG, BYD/Cadillac/Chevrolet/Chrysler/Citroën/Cupra/Dacia/Daihatsu/Dodge/DS/Fiat/Ford/Honda/Genesis/Hyundai/Infiniti/Iveco/Jaecoo/Jaguar/Jeep/Kia/KGM/Lancia/Land-Rover/Lexus/Lynk-Co/Maserati/Mazda/Mercedes-Benz/MINI/Mitsubishi/NIO/Nissan/Opel/Peugeot/Polestar/Porsche/Renault/Saab/SEAT/Škoda/smart/SsangYong/Subaru/Suzuki/Tesla/Toyota/Volvo/XPeng/Zeekr-Fotos © jeweilige Hersteller, Alfa-Romeo-Fotos © Alfa Romeo (Stellantis), Fahrzeugansichten der Hersteller.
 Alle Rechte an Fotos, Marken, Modellnamen und Logos liegen bei der Volkswagen AG bzw. den jeweiligen Inhabern.

**Bearbeitung:** Für das Spiel freigestellt, teilweise gespiegelt, verkleinert und zum Umlackieren eingefärbt; Ausstattungs-Varianten (z. B. Bodykit, LED-Scheinwerfer) teilweise aus mehreren Fotos zusammengesetzt.

**Verwendung der Bilder:** Ausschließlich in diesem privaten, kostenlosen und nicht-kommerziellen Fan-Spiel zur Darstellung der Fahrzeuge. Die Bilddateien dürfen nicht aus dem Spiel herausgelöst, weiterverbreitet oder kommerziell genutzt werden. Auf Wunsch der Rechteinhaber werden einzelne oder alle Fotos umgehend entfernt und durch neutrale Symbole ersetzt.

**Über das Spiel:** Autohändler ist ein privates Fan-Projekt ohne Verbindung zur Volkswagen AG oder anderen Herstellern.

## Kartendaten

Straßen, Bahnlinien, Grenzen, Flüsse und Siedlungsflächen: Natural Earth (gemeinfrei). Ortsnamen: GeoNames (CC BY 4.0, geonames.org).

Geländebild und Waldanteil: Natural Earth II (gemeinfrei). Häuser, Felder und Bäume berechnet das Spiel selbst, sie sind nicht vermessen.
