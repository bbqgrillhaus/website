# BBQ Grillhouse – statische Website

Nachbau von bbqgrillhouse.com für GitHub Pages (reines HTML/CSS/JS, kein Build nötig).

## Struktur
- `index.html` – Startseite
- `about/` – Über Uns (gleiche URL wie im Original: `/about`)
- `impressum/`, `datenschutz/` – Rechtliches
- `css/basis.css` – Gestaltung aller Seiten (Farben und Schriften ganz oben)
- `js/main.js` – Menü, Kopfzeile beim Scrollen, sanftes Hereingleiten und Funken im Einstieg
- `img/`, `fonts/` (lokal): Big Shoulders Display (Überschriften) und Figtree (Text), Lizenzen liegen daneben. Die Icon-Schriften enthalten nur die verwendeten Icons.
- Kopfzeile und Footer stehen in jeder der vier HTML-Dateien: Änderungen überall eintragen

## 1. Bilder lokal holen (einmalig)
Die Website zeigt die `.webp`-Dateien. Die `.jpg`-Dateien sind die Originale dazu: Wer ein Foto tauscht, muss auch die `.webp`-Datei neu erzeugen.

Die Bilder liegen bereits in `img/`. Nur falls welche fehlen, lassen sie sich neu laden (Logo, Hero-Bild und `bg-glut.jpg` ausgenommen):
- Windows: Rechtsklick auf `bilder-laden.ps1` → „Mit PowerShell ausführen"
- Mac/Linux: `./bilder-laden.sh`

## 2. Auf GitHub Pages veröffentlichen
1. Neues Repository auf github.com anlegen
2. Alle Dateien hochladen (inkl. `.nojekyll`)
3. Settings → Pages → Source: „Deploy from a branch", Branch `main`, Ordner `/ (root)`
4. Eigene Domain: unter Settings → Pages bei „Custom domain" `www.bbqgrillhouse.com` eintragen und beim Domain-Anbieter einen CNAME auf `<benutzername>.github.io` setzen
