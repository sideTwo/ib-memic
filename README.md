# Ingenieurbüro Memic — Website

Website für **Ingenieurbüro Memic**, Dipl.-Ing. Denis Memic, Dürkheimer Str. 105,
68309 Mannheim. Tragwerksplanung · Bauphysik · Gutachten.

Dies ist ein **Entwurf zur Ansicht**. Texte, Farben und Aufbau lassen sich jederzeit ändern.

---

## Was das hier ist

Eine schnelle Website ohne Baukasten, ohne Datenbank und ohne Abo-Gebühren eines
Baukastenanbieters. Sie besteht aus ein paar Dateien und läuft auf jedem Webspace.

- **Kein Cookie-Banner**, weil es nichts zuzustimmen gibt: keine Cookies, kein Tracking, keine
  Google-Schriften, keine eingebettete Karte.
- **Nichts, was kaputtgehen kann.** Kein Login, kein Plugin, kein Update.
- **Schnell**, auch unterwegs mit schlechtem Empfang.

## Die Idee: „Rotstift“

Die Seite sieht aus wie ein sauberer Ausführungsplan: Papier, Tusche, feine Linien, Achsen und
Bemaßung. Das einzige Rot ist der Rotstift des Statikers — auf Maßketten, Lastpfeilen und der
Momentenlinie. Statt austauschbarer Baustellenfotos tragen **technische Zeichnungen** die
Seite. Sie bauen sich beim Scrollen Strich für Strich auf.

Vorbilder aus der Recherche: die Oboro-Vorlage (Aufbau, große Schrift, nummerierte Liste),
schlaich bergermann partner und LERA (Zurückhaltung statt Werbesprache), TLC Engineering
(Zeichnungssprache als Ordnungsprinzip).

## Aufbau der Seite

| Nr. | Abschnitt | Inhalt |
|---|---|---|
| 00 | Start | „Statik, die trägt.“, Querschnitt als Planblatt mit Schriftfeld, vier Fakten |
| 01 | Haltung | großer Satz, der sich beim Lesen dunkel färbt; Eckdaten |
| – | Foto-Band | Bewehrung, Symbolbild |
| 02 | Leistungen | fünf Leistungen als aufklappbare Liste, daneben wechselnde Zeichnung |
| 03 | Bauaufgaben | Wohnbau, Gewerbe & Industrie, Tiefbau, Bestand & Denkmal |
| 04 | Ablauf – der Lastpfad | fünf Schritte; am großen Bildschirm baut sich die Zeichnung beim Scrollen auf |
| 05 | Projekte | Referenzliste: Stapel mit 20 Blättern zum Durchblättern, darunter alle 67 Projekte als Liste mit Filter. Konstruktionspläne: Stapel mit 7 Plänen. Klick öffnet das Blatt im Fenster mit Lupe |
| – | Galerie | 12 Baustellenfotos als Diashow |
| 06 | Profil | Porträt, Nachweisberechtigungen, Werdegang als Maßkette |
| 07 | Fragen | sechs häufige Fragen (auch für Google als FAQ ausgezeichnet) |
| 08 | Kontakt | Anfrageformular (öffnet E-Mail), Telefon, Adresse |

Dazu **Impressum** und **Datenschutzerklärung** als eigene Seiten.

## Was bewusst nicht auf der Seite steht

- **Fremde Projekte ohne Freigabe.** Unter „Referenzen“ kommen nur Pläne, die Herr Memic zeigen
  darf. Bei älteren Projekten aus der Zeit als Angestellter (z. B. bei Goldbeck) liegen die Rechte
  meist beim damaligen Arbeitgeber bzw. Bauherrn — vorher klären und kenntlich machen, dass es
  Projekterfahrung vor der Gründung ist.
- **Bewertungen.** Es gibt keine echten; erfundene sind abmahnfähig (§ 5b UWG).
- **„Nachweisberechtigungen für ganz Deutschland“** (stand auf der alten Seite). Belegt sind nur
  Baden-Württemberg und Hessen.
- **Preise.** Nicht bestätigt.
- **Social-Media-Knöpfe.** Die alte Seite verlinkte auf Squarespace statt auf eigene Profile.

## Bevor die Seite online geht

Diese Punkte sind offen. Sie stehen zusätzlich als `TODO Bilal:` im Quelltext.

