<p align="center"><img src="logo.svg" width="128" alt="Logo"></p>

# Autohändler · v0.29.46

Autohändler-Tycoon im Browser, optimiert fürs Handy. Kauf Gebrauchtwagen, verhandle, schraub, tune und verkauf mit Gewinn – und bau dein Unternehmen vom Hinterhof bis zum Showroom aus.

## Spielen
- **Online:** über GitHub Pages (siehe unten) – dann im Browser „Zum Home-Bildschirm“ wählen, damit es wie eine App startet.
- **Lokal:** `index.html` im Browser öffnen (Installation/Offline geht nur über https).

## Auf GitHub Pages veröffentlichen
Das ZIP enthält den Ordner **`github/`** – genau dessen Inhalt gehört ins Repository (Hauptebene):

```
index.html            Das Spiel
bilder.js             Alle Fahrzeug- und Felgenbilder in einer Datei (ca. 12 MB)
sw.js                 Offline-Cache (Versionsnummer)
manifest.webmanifest  App-Installation
README.md, CHANGELOG.md
logo.svg, favicon.svg, icon-192.png, icon-512.png,
icon-maskable-512.png, apple-touch-icon.png   Logo und App-Icons
```

**Hochladen (auch am iPhone):** Repository → *Add file → Upload files* → `index.html`, `bilder.js`, `sw.js`, `manifest.webmanifest`, `README.md`, `CHANGELOG.md` und die 6 Icon-Dateien auswählen → *Commit changes*. Es gibt keine Unterordner mehr – alles liegt im Hauptordner.

**Updates:** Ändert sich nur das Spiel, reicht `index.html` + `sw.js`. `bilder.js` nur ersetzen, wenn neue Fotos dazukommen (steht im CHANGELOG).

Die alten Ordner `autos/`, `felgen/` und `icons/` im Repository werden nicht mehr gebraucht und dürfen gelöscht werden.

**App-Icon am iPhone erneuern:** altes Icon vom Home-Bildschirm löschen, Seite in Safari neu laden, dann *Teilen → Zum Home-Bildschirm*.

## Inhalt
- **Fahrzeuge:** 100 echte Modelle mit Generation, Bauzeit, Motoren und Ausstattungslinien
- **Fotos (56 Modelle + Sport-, Sonder- und Farbvarianten):** VW-Modelle mit Lack, Felgen und Innenraum umfärbbar; übrige Modelle mit neutralem Symbol (Liste im Spiel unter Einstellungen)
- **Fuhrpark:** bis zu 2 Privatwagen, Autotransport-Anhänger, Führerschein B96/BE, Tempo-100-Zulassung, Kilometer, Inspektion, Pannen
- **Einkauf:** drei Marktplätze – fahrzeugbörse.de (gemischt), mobilkauf.de (Händler, teurer, ehrlicher), eBuy (privat, günstig, riskanter) – und das Auktionsportal Worldwide Cars (Abo, Unfall- und Versicherungsfahrzeuge aus ganz Europa) und darkweb.de (illegal, spottbillig, Beschlagnahme-Risiko) – mit Verhandlungs-Chat, Marktwert-Recherche, Unfallregister, Abholung
- **Werkstatt:** Durchchecken, Reparieren, Aufbereiten, TÜV, Folierung, Felgen, Tuning mit Minispielen und Prüfstand
- **Verkauf:** Inserate, Kundenchats, Reklamationen
- **Unternehmen:** Standorte, Marketing, Börse mit Dividenden, Immobilien mit Mietern
- **Banken:** vier fiktive Banken (z. B. Sparbank deiner Stadt), kleiner Startrahmen, Bonität wächst mit sauberer Zahlung
- **Personal & Wissen:** Mitarbeiter, Skills, Fachbereiche mit Kundenaufträgen (Werkstatt, Pflege, Kommission, Folierung & Lackierung, Tuning)

## Dateien
| Ort | Zweck |
|---|---|
| `index.html` | Das komplette Spiel |
| `sw.js` | Offline-Cache |
| `manifest.webmanifest` | App-Installation (Name, Icons, Farben) |
| `autos/<modell>.webp` / `autos/<modell>_m.png` | Fahrzeugfotos und Masken (Lack, Felgen) |
| `felgen/` | Echte Felgenbilder für den Felgen-Shop |
| `logo.svg`, `favicon.svg`, `icon-*.png`, `apple-touch-icon.png` | Logo und App-Icons |
| `CHANGELOG.md` | Versionsverlauf |

## Hinweise
- Spielstand liegt im Browser (localStorage) – Browserdaten löschen = Spielstand weg.
- Fahrzeugnamen und technische Daten sind echte Angaben; Neupreise und Wertfaktoren sind Richtwerte fürs Spiel.
- Die eingebauten Fahrzeugfotos stammen aus vom Projektinhaber bereitgestellten Hersteller-Grafiken. Vor einer öffentlichen Veröffentlichung prüfen, ob sie gezeigt werden dürfen.

## App-Icon auf dem iPhone
Wurde das Spiel schon vorher zum Home-Bildschirm hinzugefügt, merkt sich iOS das alte Icon: Icon vom Home-Bildschirm löschen, Seite in Safari neu laden und erneut „Zum Home-Bildschirm“ wählen.


## Bildnachweis

## Info & Bildinformationen

**Herkunft der Fotos:** Fahrzeugfotos © Volkswagen AG – Pressebilder aus dem Volkswagen Newsroom (https://www.volkswagen-newsroom.com/de/bilder/alben) sowie Bilder aus dem Online-Konfigurator von volkswagen.de. Alle Rechte an Fotos, Marken, Modellnamen und Logos liegen bei der Volkswagen AG bzw. den jeweiligen Inhabern.

**Bearbeitung:** Für das Spiel freigestellt, teilweise gespiegelt, verkleinert und zum Umlackieren eingefärbt; Ausstattungs-Varianten (z. B. Bodykit, LED-Scheinwerfer) teilweise aus mehreren Fotos zusammengesetzt.

**Verwendung der Bilder:** Ausschließlich in diesem privaten, kostenlosen und nicht-kommerziellen Fan-Spiel zur Darstellung der Fahrzeuge. Die Bilddateien dürfen nicht aus dem Spiel herausgelöst, weiterverbreitet oder kommerziell genutzt werden. Auf Wunsch der Rechteinhaber werden einzelne oder alle Fotos umgehend entfernt und durch neutrale Symbole ersetzt.

**Über das Spiel:** Autohändler ist ein privates Fan-Projekt ohne Verbindung zur Volkswagen AG oder anderen Herstellern. Fahrzeugdaten sind Richtwerte. Marktplätze, Banken, Firmen und Personen im Spiel sind frei erfunden.
