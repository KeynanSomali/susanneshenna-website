# Susanne's Henna — auf Render veröffentlichen

Diese Anleitung führt dich Schritt für Schritt von deinem Computer bis zur
fertigen Website unter `susanneshenna.ch`.

Du brauchst dafür **kein Terminal** und **keine Installation**.

Plane rund 30 Minuten ein. Der letzte Schritt (DNS) braucht danach noch
etwas Wartezeit, in der du nichts tun musst.

---

## Vorher: Was in diesem Ordner liegt

Der Ordner `susanneshenna-website` ist die fertige Website.
`index.html` liegt direkt darin — das ist wichtig für Render.

```
susanneshenna-website/
├── index.html              ← Startseite
├── impressum.html
├── datenschutz.html
├── styles.css
├── script.js
├── content.js              ← lädt die CMS-Inhalte
├── favicon.svg
├── favicon.ico
├── apple-touch-icon.png
├── .pages.yml              ← Konfiguration für Pages CMS
├── .gitignore
├── DEPLOY-RENDER.md        ← diese Datei
├── CMS-ANLEITUNG.md        ← Anleitung für die Kundin
├── content/
│   └── site.json           ← die im CMS pflegbaren Inhalte
├── assets/
│   ├── images/             ← alle 11 Henna-Bilder
│   └── videos/             ← Hero-Video und Vorschaubild
└── fonts/                  ← Schrift der Überschriften
```

> **Hinweis zum lokalen Öffnen:** Ein Doppelklick auf `index.html` zeigt
> weiterhin die komplette Seite, aber die Inhalte kommen dann aus dem HTML
> statt aus `content/site.json` — Browser dürfen aus Sicherheitsgründen
> keine lokalen Dateien nachladen. Auf Render und über jeden Webserver
> funktioniert es normal. Zum lokalen Testen mit CMS-Inhalten:
> `python -m http.server 8123` im Ordner ausführen und
> `http://localhost:8123` öffnen.

---

## Schritt 1 — Projekt zu GitHub hochladen

GitHub ist der Ort, an dem dein Website-Code liegt. Render holt sich die
Dateien später von dort.

### 1.1 Konto erstellen

Gehe auf **github.com** und erstelle ein kostenloses Konto, falls du noch
keines hast. Bestätige die E-Mail-Adresse.

### 1.2 Neues Repository anlegen

1. Oben rechts auf das **`+`** klicken → **New repository**
2. **Repository name:** `susanneshenna-website`
3. **Public** oder **Private** — beides funktioniert mit Render
4. Setze **keinen** Haken bei „Add a README file"
5. Auf **Create repository** klicken

### 1.3 Dateien hochladen

Du landest auf einer noch leeren Seite.