| Was | Wo | Warum |
|---|---|---|
| **Zustimmung von Herrn Memic** | – | Die Seite nutzt seinen Namen, sein Porträt und seinen Lebenslauf. |
| **Nachweisberechtigung Rheinland-Pfalz?** | `index.html` (Fragen, JSON-LD) | Ludwigshafen fehlt deshalb bewusst im Einsatzgebiet. |
| **Größeres Porträt** | `assets/img/` | Das jetzige hat nur 632 px. |
| **Eigene Projektfotos** | `assets/img/` | Ersetzen die drei Symbolbilder, siehe [MEDIEN.md](assets/img/MEDIEN.md). |
| **AV-Vertrag mit ALL-INKL** | KAS | Muss abgeschlossen sein, bevor die Seite live geht — die Datenschutzerklärung sagt aus, dass es ihn gibt. |


Am 17.09.2026 von Herrn Memic bestätigt und eingetragen: Rechtsform Einzelunternehmen,
USt-IdNr. DE412567259, Mitgliedschaft in den Ingenieurkammern Baden-Württemberg und Hessen,
Diplom in Bosnien und Herzegowina (Universität Tuzla) erworben und in Deutschland anerkannt.

## Umzug auf ib-memic.de (ALL-INKL)

Die Domain liegt derzeit bei Squarespace.

1. Domain zu ALL-INKL umziehen. Den Auth-Code hat Squarespace am 17.09.2026 an Herrn Memic
   geschickt; er liegt bewusst NICHT in diesem Repo, sondern nur bei ihm. Vor dem Umzug den
   Domain-Schutz („Transfer Lock“) bei Squarespace ausschalten.
2. Alle Dateien per FTP hochladen, **inklusive `.htaccess`** (Umleitung auf https://www,
   Komprimierung, Cache-Zeiten).
3. Let's-Encrypt-Zertifikat für `ib-memic.de` und `www.ib-memic.de` aktivieren.
4. Postfach `info@ib-memic.de` bei ALL-INKL anlegen (vorher Mails bei Squarespace sichern).
5. `og:url`, `og:image` und die zwei Bildadressen im JSON-LD in `index.html` auf
   `https://www.ib-memic.de/` umstellen.
6. Auftragsverarbeitungsvertrag mit ALL-INKL im KAS abschließen (die Datenschutzerklärung nennt ihn bereits).
7. **Zuletzt** in allen Seiten (index, ueber-uns, impressum, datenschutz) `noindex, nofollow` auf `index, follow` stellen.
8. Google Search Console: Domain bestätigen, `sitemap.xml` einreichen.

## Für den technischen Blick

```
index.html            Startseite, alle Abschnitte, Zeichnungen als Inline-SVG
ueber-uns.html        Unterseite „Über uns“ mit dem ausführlichen Fließtext
impressum.html
datenschutz.html
404.html              Fehlerseite (greift über ErrorDocument in der .htaccess)
favicon.svg
.htaccess             Serverregeln für ALL-INKL
robots.txt, sitemap.xml
assets/
  css/style.css       das gesamte Design, Farben als Variablen in :root
  js/main.js          Menü, Zeichnen, Lastpfad, Formular
  fonts/              Inter Tight, lokal (SIL Open Font License 1.1)
  img/                Fotos (AVIF/WebP/JPEG), Logo — Herkunft in MEDIEN.md
```

Kein Build-Schritt, kein npm, kein Framework.

**Lokal ansehen:** im Ordner darüber `serve.ps1 -Port 4720` starten und
`http://localhost:4720/ib-memic/index.html` öffnen.

**Nach jeder Änderung an `style.css` oder `main.js`** das `?v=` in allen drei HTML-Seiten
hochzählen — ALL-INKL lässt CSS und JS einen Monat im Browser liegen.

**Ohne JavaScript** und bei „Bewegung reduzieren“ ist alles vollständig sichtbar: Die
Zeichnungen stehen fertig da, der Lastpfad ist ein normaler Abschnitt.

### Ein Projekt ergänzen (Projekte)

Alles steht in `index.html` im Abschnitt „Projekte“.

1. **Nur Text:** in der Liste `liste67__zeilen` eine Zeile `<li data-bereich="…">` kopieren. Die
   Schreibweise des Bereichs muss zu den anderen passen, daraus entstehen Filter und Zahlen.
2. **Mit Blatt im Stapel:** Bild in `_material/Update 2026-12/bilder-bauen.py` ergänzen und das Skript
   laufen lassen. Dann einen `<button class="planblatt">` kopieren und die `data-`Angaben anpassen
   (`data-format` = Breite durch Höhe des großen Bilds). In der Liste aus dem `<span>` einen Knopf mit
   `data-blatt` machen, gleiche Nummer wie `data-nr`. Die Gesamtzahl neben den Pfeilen steht im HTML.
3. **Vorher abdecken:** Bauherr, Straßennamen, Hausnummern und Firmennamen. Das Ergebnis ansehen.
4. **Galerie:** Zeile in `diashow__klein-reihe` ergänzen, Bild über dasselbe Skript bauen. Keine Stockfotos.

