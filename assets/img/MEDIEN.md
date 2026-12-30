# Bilder – Herkunft und Aufbau

Alle Bilder liegen in drei Formaten vor (AVIF, WebP, JPEG) und mehreren Breiten. Der Browser
wählt selbst das kleinste passende. Die Originale liegen **nicht** im Repo, sondern unter
`C:\Users\bilal\Desktop\sideTwo Projekte\Website Kunden\ib-memic\_material\Stock\`. Die Web-Fassungen baut
`C:\Users\bilal\Desktop\sideTwo Projekte\Website Kunden\ib-memic\_material\fotos-bauen.sh` (braucht ffmpeg).

| Datei | Motiv | Herkunft | Lizenz | Hinweis auf der Seite |
|---|---|---|---|---|
| `foto-bewehrung-{960,1600,2560}` | Bewehrungskorb von unten, s/w, auf 2:1 beschnitten | Unsplash, **JANG RACHEL** (@rachelhee), Foto-ID `ug3PIey6fI4` | Unsplash-Lizenz | „Symbolbild“ im Foto-Band |
| `foto-halle-{800,1200,1800}` | Stahltragwerk mit PV-Modulen, fast entsättigt | Unsplash, **Hasnan Monir** (@monirhasnan), Foto-ID `7UqBA8aBf2E` | Unsplash-Lizenz | „Symbolbild“ bei den Bauaufgaben |
| `foto-fachwerk-{1280,2560}` | Fachwerkträger, s/w | Unsplash, **Anton Maksimov** (@juvnsky), Foto-ID `ieFQLMfamIo` | Unsplash-Lizenz | „Hintergrund: Symbolbild“ im Kontakt |
| `denis-memic-{320,632}` | Porträt des Inhabers | von Herrn Memic am 17.09.2026 geschickt (632 × 635 px), Quelle `Desktop\sideTwo Projekte\Website Kunden\ib-memic\_material\Stock\memic-portrait-whatsapp.png`; die alte Fassung von der Squarespace-Seite liegt daneben als `memic-portrait-original.png` | Herr Memic | Wird mit 316 px angezeigt, also genau halbe Dateigröße = scharf auf 2×-Bildschirmen |
| `logo-marke.svg`, `favicon.svg` | Bildmarke: offener Planrahmen, rote Ecke, M von Memic | Vorlage von Herrn Memic (06.10.2026, PNG 803 x 379); Pixel ausgemessen und als Pfade nachgezeichnet | Herr Memic | – |
| `og-bild.jpg` | Vorschaubild 1200 x 630 fuer WhatsApp und Google | gebaut aus Desktop/sideTwo Projekte/Website Kunden/ib-memic/_material/og-bild/index.html (Edge headless + ffmpeg) | eigene Arbeit | – |

| `referenz-NN-*` | Zeichnungen zu 20 Projekten, NN = Nummer in der Referenzliste | `Referenzliste2026.pdf` von Herrn Memic (30.12.2026) | **offen:** Rechte an Ansichten und Perspektiven muss Herr Memic bestätigen | Projekte, Referenzliste |
| `plan-wi-*` | Konstruktionspläne Wiesbaden-Biebrich, Projekt 67-DM/26 | `Pläne.zip` von Herrn Memic (30.12.2026), Bauherr und Bauort sind dort leer | Ingenieurbüro Memic | Projekte, Konstruktionspläne |
| `baustelle-NN-*` | 12 Baustellenfotos aus 2025 und 2026 | `Bilder Baustelle.zip` von Herrn Memic (30.12.2026) | Herr Memic | Galerie |

Alle übrigen technischen Zeichnungen stehen als SVG direkt in `index.html` und sind eigene Darstellungen.

## Projekte und Galerie

Gebaut mit `_material/Update 2026-12/bilder-bauen.py`, dort stehen auch Ausschnitte und abgedeckte Stellen.
Abgedeckt oder abgeschnitten sind: Straßennamen (Nr. 7, 18, 28, 38, 62), Hausnummern der Nachbarn (Nr. 36), Firmenname auf dem Lkw (Nr. 12).
Nicht verwendet: zehn `AdobeStock_*`-Dateien (keine eigenen Baustellen, Lizenz unklar), WhatsApp-Bilder
(Urheber unklar) und Fotos von 2022 bis 2024 (Zeit vor der hauptberuflichen Selbständigkeit).
Fotos werden ohne EXIF gespeichert, damit keine GPS-Orte online gehen.

## Warum „Symbolbild“ dransteht

Fremde Baustellenfotos ohne Hinweis würden wirken wie Projekte des Büros. Das wäre
irreführende Werbung (§ 5 UWG). Deshalb trägt jedes Stockfoto sichtbar die Beschriftung, und
im Impressum stehen die Fotografen.

## Die alten Bilder von ib-memic.de

Die Bilder der Squarespace-Seite wurden **bewusst nicht übernommen**. Es sind Bildschirmfotos
unklarer Herkunft (Dateinamen wie `Screenshot 2026-09-12 154117.png`), das große Titelbild
ist vermutlich KI-generiert. Nur das Porträt stammt erkennbar von Herrn Memic selbst.

## Eigene Fotos einsetzen

1. Foto nach `Desktop\sideTwo Projekte\Website Kunden\ib-memic\_material\Stock\` legen.
2. In `fotos-bauen.sh` die Quelldatei austauschen und das Skript laufen lassen.
3. In `index.html` den `alt`-Text anpassen und die Beschriftung „Symbolbild“ entfernen.
4. Im Impressum den Bildnachweis anpassen.

**Porträt in höherer Auflösung:** Die Squarespace-Seite ib-memic.de ist seit dem 17.09.2026
abgelaufen ("Website Expired"), das Bild ist dort also nicht mehr in besserer Auflösung zu holen;
im Internet Archive gibt es keine Sicherung. Eine schärfere Fassung kann nur von Herrn Memic
selbst kommen — am besten die Originaldatei aus Kamera oder Handy, nicht über WhatsApp geschickt
(WhatsApp rechnet Bilder herunter). Ab 960 px Kantenlänge lohnt der Tausch. Skript dafür:
`Desktop/sideTwo Projekte/Website Kunden/ib-memic/_material/portraet-bauen.sh`.