1. Klicke auf den Link **uploading an existing file**
   (steht im Satz „…or upload an existing file")
2. Öffne parallel den Ordner `susanneshenna-website` im Explorer
3. Markiere **den gesamten Inhalt** des Ordners mit `Strg + A`
4. Ziehe alles in das Feld im Browser

> **Wichtig:** Zieh den *Inhalt* des Ordners, nicht den Ordner selbst.
> `index.html` muss auf GitHub ganz oben liegen, nicht in einem Unterordner.

5. Warte, bis alle Dateien hochgeladen sind (das Video dauert am längsten)
6. Unten auf **Commit changes** klicken

Danach solltest du auf GitHub `index.html`, `styles.css`, `images` usw.
direkt in der Übersicht sehen.

---

## Schritt 2 — Bei Render anmelden

1. Gehe auf **render.com**
2. Klicke auf **Get Started** bzw. **Sign In**
3. Wähle **Sign in with GitHub** — das erspart dir später das Verbinden
4. Bestätige, dass Render auf deine Repositories zugreifen darf

---

## Schritt 3 — Static Site anlegen

1. Im Render-Dashboard oben rechts auf **New** klicken
2. **Static Site** auswählen

> Nicht „Web Service" wählen. Deine Website ist reines HTML, CSS und
> JavaScript — sie braucht keinen laufenden Server.

---

## Schritt 4 — GitHub-Repository verbinden

1. Render zeigt dir eine Liste deiner Repositories
2. Suche **`susanneshenna-website`** und klicke daneben auf **Connect**

Falls das Repository nicht auftaucht: Klicke auf
**Configure account** / **Configure GitHub App** und gib Render Zugriff
darauf. Danach erscheint es in der Liste.

---

## Schritt 5 — Einstellungen bei Render

Trage genau das ein:

| Feld | Wert |
|---|---|
| **Name** | `susanneshenna` |
| **Branch** | `main` |
| **Root Directory** | *leer lassen* |
| **Build Command** | *leer lassen* |
| **Publish Directory** | `.` |

### Warum diese Werte?

**Build Command leer:** Deine Website muss nicht gebaut werden. Es gibt
kein React, kein npm, kein Node.js. Die Dateien sind bereits fertig.
Erfinde hier nichts — ein leeres Feld ist korrekt.

**Publish Directory `.`** — das ist ein einzelner Punkt. Er bedeutet
„das Hauptverzeichnis". Genau dort liegt deine `index.html`.

Klicke dann auf **Create Static Site**.

---

## Schritt 6 — Erste Veröffentlichung abwarten

Render lädt jetzt die Dateien und veröffentlicht sie. Das dauert ein bis
zwei Minuten. Du siehst ein Protokoll mitlaufen.

Wenn oben **Live** in Grün erscheint, ist die Website online.

---

## Schritt 7 — Testadresse prüfen

Ganz oben auf der Seite steht eine Adresse wie:

```
https://susanneshenna.onrender.com
```

Öffne sie und prüfe in Ruhe:

- [ ] Startseite lädt mit Bildern und Schrift
- [ ] Hero-Video läuft
- [ ] Galerie lässt sich durchblättern (Pfeile links/rechts)
- [ ] Klick auf ein Bild öffnet die Grossansicht
- [ ] Menü funktioniert auf dem Handy
- [ ] WhatsApp-Button öffnet den Chat mit `079 704 37 00`
- [ ] Impressum und Datenschutz sind erreichbar
- [ ] Über die Fusszeile kommst du zurück zur Startseite

**Öffne die Adresse auch auf deinem Handy.** Erst wenn dort alles läuft,
gehst du zum nächsten Schritt.

Diese Adresse kannst du bereits deiner Kundin schicken.

---

## Schritt 8 — Eigene Domain hinzufügen

Erst machen, wenn Schritt 7 einwandfrei funktioniert hat.

1. In Render links im Menü auf **Settings**
2. Runterscrollen zu **Custom Domains**
3. Auf **Add Custom Domain** klicken
4. `susanneshenna.ch` eintragen und bestätigen
5. Den Vorgang wiederholen für `www.susanneshenna.ch`

Render zeigt dir jetzt an, dass die Domain noch nicht verifiziert ist,
und blendet die benötigten **DNS-Werte** ein.

> **Diese Werte brauchst du im nächsten Schritt.**
> Lass das Render-Fenster offen oder mach einen Screenshot davon.

---

## Schritt 9 — DNS bei Porkbun eintragen

1. Melde dich auf **porkbun.com** an
2. Gehe zu **Domain Management**
3. Suche `susanneshenna.ch` und klicke auf **DNS** bzw. **Details**

### Welche Werte eintragen?

**Hier die von Render angezeigten DNS-Werte übernehmen.**

Render nennt dir nach Schritt 8 genau, welcher Eintragstyp (A oder CNAME),
welcher Host und welcher Zielwert nötig sind. Diese Werte stehen erst
nach dem Hinzufügen der Domain fest und können sich unterscheiden —
deshalb stehen hier bewusst **keine** Beispielwerte, die du versehentlich
abtippen könntest.

Übertrage sie eins zu eins:

- Typ → wie bei Render angegeben
- Host / Name → wie bei Render angegeben
- Answer / Value → wie bei Render angegeben

### Alte Einträge

Falls bei Porkbun bereits Einträge für dieselben Hosts stehen (oft eine
Parking-Seite), müssen diese **gelöscht** werden, sonst kollidieren sie
mit den neuen.

### Warten

DNS-Änderungen brauchen zwischen wenigen Minuten und mehreren Stunden.
In Render wechselt der Status danach von „Verifying" auf **Verified**,
und das HTTPS-Zertifikat wird automatisch ausgestellt. Du musst dafür
nichts tun.

Danach ist die Website unter **https://susanneshenna.ch/** erreichbar.

---

## Später etwas ändern

1. Datei auf GitHub bearbeiten oder neu hochladen
2. **Commit changes**
3. Render veröffentlicht die Änderung automatisch innerhalb von ein bis
   zwei Minuten

---

## Wenn etwas nicht klappt

**Seite ohne Design, nur Text**
Publish Directory prüfen — es muss `.` sein. Und auf GitHub prüfen, ob
`styles.css` neben `index.html` liegt und nicht in einem Unterordner.

**Bilder fehlen, Text ist aber da**
Der Ordner `images` wurde nicht mit hochgeladen. Auf GitHub nachsehen und
gegebenenfalls nachreichen.

**Render findet das Repository nicht**
Unter **Configure GitHub App** den Zugriff auf das Repository freigeben.

**Domain bleibt auf „Verifying"**
Normal in den ersten Stunden. Prüfe, ob bei Porkbun wirklich exakt die
Werte stehen, die Render anzeigt, und ob alte Einträge gelöscht wurden.

---

## Sicherheit

In diesem Repository stehen keine Passwörter, keine API-Schlüssel und
keine Zugangsdaten — und dort gehört auch nie welche hinein.

Deine Porkbun- und GitHub-Zugangsdaten gibst du ausschliesslich auf den
jeweiligen Websites ein, niemals in einer Datei.
