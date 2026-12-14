# Push-Benachrichtigungen mit Cloudflare einrichten

## Variante A – Worker direkt aus dem GitHub-Repository (empfohlen, wenn du das Repo schon verbunden hast)
Im Hauptordner liegt `wrangler.jsonc`. Wenn du bei Cloudflare den Worker über **Import a repository** angelegt hast, veröffentlicht Cloudflare damit automatisch beides: das Spiel **und** die Benachrichtigungen. Den KV-Speicher `PUSH` und den Minuten-Zeitplan legt Cloudflare dabei selbst an.

1. Der Worker-Name in `wrangler.jsonc` (`"name"`) muss genau so heißen wie dein Worker bei Cloudflare (hier: `car-dealer-mobile`).
2. Nach dem nächsten Upload auf GitHub baut Cloudflare automatisch neu (Worker → **Deployments**). Dauert 1–2 Minuten.
3. Test: `https://DEIN-WORKER.DEINNAME.workers.dev/key` öffnen → muss `{"key":"B…"}` zeigen.
4. Im Spiel als Worker-Adresse einfach `https://DEIN-WORKER.DEINNAME.workers.dev` eintragen.

Falls der Build mit einem Fehler zum KV-Speicher abbricht: KV-Namespace von Hand anlegen (siehe Variante B, Schritt 2) und seine ID in `wrangler.jsonc` eintragen: `"kv_namespaces": [{ "binding": "PUSH", "id": "…" }]`.

## Variante B – eigener, separater Worker

Der Worker merkt sich, wann im Spiel etwas fertig wird, und schickt dir zur richtigen Zeit eine Nachricht aufs iPhone – auch wenn die App zu ist. Es gibt keine Passwörter oder Schlüssel zum Kopieren: Der Worker erzeugt seine Schlüssel beim ersten Aufruf selbst. Der kostenlose Cloudflare-Plan reicht.

## 1. Worker anlegen
1. Auf **dash.cloudflare.com** anmelden → **Workers & Pages** → **Create** → **Create Worker**.
2. Name: `autohaendler-push` → **Deploy**.
3. **Edit code** → den ganzen Inhalt von `worker.js` aus diesem Ordner hineinkopieren (alten Code ersetzen) → **Deploy**.

## 2. Speicher (KV) anlegen und verbinden
1. Links **Storage & Databases** → **KV** → **Create** → Name `autohaendler-push` → anlegen.
2. Zurück zum Worker → **Settings** → **Bindings** → **Add** → **KV namespace**.
3. Variablenname: **`PUSH`** (genau so, Großbuchstaben) → den eben angelegten Namespace auswählen → speichern.

## 3. Zeitplan (Cron) einstellen
1. Worker → **Settings** → **Triggers** → **Cron Triggers** → **Add**.
2. Ausdruck: `* * * * *` (jede Minute) → speichern.

## 4. Testen
- Die Worker-Adresse steht oben, z. B. `https://autohaendler-push.DEINNAME.workers.dev`.
- Im Browser `…workers.dev/key` öffnen. Es muss so etwas erscheinen: `{"key":"B…"}`.

## 5. Im Spiel einschalten (iPhone)
1. Das Spiel muss als **App vom Home-Bildschirm** laufen (Safari → Teilen → Zum Home-Bildschirm), iOS 16.4 oder neuer.
2. Menü ☰ → **Benachrichtigungen** → Worker-Adresse einfügen → **Benachrichtigungen aktivieren** → **Erlauben**.
3. **Test senden** – nach ein paar Sekunden kommt „Benachrichtigungen funktionieren ✓“.

## Was du bekommst (Realismus-Modus)
Sobald du die App verlässt, schickt das Spiel die nächsten Termine an den Worker: Recherche fertig, Auto/Import angekommen, Werkstatt und Kundenaufträge fertig, Gespann zurück, Auktion endet, Energie voll, Stress weg, Burnout vorbei. Öffnest du die App wieder, werden die Termine gelöscht – du bekommst also keine doppelten Meldungen. Mehr als 3 gleichzeitig fällige Meldungen werden zu einer zusammengefasst.

## Mit der Kommandozeile (optional)
```
npx wrangler kv namespace create PUSH     # id in wrangler.toml eintragen
npx wrangler deploy
```
