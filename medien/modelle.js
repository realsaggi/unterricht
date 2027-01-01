/* Inhalte der drehbaren Modelle, ein Eintrag je Thema */
window.LERN_MODELLE = {
  neuss: { titel: 'Der Weg einer Idee durchs Rathaus', form: 'treppe', punkte: [
    { t: 'Bürger', i: '🙋', x: 'Sie wählen Rat und Bürgermeister, stellen Anträge und sammeln Unterschriften.' },
    { t: 'Stadtrat', i: '🏛️', x: 'Er berät und stimmt ab: Was wird gebaut? Wofür gibt die Stadt Geld aus?' },
    { t: 'Bürgermeister/in', k: 'Bürgermeister', i: '👔', x: 'Leitet die Ratssitzung und sorgt dafür, dass der Beschluss umgesetzt wird.' },
    { t: 'Verwaltung', i: '🧑‍💼', x: 'Die Mitarbeitenden im Rathaus planen, beauftragen Firmen und kontrollieren.' }] },
  werbung: { titel: 'Die AIDA-Treppe', form: 'treppe', punkte: [
    { t: 'Aufmerksamkeit', k: 'Attention', i: '👀', x: 'Bunte Farben, laute Musik, ein Promi: Sie sollen hinsehen.' },
    { t: 'Interesse', k: 'Interest', i: '🤔', x: 'Sie wollen mehr wissen: Was kann das Produkt?' },
    { t: 'Wunsch', k: 'Desire', i: '😍', x: 'Das Produkt verspricht ein gutes Gefühl. Jetzt wollen Sie es haben.' },
    { t: 'Kauf', k: 'Action', i: '🛒', x: '„Nur heute!“ Sie sollen schnell klicken. Stopp: Brauche ich das wirklich?' }] },
  gesetz: { titel: 'Die Gesetzes-Treppe', form: 'treppe', punkte: [
    { t: 'Idee', i: '💡', x: 'Regierung, Bundestag oder Bundesrat bringen einen Entwurf ein.' },
    { t: 'Bundestag', i: '🏛️', x: 'Drei Lesungen, dann stimmen die Abgeordneten ab.' },
    { t: 'Bundesrat', i: '🗺️', x: 'Die 16 Länder stimmen zu oder legen Einspruch ein.' },
    { t: 'Bundespräsident/in', k: 'Präsident', i: '✍️', x: 'Prüft das Verfahren und unterschreibt.' },
    { t: 'Veröffentlichung', k: 'Gilt!', i: '📜', x: 'Das Gesetz steht im Bundesgesetzblatt und gilt.' }] },
  kaufvertrag: { titel: 'Vom Klick zum Kaufvertrag', form: 'treppe', punkte: [
    { t: 'Werbung im Shop', k: 'Werbung', i: '🖼️', x: 'Nur eine Einladung. Noch hat niemand etwas versprochen.' },
    { t: 'Antrag', i: '🖱️', x: 'Die Kundin erklärt: Ich will kaufen. Das ist die erste Willenserklärung.' },
    { t: 'Annahme', i: '📧', x: 'Der Shop sagt Ja. Das ist die zweite Willenserklärung.' },
    { t: 'Vertrag', i: '🤝', x: 'Beide Erklärungen passen zusammen. Jetzt haben beide Seiten Pflichten.' }] },
  wahl: { titel: 'Fünf Säulen schützen Ihre Stimme', form: 'saeulen', punkte: [
    { t: 'allgemein', i: '👥', x: 'Alle ab dem Wahlalter dürfen wählen.' }, { t: 'unmittelbar', i: '➡️', x: 'Ich wähle direkt, ohne Vertreter.' },
    { t: 'frei', i: '🕊️', x: 'Niemand darf mich zwingen oder bestechen.' }, { t: 'gleich', i: '⚖️', x: 'Jede Stimme zählt gleich viel.' }, { t: 'geheim', i: '🤫', x: 'Niemand sieht, was ich ankreuze.' }] },
  widerruf: { titel: 'Zwei Rechte, zwei Fristen', text: 'Stellen Sie ein, wie viele Tage seit dem Kauf vergangen sind. Der Kauf war online, geliefert wurde sofort.', max: 740,
    regler: [{ id: 't', t: 'Tage seit der Lieferung', min: 0, max: 800, step: 1, w: 5 }],
    balken: [{ t: 'Widerruf übrig', k: 'Widerruf', e: ' Tage', f: '#2b9a4b', w: function (w) { return Math.max(0, 14 - w.t); } }, { t: 'Gewährleistung übrig', k: 'Gewährl.', e: ' Tage', f: '#e0a21b', w: function (w) { return Math.max(0, 730 - w.t); } }],
    faelle: [{ t: 'Nach 1 Woche', w: { t: 7 } }, { t: 'Nach 1 Monat', w: { t: 30 } }, { t: 'Nach 1 Jahr', w: { t: 365 } }, { t: 'Zurück', w: { t: 5 } }],
    satz: function (w) { return w.t <= 14 ? '<b>Widerruf möglich:</b> Sie können ohne Grund zurückgeben.' : w.t <= 730 ? '<b>Kein Widerruf mehr.</b> Aber: Hat die Ware einen Mangel, können Sie noch reklamieren.' : '<b>Beide Fristen sind vorbei.</b>'; } },
  rueckblickA: { titel: 'Meine Lernlandkarte', punkte: [
    { t: 'Beruf', i: '🔧', x: 'Rollen, Stärken und Berufe kennen, Steckbrief schreiben.' }, { t: 'Betrieb', i: '🏭', x: 'Betriebe in Neuss, Stellenanzeige, E-Mail.' },
    { t: 'Stadt', i: '🏛️', x: 'Rat und Bürgermeister, wählen ab 16.' }, { t: 'Staat', i: '📜', x: 'So entsteht ein Gesetz.' }] },
  marktquiz: { titel: 'Die vier Themen des Halbjahres', punkte: [
    { t: 'Preis', i: '💶', x: 'Viel Nachfrage und wenig Angebot: Der Preis steigt.' }, { t: 'Werbung', i: '📣', x: 'Die AIDA-Treppe führt zum Kauf.' },
    { t: 'Kaufvertrag', i: '🤝', x: 'Antrag und Annahme gehören zusammen.' }, { t: 'Widerruf', i: '📦', x: 'Online gekauft: Es gibt eine Frist zum Zurückgeben.' }] },
  grundpreis: { titel: 'Grundpreis-Rechner', text: 'Verändern Sie zwei Müsli-Packungen. Welche ist pro Kilo günstiger?', max: 14,
    regler: [{ id: 'g1', t: 'Kleine Packung', min: 200, max: 500, step: 25, w: 375, e: ' g' }, { id: 'p1', t: 'Preis klein', min: 1, max: 4, step: .1, w: 2.4, e: ' €', n: 2 }, { id: 'g2', t: 'Große Packung', min: 600, max: 1500, step: 50, w: 750, e: ' g' }, { id: 'p2', t: 'Preis groß', min: 2, max: 9, step: .1, w: 4.2, e: ' €', n: 2 }],
    balken: [{ t: 'klein pro kg', k: 'klein', e: ' €', n: 2, f: '#e06a1b', w: function (w) { return w.p1 / w.g1 * 1000; } }, { t: 'groß pro kg', k: 'groß', e: ' €', n: 2, f: '#2f74d6', w: function (w) { return w.p2 / w.g2 * 1000; } }],
    satz: function (w) { var a = w.p1 / w.g1, b = w.p2 / w.g2; return Math.abs(a - b) < 1e-9 ? '<b>Beide sind gleich teuer.</b>' : '<b>Günstiger ist die ' + (a < b ? 'kleine' : 'große') + ' Packung.</b> Verglichen wird der Preis für 1 kg.'; } },
  regierung: { titel: 'Das Haus mit drei Säulen', form: 'saeulen', punkte: [
    { t: 'Gesetze machen', k: 'Legislative', i: '📜', f: '#2f74d6', x: 'Bundestag und Bundesrat beschließen Gesetze.' }, { t: 'Ausführen', k: 'Exekutive', i: '⚙️', f: '#e06a1b', x: 'Kanzler/in und Minister regieren und führen Gesetze aus.' }, { t: 'Recht sprechen', k: 'Judikative', i: '⚖️', f: '#2b9a4b', x: 'Unabhängige Gerichte prüfen. Ganz oben: das Bundesverfassungsgericht.' }] },
  gerecht: { titel: 'Zwölf Kekse gerecht verteilen', text: 'Drei Azubis bekommen 12 Kekse. Wählen Sie eine Regel.', max: 9,
    regler: [{ id: 'r', t: 'Regel (1 = gleich, 2 = Leistung, 3 = Bedarf)', min: 1, max: 3, step: 1, w: 1 }],
    balken: [{ t: 'Nora: viel gearbeitet', k: 'Nora', f: '#2f74d6', w: function (w) { return [4, 7, 3][w.r - 1]; } }, { t: 'Ben: großer Hunger', k: 'Ben', f: '#e06a1b', w: function (w) { return [4, 3, 7][w.r - 1]; } }, { t: 'Mina: schon satt', k: 'Mina', f: '#2b9a4b', w: function (w) { return [4, 2, 2][w.r - 1]; } }],
    faelle: [{ t: '⚖️ Gleichheit', w: { r: 1 } }, { t: '💪 Leistung', w: { r: 2 } }, { t: '🤲 Bedarf', w: { r: 3 } }, { t: 'Zurück', w: { r: 1 } }],
    satz: function (w) { return ['<b>Gleichheit:</b> Alle bekommen gleich viel.', '<b>Leistung:</b> Wer mehr gearbeitet hat, bekommt mehr.', '<b>Bedarf:</b> Wer mehr braucht, bekommt mehr.'][w.r - 1] + ' Ist das für Sie gerecht?'; } },
  mindestlohn: { titel: 'Lohn-Rechner', text: 'Probieren Sie Stundenlohn und Stunden aus. Das Netto ist grob geschätzt (80 %).', max: 4000,
    regler: [{ id: 'l', t: 'Stundenlohn', min: 15, max: 22, step: .5, w: 17, e: ' €', n: 2 }, { id: 'h', t: 'Stunden im Monat', min: 40, max: 165, step: 5, w: 100 }, { id: 'a', t: 'Ausgaben im Monat', min: 600, max: 2000, step: 50, w: 1200, e: ' €' }],
    balken: [{ t: 'Brutto', e: ' €', f: '#2f74d6', w: function (w) { return w.l * w.h; } }, { t: 'Netto', e: ' €', f: '#2b9a4b', w: function (w) { return w.l * w.h * .8; } }, { t: 'Ausgaben', e: ' €', f: '#e06a1b', w: function (w) { return w.a; } }, { t: 'Rest', e: ' €', f: '#13909b', w: function (w) { return w.l * w.h * .8 - w.a; } }],
    satz: function (w, z) { var r = w.l * w.h * .8 - w.a; return r >= 0 ? '<b>Es bleiben etwa ' + z(r) + ' € übrig.</b>' : '<b>Es fehlen etwa ' + z(-r) + ' €.</b> Dann kann der Sozialstaat helfen, zum Beispiel mit Wohngeld.'; } },
  rueckblickE: { titel: 'Vier Merkbilder des Halbjahres', punkte: [
    { t: 'Drei Säulen', i: '🏛️', x: 'Gesetze machen, ausführen, Recht sprechen.' }, { t: 'Gerechtigkeit', i: '⚖️', x: 'Gleichheit, Leistung, Bedarf.' }, { t: 'Mindestlohn', i: '💶', x: 'Weniger darf kein Betrieb zahlen.' }, { t: 'Sicherheitsnetz', i: '🛟', x: 'Der Sozialstaat hilft, wenn das Geld nicht reicht.' }] },
  sozial: { titel: 'Fünf Säulen der Sozialversicherung', form: 'saeulen', punkte: [
    { t: 'Kranken', i: '🏥', x: 'Arzt, Medikamente, Krankenhaus.' }, { t: 'Renten', i: '👵', x: 'Geld im Alter, wenn ich nicht mehr arbeite.' }, { t: 'Arbeitslosen', k: 'Arbeitslos', i: '📉', x: 'Geld und Hilfe, wenn ich meine Arbeit verliere.' }, { t: 'Pflege', i: '🤲', x: 'Hilfe, wenn ich gepflegt werden muss.' }, { t: 'Unfall', i: '🦺', x: 'Unfall bei der Arbeit oder auf dem Weg dorthin. Den Beitrag zahlt nur der Betrieb.' }] },

  hate: { titel: 'Von der Meinung zur Straftat', form: 'treppe', punkte: [
    { t: 'Meinung', i: '💬', f: '#2b9a4b', x: 'Kritik an einer Sache. Geschützt durch Art. 5 GG.' }, { t: 'Grenzwertig', i: '😒', f: '#d9b21b', x: 'Unhöflich und abwertend, aber nicht strafbar.' }, { t: 'Beleidigung', i: '🤬', f: '#e08a1b', x: 'Angriff auf eine Person. § 185 StGB.' }, { t: 'Bedrohung', i: '⚠️', f: '#d6541b', x: 'Jemand kündigt eine Straftat oder Gewalt an. § 241 StGB.' }, { t: 'Volksverhetzung', k: 'Hetze', i: '🚫', f: '#c2263a', x: 'Hetze gegen eine Gruppe von Menschen. § 130 StGB.' }] },
  counter: { titel: 'Fünf Wege der Gegenrede', punkte: [
    { t: 'Solidarität', i: '💪', x: 'Zeigen, dass die Person nicht allein ist.' }, { t: 'Nachfragen', i: '❓', x: '„Was genau meinst du damit?“' }, { t: 'Fakten', i: '📊', x: 'Ruhig richtigstellen, am besten mit Quelle.' }, { t: 'Humor', i: '😄', x: 'Entspannt die Lage. Nie auf Kosten der Betroffenen.' }, { t: 'Grenze + melden', k: 'Melden', i: '🚩', x: 'Bei Straftaten: Beweise sichern und melden.' }] },
  melden: { titel: 'Die Hilfe-Treppe: Was tue ich zuerst?', form: 'treppe', punkte: [
    { t: 'Schützen', i: '🛡️', x: 'Betroffene ansprechen: „Ich habe das gesehen. Brauchst du Hilfe?“ Private Daten sichern.' }, { t: 'Sichern', i: '📸', x: 'Screenshot mit Datum, Uhrzeit, Profilname und Link.' }, { t: 'Widersprechen', k: 'Antworten', i: '💬', x: 'Sachlich antworten, wenn ich mich sicher fühle. Mitlesende sehen: Das ist nicht okay.' }, { t: 'Melden', i: '🚩', x: 'Bei der Plattform und bei den Admins melden.' }, { t: 'Anzeigen', i: '⚖️', x: 'Bei Bedrohung oder Volksverhetzung: Polizei, auch über die Internetwache.' }] },
  marktformen: { titel: 'Mehr Anbieter, mehr Wettbewerb', text: 'Wie viele Anbieter gibt es? Die Balken sind ein Modell, keine echten Preise.', max: 100,
    regler: [{ id: 'n', t: 'Zahl der Anbieter', min: 1, max: 30, step: 1, w: 1 }],
    balken: [{ t: 'Preis (Modell)', k: 'Preis', f: '#e06a1b', w: function (w) { return 40 + 50 / w.n; } }, { t: 'Auswahl (Modell)', k: 'Auswahl', f: '#2b9a4b', w: function (w) { return Math.min(95, 5 + 28 * Math.log(w.n)); } }],
    faelle: [{ t: '1 Anbieter', w: { n: 1 } }, { t: '4 Anbieter', w: { n: 4 } }, { t: '30 Anbieter', w: { n: 30 } }],
    satz: function (w) { return w.n === 1 ? '<b>Monopol:</b> Ein Anbieter, kein Wettbewerb. Deshalb gibt es eine Aufsicht.' : w.n < 9 ? '<b>Oligopol:</b> Wenige Anbieter beobachten sich genau.' : '<b>Polypol:</b> Viele Anbieter, starker Wettbewerb. Kunden können leicht wechseln.'; } },
  rundfunk: { titel: 'Drei Aufgaben der Medien', form: 'saeulen', punkte: [
    { t: 'Informieren', i: '📰', x: 'Sagen, was passiert ist. Geprüft und verständlich.' }, { t: 'Kontrollieren', i: '🔍', x: 'Fehler und Skandale aufdecken. Darum spricht man von der „vierten Gewalt“.' }, { t: 'Meinung bilden', k: 'Meinung', i: '💭', x: 'Verschiedene Sichtweisen zeigen, damit ich selbst urteilen kann.' }] },
  wallbox: { titel: 'Lohnt sich ein Auftrag?', text: 'Rechnen Sie mit eigenen Zahlen, zum Beispiel für eine Klingelanlage.', max: 1600,
    regler: [{ id: 'p', t: 'Verkaufspreis', min: 300, max: 1500, step: 50, w: 900, e: ' €' }, { id: 'm', t: 'Material', min: 100, max: 700, step: 25, w: 300, e: ' €' }, { id: 'h', t: 'Arbeitszeit', min: 1, max: 10, step: 1, w: 5, e: ' Std.' }],
    balken: [{ t: 'Material', e: ' €', f: '#8a4bc4', w: function (w) { return w.m; } }, { t: 'Arbeit (70 €/Std.)', k: 'Arbeit', e: ' €', f: '#2f74d6', w: function (w) { return w.h * 70; } }, { t: 'Preis', e: ' €', f: '#e06a1b', w: function (w) { return w.p; } }, { t: 'Gewinn', e: ' €', f: '#2b9a4b', w: function (w) { return w.p - w.m - w.h * 70; } }],
    satz: function (w, z) { var g = w.p - w.m - w.h * 70; return g > 0 ? '<b>Gewinn: ' + z(g) + ' €.</b> Der Auftrag lohnt sich.' : g < 0 ? '<b>Verlust: ' + z(-g) + ' €.</b> Preis erhöhen oder Kosten senken.' : '<b>Genau null.</b> Kosten gedeckt, aber kein Gewinn.'; } },
  podium: { titel: 'Der Ablauf der Podiumsdiskussion', form: 'treppe', punkte: [
    { t: 'Eingangsstatement', k: 'Statement', i: '🎤', x: 'Jede Rolle sagt in einer Minute ihre Position.' }, { t: 'Runde 1', i: '💬', x: 'Brauchen wir das?' }, { t: 'Runde 2', i: '💶', x: 'Wer soll zahlen?' }, { t: 'Publikum', i: '🙋', x: 'Fragen aus der Klasse.' }, { t: 'Abstimmung', i: '🗳️', x: 'Hat sich die Meinung verändert?' }] },
  praesentation: { titel: 'Drei Minuten gut gefüllt', form: 'treppe', punkte: [
    { t: 'Einstieg', i: '👋', x: 'Worum geht es? Ein Satz genügt.' }, { t: 'Zahlen', i: '📊', x: 'Nachfrage, Konkurrenz und Preis mit den wichtigsten Zahlen.' }, { t: 'Empfehlung', i: '✅', x: 'Klares Ja oder Nein, mit Begründung.' }, { t: 'Fragen', i: '❓', x: 'Ruhig antworten. Nachfragen ist erlaubt.' }] },
  deepfake: { titel: 'Die vier Prüfschritte', form: 'treppe', punkte: [
    { t: 'Quelle', i: '🔎', x: 'Wer hat es zuerst veröffentlicht? Gibt es ein Impressum?' }, { t: 'Datum', i: '📅', x: 'Aktuell oder ein altes Video in neuem Zusammenhang?' }, { t: 'Belege', i: '📎', x: 'Zitate, Dokumente, Links?' }, { t: 'Zweite Quelle', k: '2. Quelle', i: '✌️', x: 'Berichten seriöse Medien oder Faktenchecker dasselbe?' }] },
  hoechstpreis: { titel: 'Wenn der Staat den Preis festlegt', text: 'Ohne Eingriff liegt der Preis im Modell bei 50. Legen Sie selbst einen Preis fest.', max: 100,
    regler: [{ id: 'p', t: 'Festgelegter Preis', min: 26, max: 74, step: 2, w: 50 }],
    balken: [{ t: 'Nachfrage', f: '#2f74d6', w: function (w) { return 100 - w.p; } }, { t: 'Angebot', f: '#e06a1b', w: function (w) { return (w.p - 20) / .6; } }, { t: 'Verkauft', f: '#2b9a4b', w: function (w) { return Math.min(100 - w.p, (w.p - 20) / .6); } }],
    faelle: [{ t: '🔽 Höchstpreis 38', w: { p: 38 } }, { t: '🔼 Mindestpreis 62', w: { p: 62 } }, { t: 'Gleichgewicht', w: { p: 50 } }],
    satz: function (w, z) { var d = 100 - w.p - (w.p - 20) / .6; return Math.abs(d) < .5 ? '<b>Gleichgewicht:</b> Angebot und Nachfrage passen zusammen.' : d > 0 ? '<b>Preis zu niedrig für den Markt:</b> ' + z(d) + ' Kunden gehen leer aus (Mangel).' : '<b>Preis zu hoch für den Markt:</b> ' + z(-d) + ' Stück bleiben übrig (Überschuss).'; } },

  pv: { titel: 'PV-Rechner', text: 'Rechnen Sie mit einem anderen Dach als in der Aufgabe.', max: 2000,
    regler: [{ id: 'k', t: 'Anlage', min: 3, max: 9, step: 1, w: 6, e: ' kWp' }, { id: 'e', t: 'Eigenverbrauch', min: 20, max: 80, step: 5, w: 30, e: ' %' }],
    balken: [{ t: 'gespart', e: ' €', f: '#2b9a4b', w: function (w) { return w.k * 900 * w.e / 100 * .35; } }, { t: 'Einspeisung', k: 'Einsp.', e: ' €', f: '#e0a21b', w: function (w) { return w.k * 900 * (1 - w.e / 100) * .08; } }, { t: 'Vorteil im Jahr', k: 'Vorteil', e: ' €', f: '#2f74d6', w: function (w) { return w.k * 900 * (w.e / 100 * .35 + (1 - w.e / 100) * .08); } }],
    satz: function (w) { return 'Selbst genutzter Strom spart 0,35 € pro kWh, eingespeister bringt nur 0,08 €. <b>Mehr Eigenverbrauch bringt also mehr.</b>'; } },
  betriebscheck: { titel: 'Nachhaltig auf drei Säulen', form: 'saeulen', punkte: [
    { t: 'Ökologie', i: '🌍', f: '#2b9a4b', x: 'Klima und Rohstoffe schützen, zum Beispiel Kupfer recyceln.' }, { t: 'Ökonomie', i: '💶', f: '#2f74d6', x: 'Kosten sparen und Aufträge sichern.' }, { t: 'Soziales', i: '🤝', f: '#e06a1b', x: 'Faire Arbeitszeiten, Weiterbildung, Gesundheit.' }] },
  influencer: { titel: 'Werbung, Meinung oder Information?', punkte: [
    { t: 'Werbung', i: '📢', f: '#c23b4e', x: 'Jemand bekommt Geld oder Produkte. Muss gekennzeichnet sein.' }, { t: 'Meinung', i: '💬', f: '#e0a21b', x: 'Persönliche Bewertung: „Ich finde …“' }, { t: 'Information', i: '📘', f: '#2f74d6', x: 'Fakten, die man überprüfen kann, mit Quelle.' }] },
  urheber: { titel: 'Darf ich das posten? Vier Fragen', form: 'treppe', punkte: [
    { t: 'Selbst gemacht?', k: 'Selbst?', i: '✏️', x: 'Eigene Bilder und Texte dürfen Sie nutzen.' }, { t: 'Lizenz?', i: '📄', x: 'Fremdes nur mit Erlaubnis oder freier Lizenz.' }, { t: 'Personen gefragt?', k: 'Personen?', i: '🙂', x: 'Wer zu erkennen ist, muss einverstanden sein.' }, { t: 'Quelle genannt?', k: 'Quelle?', i: '🏷️', x: 'Name, Titel, Lizenz und Link angeben.' }] },
  jav: { titel: 'Die Mitbestimmungs-Treppe', form: 'treppe', punkte: [
    { t: 'Information', i: 'ℹ️', x: 'Der Betrieb muss rechtzeitig informieren.' }, { t: 'Mitwirkung', i: '🗣️', x: 'Die Vertretung wird angehört und kann Vorschläge machen.' }, { t: 'Mitbestimmung', i: '🤝', x: 'Ohne Zustimmung geht es nicht.' }] },
  filterblase: { titel: 'So wächst eine Filterblase', text: 'Wie oft liken Sie Videos mit derselben Meinung?', max: 100,
    regler: [{ id: 'l', t: 'Likes für dieselbe Meinung', min: 0, max: 20, step: 1, w: 0 }],
    balken: [{ t: 'gleiche Meinung', k: 'gleich', e: ' %', f: '#8a4bc4', w: function (w) { return 95 - 45 * Math.exp(-w.l / 5); } }, { t: 'andere Meinungen', k: 'andere', e: ' %', f: '#13909b', w: function (w) { return 5 + 45 * Math.exp(-w.l / 5); } }],
    faelle: [{ t: '👍 5 Likes', w: { l: 5 } }, { t: '👍 20 Likes', w: { l: 20 } }, { t: 'Neu anfangen', w: { l: 0 } }],
    satz: function (w) { return (w.l < 3 ? '<b>Der Feed ist gemischt.</b>' : w.l < 11 ? '<b>Der Feed kippt.</b> Sie sehen immer mehr vom Gleichen.' : '<b>Filterblase:</b> Andere Meinungen kommen kaum noch vor.') + ' (Modell, keine echten Daten)'; } },
  mediencheck: { titel: 'Vier Schritte vor dem Teilen', form: 'treppe', punkte: [
    { t: 'Quelle', i: '🏢', x: 'Offizielle Stelle wie KfW oder BAFA? Oder anonymer Account?' }, { t: 'Datum', i: '📅', x: 'Gilt die Regel heute noch?' }, { t: 'Belege', i: '📎', x: 'Zahlen, Links, Dokumente?' }, { t: 'Zweite Quelle', k: '2. Quelle', i: '✌️', x: 'Steht es auch bei der Behörde oder in seriösen Medien?' }] },
  erklaervideo: { titel: 'Vom Auftrag zum Video', form: 'treppe', punkte: [
    { t: 'Empfänger', i: '👵', x: 'Wer schaut zu? Was weiß die Person schon?' }, { t: 'Botschaft', i: '🎯', x: 'Eine Kernbotschaft in einem Satz.' }, { t: 'Storyboard', i: '🗂️', x: 'Sechs Felder: sehen, hören, Dauer.' }, { t: 'Aufnahme', i: '🎬', x: 'Hände und Zeichnungen, keine Gesichter.' }, { t: 'Check', i: '✅', x: 'Zahlen und Rechte prüfen.' }] },
  premiere: { titel: 'Vier Kriterien der Jury', punkte: [
    { t: 'richtig', i: '✅', x: 'Zahlen stimmen, Quelle ist genannt.' }, { t: 'verständlich', i: '🗣️', x: 'Auch ohne Fachwissen klar.' }, { t: 'fair', i: '⚖️', x: 'Keine Angst, keine Übertreibung.' }, { t: 'gut gemacht', i: '🎬', x: 'Bild, Ton und Länge passen.' }] },

  raten: { titel: 'Was kostet ein Ratenkauf wirklich?', text: 'Beispiel: ein Handy für 600 €. Verändern Sie Rate und Laufzeit.', max: 1500,
    regler: [{ id: 'r', t: 'Rate im Monat', min: 20, max: 45, step: 1, w: 30, e: ' €' }, { id: 'm', t: 'Laufzeit', min: 12, max: 36, step: 6, w: 24, e: ' Monate' }],
    balken: [{ t: 'Barpreis', e: ' €', f: '#2f74d6', w: function () { return 600; } }, { t: 'alle Raten', e: ' €', f: '#e06a1b', w: function (w) { return w.r * w.m; } }, { t: 'Mehrkosten', k: 'mehr', e: ' €', f: '#c23b4e', w: function (w) { return w.r * w.m - 600; } }],
    satz: function (w, z) { var d = w.r * w.m - 600; return d > 0 ? '<b>Sie zahlen ' + z(d) + ' € mehr</b> als beim Barkauf.' : d < 0 ? '<b>Damit wäre das Handy noch nicht bezahlt.</b> Es fehlen ' + z(-d) + ' €.' : '<b>Kein Aufpreis.</b> Genau hinsehen: Gibt es versteckte Kosten?'; } },
  vertragsfallen: { titel: 'Vier Schutzschilde', punkte: [
    { t: 'Button-Lösung', k: 'Button', i: '🔘', x: 'Kosten entstehen nur, wenn der Knopf das klar sagt.' }, { t: 'Widerruf', i: '↩️', x: 'Bei Online-Verträgen gibt es in der Regel eine Frist zum Zurücktreten.' }, { t: 'Kündigungsbutton', k: 'Kündigen', i: '🛑', x: 'Online abgeschlossen heißt: auch online kündbar.' }, { t: 'Shop-Check', i: '🔍', x: 'Impressum, Bezahlarten, Preise und Bewertungen prüfen.' }] },
  steuer: { titel: 'Lohnt sich die Steuererklärung?', text: 'Rechnen Sie mit anderen Werten als in der Aufgabe.', max: 3500,
    regler: [{ id: 'k', t: 'Einfacher Weg', min: 1, max: 20, step: 1, w: 10, e: ' km' }, { id: 't', t: 'Arbeitstage', min: 100, max: 210, step: 10, w: 180 }, { id: 'a', t: 'Arbeitsmittel', min: 0, max: 1000, step: 50, w: 200, e: ' €' }],
    balken: [{ t: 'Fahrtkosten', k: 'Fahrt', e: ' €', f: '#2f74d6', w: function (w) { return w.k * w.t * .38; } }, { t: 'Arbeitsmittel', k: 'Mittel', e: ' €', f: '#e06a1b', w: function (w) { return w.a; } }, { t: 'zusammen', e: ' €', f: '#2b9a4b', w: function (w) { return w.k * w.t * .38 + w.a; } }], linie: function () { return 1230; },
    satz: function (w, z) { var s = w.k * w.t * .38 + w.a; return 'Gelbe Linie = Pauschale 1.230 €. ' + (s > 1230 ? '<b>Sie liegen ' + z(s - 1230) + ' € darüber:</b> Nachweisen lohnt sich.' : '<b>Sie liegen darunter:</b> Die Pauschale gilt automatisch.'); } },
  finanzplan: { titel: 'Die Haushaltswaage', text: 'Stellen Sie einen eigenen Plan ein.', max: 3000,
    regler: [{ id: 'n', t: 'Netto', min: 800, max: 2300, step: 50, w: 1600, e: ' €' }, { id: 'm', t: 'Miete', min: 300, max: 1100, step: 25, w: 600, e: ' €' }, { id: 'a', t: 'Alles andere', min: 200, max: 1200, step: 25, w: 700, e: ' €' }],
    balken: [{ t: 'Einnahmen', k: 'Einn.', e: ' €', f: '#2b9a4b', w: function (w) { return w.n; } }, { t: 'Ausgaben', k: 'Ausg.', e: ' €', f: '#e06a1b', w: function (w) { return w.m + w.a; } }, { t: 'Übrig', e: ' €', f: '#2f74d6', w: function (w) { return w.n - w.m - w.a; } }],
    satz: function (w, z) { var r = w.n - w.m - w.a; return (r >= 0 ? '<b>Übrig: ' + z(r) + ' € im Monat.</b>' : '<b>Es fehlen ' + z(-r) + ' €.</b> Vorsicht, Schuldenfalle!') + ' Die Miete ist ' + z(w.m / w.n * 100) + ' % vom Netto.'; } },
  interpolation: { titel: 'Zwischen zwei Punkten', text: 'Schieben Sie die gesuchte Stelle zwischen x0 = 10 und x1 = 20.', max: 90,
    regler: [{ id: 'x', t: 'gesuchte Stelle x', min: 10, max: 20, step: .5, w: 12, n: 1 }, { id: 'a', t: 'y0 (bei x0 = 10)', min: 10, max: 80, step: 5, w: 20 }, { id: 'b', t: 'y1 (bei x1 = 20)', min: 10, max: 80, step: 5, w: 70 }],
    balken: [{ t: 'y0', f: '#2f74d6', w: function (w) { return w.a; } }, { t: 'gesuchtes y', k: 'y', n: 1, f: '#e0a21b', w: function (w) { return w.a + (w.b - w.a) * (w.x - 10) / 10; } }, { t: 'y1', f: '#2b9a4b', w: function (w) { return w.b; } }],
    satz: function (w, z) { return 'x liegt bei <b>' + z((w.x - 10) * 10) + ' % des Weges</b> von x0 nach x1. Um genau diesen Anteil geht auch y von y0 nach y1.'; } },
  reisekosten: { titel: 'So arbeitet die Staffel', text: 'Jeder Kilometer fällt in seine Stufe.', max: 290,
    regler: [{ id: 'k', t: 'Strecke', min: 0, max: 400, step: 10, w: 120, e: ' km' }],
    balken: [{ t: '1–100 km', e: ' €', n: 2, f: '#2f74d6', w: function (w) { return Math.min(w.k, 100) * 1.05; } }, { t: '101–200 km', e: ' €', n: 2, f: '#e06a1b', w: function (w) { return Math.max(0, Math.min(w.k, 200) - 100) * .75; } }, { t: 'über 200 km', e: ' €', n: 2, f: '#2b9a4b', w: function (w) { return Math.max(0, w.k - 200) * .55; } }],
    satz: function (w) { return w.k <= 100 ? 'Nur der erste Zweig wird gebraucht: <b>if km &lt;= 100</b>' : w.k <= 200 ? 'Der zweite Zweig passt: <b>elif km &lt;= 200</b>. Die ersten 100 km bleiben teurer.' : 'Der letzte Zweig passt: <b>else</b>. Beide Stufen davor sind voll.'; } },
  datumstester: { titel: 'Prüfen in vier Stufen', form: 'treppe', punkte: [
    { t: 'Jahr', i: '📆', x: 'Ist die Jahreszahl sinnvoll?' }, { t: 'Monat', i: '🗓️', x: 'Liegt der Monat zwischen 1 und 12?' }, { t: 'Tag', i: '1️⃣', x: 'Gibt es diesen Tag in diesem Monat?' }, { t: 'Schaltjahr', i: '🐸', x: 'Nur im Februar wichtig: 28 oder 29 Tage?' }] },
  datumsdifferenz: { titel: 'Volle Monate plus Tage', text: 'Tagnummer im Jahr 2023 (kein Schaltjahr), 1. Januar = 0.', max: 370,
    regler: [{ id: 'm', t: 'Monat', min: 1, max: 12, step: 1, w: 3 }, { id: 't', t: 'Tag', min: 1, max: 28, step: 1, w: 10 }],
    balken: [{ t: 'volle Monate', k: 'Monate', f: '#2f74d6', w: function (w) { return [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334][w.m - 1]; } }, { t: 'Tage im Monat', k: 'Tage', f: '#e06a1b', w: function (w) { return w.t - 1; } }, { t: 'Ergebnis', f: '#2b9a4b', w: function (w) { return [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334][w.m - 1] + w.t - 1; } }],
    satz: function (w) { return 'Die Schleife läuft <b>' + (w.m - 1) + '-mal</b> und zählt die vollen Monate zusammen. Dann kommt Tag − 1 dazu.'; } },
  sparplan: { titel: 'Zinseszins sichtbar machen', text: 'Startkapital 1.000 €.', max: 3300,
    regler: [{ id: 'p', t: 'Zinssatz', min: 1, max: 8, step: .5, w: 3, e: ' %', n: 1 }, { id: 'j', t: 'Jahre', min: 0, max: 15, step: 1, w: 6 }],
    balken: [{ t: 'Start', e: ' €', f: '#2f74d6', w: function () { return 1000; } }, { t: 'ohne Zinseszins', k: 'einfach', e: ' €', f: '#e06a1b', w: function (w) { return 1000 + 10 * w.p * w.j; } }, { t: 'mit Zinseszins', k: 'Zinseszins', e: ' €', f: '#2b9a4b', w: function (w) { return 1000 * Math.pow(1 + w.p / 100, w.j); } }],
    satz: function (w, z) { return 'Die Schleife läuft <b>' + w.j + '-mal</b>. Der Zinseszins bringt ' + z(1000 * Math.pow(1 + w.p / 100, w.j) - 1000 - 10 * w.p * w.j, 2) + ' € extra.'; } },

  led: { titel: 'Eine LED blinkt', text: 'Drücken Sie auf Start. Links der Pi, rechts die Steckplatine.', leds: [{ f: '#ff4d4d', t: 'GPIO 8' }], modi: ['langsam (1 s)', 'schnell (0,2 s)'],
    code: ['while True:', '    # LED an', '    # warten', '    # LED aus', '    # warten'],
    lauf: function (t, k, m) { var p = m ? .2 : 1, a = t % (2 * p) < p; return { an: [a ? 1 : 0], z: a ? [1, 2] : [3, 4], s: a ? '<b>1 = an:</b> Strom fließt durch die LED.' : '<b>0 = aus:</b> Es fließt kein Strom.' }; } },
  licht: { titel: 'Grünes oder rotes Licht?', text: 'Beispiel Akku: Wählen Sie den Ladestand. Das Programm entscheidet.', leds: [{ f: '#ff4d4d', t: 'rot' }, { f: '#51cf66', t: 'grün' }], modi: ['Akku 10 %', 'Akku 20 %', 'Akku 70 %'],
    code: ['if akku < 20:', '    # rote LED an', 'else:', '    # grüne LED an'],
    lauf: function (t, k, m) { var g = [10, 20, 70][m], h = g < 20; if (t < .8) return { an: [0, 0], z: [0], s: 'Ist ' + g + ' kleiner als 20?' }; return { an: h ? [1, 0] : [0, 1], z: h ? [1] : [2, 3], s: h ? '<b>Ja:</b> Rot leuchtet, bitte laden.' : '<b>Nein:</b> Es gilt else, Grün leuchtet.' }; } },
  ampel: { titel: 'Die Ampel mit Funktion', text: 'Jeder Aufruf von zeige() schaltet alle drei LEDs auf einmal.', leds: [{ f: '#ff4d4d', t: 'rot' }, { f: '#ffd43b', t: 'gelb' }, { f: '#51cf66', t: 'grün' }],
    code: ['def zeige(r, g, gr, sekunden):', '    ...  # LEDs schalten und warten', '', 'zeige(…)   # eine Zeile pro Phase'],
    lauf: function (t) { var u = t % 6, a = u < 2 ? 0 : u < 3 ? 1 : u < 5 ? 2 : 3; return { an: [[0, 0, 1], [0, 1, 0], [1, 0, 0], [1, 1, 0]][a], z: [3], s: '<b>Phase ' + (a + 1) + ' von 4:</b> ' + ['freie Fahrt', 'Achtung, gleich Rot', 'anhalten', 'gleich geht es los'][a] }; } },
  nacht: { titel: 'Nachtmodus mit while', text: 'Die Schleife läuft, solange die Bedingung stimmt.', leds: [{ f: '#ff4d4d', t: 'rot' }, { f: '#ffd43b', t: 'gelb' }, { f: '#51cf66', t: 'grün' }],
    code: ['runde = 1', 'while runde <= 4:', '    # Gelb an, warten, Gelb aus, warten', '    runde = runde + 1', 'print("Guten Morgen")'],
    lauf: function (t) { var r = Math.floor(t / 1.6) + 1, u = t % 1.6; if (r > 4) return { an: [0, 0, 0], z: [4], s: '<b>runde ist jetzt 5.</b> Die Bedingung ist falsch, die Schleife ist zu Ende.' }; return { an: [0, u > .3 && u < .9 ? 1 : 0, 0], z: u < .3 ? [1] : u < 1.3 ? [2] : [3], s: '<b>runde = ' + r + '</b>' + (u < .3 ? ': Ist ' + r + ' kleiner oder gleich 4? Ja.' : '') }; } },
  taster: { titel: 'Fußgängerampel mit Taster', text: 'Starten Sie und drücken Sie dann den Taster.', taster: 'Taster drücken', leds: [{ f: '#ff4d4d', t: 'rot' }, { f: '#ffd43b', t: 'gelb' }, { f: '#51cf66', t: 'grün' }, { f: '#4dabf7', t: 'Fußgänger' }],
    code: ['while True:', '    if GPIO.input(23) == 1:', '        ...  # Ampel einmal durchschalten', '    time.sleep(0.05)'],
    lauf: function (t, k) { var u = k < 0 ? 99 : t - k; if (u > 7) return { an: [0, 0, 1, 0], z: [0, 1, 3], s: '<b>Autos haben Grün.</b> Die Schleife fragt immer wieder: Ist der Taster gedrückt?' }; return u < 1 ? { an: [0, 1, 0, 0], z: [2], s: '<b>Gedrückt!</b> Autos bekommen Gelb.' } : u < 2 ? { an: [1, 0, 0, 0], z: [2], s: 'Autos haben Rot. Kurz warten, sicher ist sicher.' } : u < 5 ? { an: [1, 0, 0, 1], z: [2], s: '<b>Fußgänger dürfen gehen.</b>' } : u < 6 ? { an: [1, 0, 0, 0], z: [2], s: 'Fußgänger müssen warten. Die Straße wird frei.' } : { an: [1, 1, 0, 0], z: [2], s: 'Rot und Gelb: Gleich fahren die Autos.' }; } },
  fehler: { titel: 'Fehlersuche in fünf Schritten', form: 'treppe', punkte: [
    { t: 'Zeile', i: '🔢', x: 'Welche Zeilennummer nennt die Meldung? Auch die Zeile darüber ansehen.' }, { t: 'Art', i: '🏷️', x: 'SyntaxError, NameError, TypeError …' }, { t: 'Ursache', i: '🔎', x: 'Doppelpunkt, Einrückung, Tippfehler, Text statt Zahl?' }, { t: 'Ändern', i: '🔧', x: 'Immer nur eine Sache ändern.' }, { t: 'Testen', i: '▶️', x: 'Noch einmal starten. Bei Hardware auch Kabel, GND und LED-Richtung prüfen.' }] },
  lauflicht: { titel: 'Lauflicht mit Liste', text: 'Die for-Schleife holt einen Pin nach dem anderen aus der Liste.', leds: [0, 1, 2, 3, 4].map(function (i) { return { f: ['#ff4d4d', '#ff922b', '#ffd43b', '#51cf66', '#4dabf7'][i], t: '[' + i + ']' }; }), modi: ['langsam', 'schnell'],
    code: ['LEDS = [24, 25, 8, 7, 12]', '# Schleife: ein Pin nach dem anderen', '#   LED an – warten – LED aus'],
    lauf: function (t, k, m) { var i = Math.floor(t / (m ? .15 : .7)) % 5; return { an: [0, 1, 2, 3, 4].map(function (n) { return n === i ? 1 : 0; }), z: [1, 2], s: 'pin = <b>LEDS[' + i + ']</b> = GPIO ' + [24, 25, 8, 7, 12][i] }; } },
  rueckblickPPZ: { titel: 'Ihr Lernweg im Halbjahr', form: 'treppe', punkte: [
    { t: 'Scratch', i: '🧩', x: 'Blöcke zusammenstecken, Abläufe verstehen.' }, { t: 'Python', i: '🐍', x: 'Variablen, if, for und while als Text schreiben.' }, { t: 'LED', i: '💡', x: 'Der Pi schaltet echte Hardware.' }, { t: 'Ampel', i: '🚦', x: 'Funktion, Schleife und Taster arbeiten zusammen.' }, { t: 'Eigenes Projekt', k: 'Projekt', i: '🚀', x: 'Was wollen Sie als Nächstes bauen?' }] },
  wuerfel: { titel: 'Der LED-Würfel', text: 'Drücken Sie den Taster. So viele LEDs leuchten, wie gewürfelt wurde.', taster: 'Würfeln', leds: [1, 2, 3, 4, 5, 6].map(function (i) { return { f: '#4dabf7', t: String(i) }; }),
    code: ['def wuerfeln():', '    return random.randint(1, 6)', '', 'zahl = wuerfeln()', 'for pin in leds[:zahl]:', '    GPIO.output(pin, 1)'],
    lauf: (function () { var alt = -1, z = 0; return function (t, k) { if (k < 0) return { an: [0, 0, 0, 0, 0, 0], z: [], s: 'Noch nicht gewürfelt.' }; if (k !== alt) { alt = k; z = 1 + Math.floor(Math.random() * 6); } var u = t - k, n = u < .9 ? 1 + Math.floor(u * 14) % 6 : z; return { an: [1, 2, 3, 4, 5, 6].map(function (i) { return i <= n ? 1 : 0; }), z: u < .9 ? [1] : [4, 5], s: u < .9 ? 'Der Würfel rollt …' : 'Gewürfelt: <b>' + z + '</b>' }; }; })() }
};
