# Deployment – Bayerisches Pflegewerk Website

Diese Anleitung ist an Ihre IT bzw. den Hosting-Anbieter gerichtet. Die Website kann **ohne Bindung an einen bestimmten Anbieter** auf jedem üblichen Webserver betrieben werden.

---

## Was Sie weitergeben (zum Teilen mit der IT)

**Option A – Quellcode (empfohlen):** Den gesamten Projektordner als ZIP packen. Beim Packen **ausschließen**: den Ordner `node_modules` und den Ordner `.next`. So bleibt die Datei klein und die IT kann überall deployen.

**Option B – Fertiger statischer Auftritt:** Nach `npm run build` den entstandenen Ordner **`out`** als ZIP packen und weitergeben. Die IT legt nur diesen Inhalt auf ihren Webserver – kein Node, kein Build nötig.

Bei **Option A** enthält das ZIP den kompletten Quellcode (u. a. `package.json`, `next.config.ts`, `app/`, `components/`, `content/`, `public/`). Bei **Option B** enthält das ZIP nur den Inhalt des Ordners `out/` (fertige HTML-, CSS- und JS-Dateien).

---

## Voraussetzungen (nur bei Option A / Quellcode-Build)

- **Node.js** Version 18 oder höher (empfohlen: 20 LTS)
- npm (liegt bei Node dabei)

---

## Zwei Wege zum Betrieb

### Weg 1: Statischer Export (empfohlen – anbieterunabhängig)

Nach dem Build entsteht ein **statischer Ordner** (`out/`). Dessen Inhalt kann auf **beliebigen Webservern** bereitgestellt werden (Apache, Nginx, IIS, S3, Netlify, eigener Server o. Ä.). Es wird **kein Node** auf dem Server benötigt.

```bash
npm install
npm run build
```

Anschließend liegt das fertige Projekt im Ordner **`out/`**.  
Dieser Ordner (bzw. sein Inhalt) wird als **Document Root** des Webservers eingerichtet oder in den gewünschten Bereich hochgeladen.

- Startseite: `out/index.html`
- Weitere Seiten: z. B. `out/impressum/index.html`, `out/datenschutz/index.html`
- Wichtig: Der Server muss ggf. so konfiguriert werden, dass Anfragen wie `/impressum` auf `out/impressum/index.html` zeigen (üblich bei statischen Sites).

---

### Weg 2: Betrieb mit Node.js

Falls die IT Node auf dem Server nutzen möchte (z. B. eigener VPS, PM2, systemd):

```bash
npm install
npm run build
npm start
```

Die Anwendung läuft standardmäßig auf **Port 3000**. Port und Host können über Umgebungsvariablen angepasst werden. Ein Reverse-Proxy (z. B. Nginx) kann davor gesetzt werden und die Domain auf diesen Dienst weiterleiten.

---

## Kurzüberblick

| Schritt | Befehl / Aktion |
|--------|------------------|
| Abhängigkeiten installieren | `npm install` |
| Projekt bauen | `npm run build` |
| Statisch deployen | Inhalt von `out/` auf Webserver kopieren |
| Oder mit Node betreiben | `npm start` (Port 3000) |

---

## Technische Hinweise

- **Framework:** Next.js (App Router), React, TypeScript, Tailwind CSS
- **Kontaktformular:** Versand per `mailto:` an info@baypw.de (kein eigenes Backend nötig)
- **Cookies:** Nur technisch notwendig; Zustimmung wird im Local Storage des Browsers gespeichert

Bei Rückfragen können Sie sich an den Auftraggeber der Website wenden.
