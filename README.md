# Unterricht bei Herrn Sagorski – Schülerseite

Öffentliche Seite: <https://realsaggi.github.io/unterricht/>
Startseite (`index.html`) → Klassenseiten (`<KLASSE>/`) → Lernseiten und Erklärungen.
Dazu: `lernspiele/` und `videos/`.

**Grundregel:** Keine Schülernamen, keine Noten, keine Cookies, keine Tracker, keine eingebetteten Fremdinhalte (kein YouTube-iframe).
Fremdangebote nur als Link. Vor jedem externen Link zeigt die Seite automatisch „Sie verlassen jetzt die Unterrichtsseite“.

## Gemeinsame Extras: `bti-seite.js`

Eine Datei für alle Seiten. Sie macht:

- **Navigation** oben und unten: ◀ Zurück · 🏠 Alle Klassen › Klasse › Seite · Vor ▶ (Vor nur aktiv, wenn man vorher zurück gegangen ist).
- **Weihnachtsmodus**: Startseite kleiner Hinweis (Matrix bleibt), Klassenseiten festlicher Hintergrund mit Schnee und „Frohe Weihnachten, <Klasse>!“, Lern- und Erklärseiten nur eine Lichterkette.
- **Hinweis vor externen Links.**
- Auf der Startseite die Kacheln **Lernspiele** und **Lern-/Erklärvideos**, falls sie in einer neu erzeugten `index.html` fehlen.

Eingebunden mit `<script src="../bti-seite.js"></script>` vor `</body>` (auf der Startseite ohne `../`).
Zur Sicherheit lädt auch `datenschutz-hinweis.js` sie nach. So bleibt alles da, auch wenn `online.py` Seiten neu baut.
**Für `online.py`:** In den Vorlagen für Klassenseite, Lernseite und Erklärung die Zeile `<script src="../bti-seite.js"></script>` vor `</body>` ergänzen.
Die Erklärungsseiten laden sonst kein Skript, dort fehlt die Navigation nach einem Neubau ohne diese Zeile.

### Weihnachtsmodus an/aus

In `bti-seite.js` oben:

```js
const WEIHNACHTEN = {
  an: 'auto',          // 'auto' = nach Datum · true = immer an · false = aus
  von: '2026-12-01',
  bis: '2027-01-06',
  ...
```

Zum Ansehen ohne Änderung: `?weihnachten=an` oder `?weihnachten=aus` an die Adresse hängen.
Für nächstes Jahr nur `von`, `bis`, `letzteStunde` und `wiederAb` anpassen.

## Kahoot-Link ändern

In `lernspiele/index.html` die Zeile `const KAHOOT_PROFIL = '';` suchen und den Link zum eigenen Kahoot-Profil oder zur Sammlung eintragen.
Eingetragen seit 16.12.2026 (Konto über das Microsoft-Schulkonto). Leer = „Link folgt“.
Einzelne Kahoots: in `KAHOOT_QUIZZE` darunter den Teilen-Link aus Kahoot als neue Zeile ergänzen.

## Neues eigenes Lernspiel hochladen

1. Ordner `lernspiele/eigene/_vorlage/` kopieren und umbenennen, z. B. `lernspiele/eigene/bundestag-quiz/`
   (nur Kleinbuchstaben, Ziffern, Bindestrich). Die Datei heißt immer `index.html`.
2. Für ein Quiz nur den Block `SPIEL` oben im Skript ändern: Titel, Fragen, Antworten, richtige Antwort (`r: 0` = erste).
   Ein ganz anderes, selbst gebautes (vibe-codetes) Spiel geht auch: einfach dessen `index.html` in den Ordner legen.
3. In `lernspiele/eigene/spiele.js` einen Eintrag ergänzen:
   ```js
   { ordner: 'bundestag-quiz', titel: 'Bundestag-Quiz', symbol: '🏛️',
     kurz: 'Wer macht was in Berlin?', faecher: ['pol'], dauer: '10 Min.', modus: 'Beamer in Teams' },
   ```
   Mit `versteckt: true` liegt das Spiel online, erscheint aber noch nicht als Kachel (zum Testen).
4. Optional ganz unten im Spiel `<script src="../../../bti-seite.js"></script>` für die Navigation (in der Vorlage schon drin).

**Checkliste für eigene Spiele (Datenschutz):**

- alles in einer Datei, keine Skripte, Schriften oder Bilder von fremden Servern (kein CDN, kein Google Fonts, kein Analytics)
- keine Namen, Klassen oder Ergebnisse abfragen oder speichern, kein `localStorage`, kein Senden an Server
- Bilder nur aus dem eigenen Ordner oder als data-URL
- Testen: Seite öffnen, F12 → Netzwerk: Es dürfen nur Dateien von `realsaggi.github.io` geladen werden.
