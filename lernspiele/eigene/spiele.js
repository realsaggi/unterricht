/* Liste der eigenen Lernspiele – wird auf lernspiele/ als Kacheln angezeigt.
 * Neues Spiel: Ordner lernspiele/eigene/<ordnername>/ mit index.html anlegen (Vorlage: _vorlage/),
 * dann hier einen Eintrag ergänzen. Anleitung: README.md im Hauptordner.
 *
 *   ordner   Ordnername (nur a–z, 0–9, Bindestrich)
 *   titel    Name auf der Kachel
 *   symbol   ein Emoji
 *   kurz     ein Satz, worum es geht
 *   faecher  pol, wi, inf, bo (oder eigener Text)
 *   dauer    z. B. '10 Min.'
 *   modus    z. B. 'Beamer, in Teams' oder 'allein am Handy'
 *   versteckt: true  = Spiel liegt schon online, wird aber noch nicht angezeigt
 */
window.EIGENE_SPIELE = [
  { ordner: 'weihnachts-quiz', titel: 'Weihnachts-Blitzquiz', symbol: '🎄',
    kurz: '12 Fragen quer durch Politik, Wirtschaft, Informatik und Ausbildung – zum Ausklang vor den Ferien.',
    faecher: ['pol', 'wi', 'inf', 'bo'], dauer: '10–15 Min.', modus: 'Beamer in Teams oder allein am Handy' }
];
