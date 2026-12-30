// Kleine gezeichnete Ausschnitte aus Kolleg. Platzhalter: Auf der echten Seite kommen dafür Bilder direkt aus der App.
// Alles darin ist erfunden (Semester aus grafiken/repo/semester). Die englische Fassung entsteht unten aus EN.
const KURVE = 'M8 52c14-34 24-34 30-6s14 28 24-4 20-26 26 4 16 20 26-8 18-18 28 4';
const strich = (extra = '') => `<svg class="strich ${extra}" viewBox="0 0 150 100"><path d="${KURVE}"/><path d="M14 80h92"/></svg>`;
const schalter = (n, an) => `<div class="s-reihe"><span>${n}</span><i class="s-schalter${an ? ' an' : ''}"></i></div>`;
const zeile = (a, b) => `<div class="s-reihe"><span>${a}</span><em>${b}</em></div>`;
const titel = (f, n) => `<div class="s-titel"><i style="background:${f}"></i>${n}</div>`;
const termin = (f, name, unten, art = '') => `<div class="s-termin ${art}" style="--f:${f}"><b>${name}</b><span>${unten}</span></div>`;
const schritt = (n, art) => `<div class="s-schritt ${art}"><i></i>${n}</div>`;
const ZEICHEN = { Termine: 'M3 5h14v12H3zM3 9h14M7 3v4M13 3v4', 'Übungen': 'm3 6 1.500 1.500L7 4.500M10 6h7M3 14l1.500 1.500L7 12.500M10 14h7', Messprotokolle: 'M3 3v14h14M6 13l3-4 3 2 4-6', Tutor: 'M3 4h14v10H9l-4 3v-3H3z' };
const bereich = (n, an) => `<div class="s-bereich${an ? ' an' : ''}"><svg viewBox="0 0 20 20"><path d="${ZEICHEN[n]}"/></svg>${n}</div>`;
const wahl = (n, unten, an) => `<div class="s-wahl${an ? ' an' : ''}"><b>${n}</b><span>${unten}</span></div>`;

const SZENEN = {
  mitlesen: `<div class="s-ipad"><div class="s-karo">${strich()}</div></div><div class="s-mac"><div class="s-kopf"><i></i><i></i><i></i></div><div class="s-karo">${strich()}</div></div>`,
  iphone: `<img src="bilder/iphone.png" alt="">`,
  kurse: `<div class="s-blatt">${titel('#ff6fae', 'STAT')}${schalter('Übungsblätter sind Pflicht', 1)}${schalter('Blätter aus Moodle holen', 1)}${zeile('Fertig bis', 'Testat')}${zeile('Testat', 'alle zwei Wochen')}</div>`,
  aufgabe: `<div class="s-papier"><h4>Aufgabe 2: Frostwarnung</h4><p>Lies Temperaturen ein, bis 999 kommt. Gib aus, wie viele Stunden Frost war.</p><div><small>Eingabe</small><code>3 -1 -4 2 0 999</code></div><div><small>Ausgabe</small><code>Frost: 2 Stunden</code></div></div>`,
  claude: `<svg class="s-roh" viewBox="0 0 160 120"><path d="M22 98c30-3 82 4 116-2M24 99C30 70 72 30 80 16c14 24 48 60 57 81M80 18c-2 30 2 60-1 79"/></svg><svg class="s-pfeil" viewBox="0 0 40 20"><path d="M2 10h34M28 3l8 7-8 7"/></svg><svg class="s-rein" viewBox="0 0 160 120"><path fill="#6cb8ff33" d="M22 98 80 16l58 82z"/><path stroke-dasharray="4 4" d="M80 16v82"/><path d="M80 90h8v8"/><text x="38" y="54">a</text><text x="114" y="54">a</text><text x="86" y="66">h</text></svg>`,
  laufend: `<div class="s-leiste"><span class="s-pille"><i style="background:#6b9bff"></i>AUTO <b>noch 33 Min.</b></span><span>Di 20. Okt.</span><span>11:42</span></div><div class="s-ausklapp">${termin('#6b9bff', 'AUTO Vorlesung', '10:45–12:15, Eiche')}<div class="s-balken"><i></i></div><p>Danach: ROBO Labor, 15:00, Linde</p></div>`,
  unterwegs: `<div class="s-handy"><u></u><h4>Neuer Termin</h4>${zeile('Titel', 'Lerngruppe')}${zeile('Mittwoch', '16:45')}${zeile('Raum', 'Buche')}<div class="s-knopf">Eintragen</div></div>`,
  widgets: `<div class="s-widget"><small>Als Nächstes</small><b>ROBO Labor</b><span>15:00, Linde</span><hr><b>SYS Übung 4</b><span style="color:#ff9f0a">morgen, 23:59</span></div><div class="s-widget s-mensa"><small>Mensa</small><b>Linsencurry</b><b>Kartoffelgratin</b><b>Fischfilet</b><b>Nudelpfanne</b></div>`,
  foto: `<div class="s-karo"><svg class="s-foto" viewBox="0 0 120 84"><path fill="#7fa7c9" d="M0 0h120v84H0z"/><path fill="#e9eef2" d="m0 84 38-52 20 26 18-20 44 46z"/><circle cx="94" cy="20" r="9" fill="#ffe08a"/></svg><svg class="s-notiz" viewBox="0 0 240 170"><path d="M88 22c40-16 66 0 62 34M142 48l8 10 9-9"/><path d="M146 92c8-16 14-14 18-2s10 10 16-2 12-10 16 2M146 116h54"/></svg></div>`,
  layout: `<div class="s-fenster"><div class="s-kopf"><i></i><i></i><i></i></div><div class="s-teile"><u></u><div><u></u><u></u><u></u></div><u></u></div></div><div class="s-blatt">${schalter('Vorschau rechts', 1)}${schalter('Restzeit im Titel', 1)}${schalter('Kurskacheln', 0)}</div>`,
  version: `<figure><img src="bilder/logo.png" alt=""><figcaption>Kolleg</figcaption></figure><figure><img src="bilder/logo-test.png" alt=""><figcaption>Kolleg Test</figcaption></figure>`,
  uebung: `<div class="s-blatt">${titel('#6b9bff', 'AUTO')}${zeile('Blatt 5', 'in 3 Tagen')}${zeile('Übungsstunde 5', 'ohne Frist')}</div>`,
  lasso: `<div class="s-karo">${strich()}<svg class="s-lasso" viewBox="0 0 200 130"><path d="M20 40C34 6 150 2 178 34s8 74-50 84S6 90 20 40z"/></svg></div>`,
  ausfall: `<div class="s-spalte">${termin('#ff6fae', 'STAT Vorlesung', '13:00–14:30, fällt aus', 'aus')}${termin('#6b9bff', 'AUTO Übung', '13:00–14:30, Linde statt Birke')}</div>`,
  vorschlag: `<div class="s-code"><p class="weg">In der Schublade liegen Socken.</p><p class="neu">#figure(</p><p class="neu">&nbsp; caption: [Socken im Schrank],</p><p class="neu">)</p><div><span class="s-knopf leise">Verwerfen</span><span class="s-knopf">Behalten</span></div></div>`,
  frage: `<div class="s-frage"><p>Wie kommt die Tabelle in die Mitte?</p><p>Setz <code>#align(center)</code> davor.</p><kbd>⌘J</kbd></div>`,
  haken: `<div class="s-spalte"><div class="s-abgabe fertig"><i></i><div><b>Blatt 4</b><span>AUTO, erledigt</span></div></div><div class="s-abgabe"><i></i><div><b>Übung 4</b><span>SYS, morgen 23:59</span></div></div></div>`,
  rechte: `<div class="s-blatt">${schalter('Moodle lesen', 1)}${schalter('Blätter ablegen', 1)}${schalter('Mitteilungen', 0)}${schalter('Claude im Kursordner', 0)}</div>`,
  feld: `<div class="s-blatt">${titel('#6cb8ff', 'ROBO Labor')}${zeile('Dienstag', '15:00–16:30')}${zeile('Raum', 'Linde')}${zeile('Gilt', 'nur diesmal')}</div>`,
  symbol: `<div class="s-blatt s-symbol"><div class="s-eingabe">Eine Wolke mit einer Messkurve</div><div class="s-drei"><span class="an"><svg viewBox="0 0 20 20"><path d="M5.9 10.4a3.2 3.2 0 0 1-.2-6.3 4.5 4.5 0 0 1 8.5 1 2.7 2.7 0 0 1-.1 5.300z"/><path d="M2.5 15.5h2.700l1.500-2 2.4 4 2.300-3.5 1.3 1.5h4.800"/></svg></span><span><svg viewBox="0 0 20 20"><circle cx="10" cy="10.5" r="6.8"/><path d="M5.8 12.600c1.3-.2 2-2.8 3.3-2.7 1.2.1 1.5 1.7 2.6 1.5 1.2-.2 1.7-3.5 3-4.1"/><path d="M14.7 9.300V7.300h-2"/></svg></span><span><svg viewBox="0 0 20 20"><path d="M5.9 11.400a3.2 3.2 0 0 1-.2-6.3 4.5 4.5 0 0 1 8.5 1 2.7 2.7 0 0 1-.1 5.300z"/><path d="M5.5 17.400v-2.400M8.5 17.400v-3.600M11.5 17.400v-2.900M14.5 17.400v-4.3"/></svg></span></div><div class="s-farben"><i style="background:#6e99f7"></i><i style="background:#85c2fc"></i><i style="background:#3cc95e" class="hier"></i><i style="background:#cca10c"></i><i style="background:#e8957e"></i><i style="background:#f06fa9"></i><i style="background:#cf90d9"></i><i class="bunt"></i></div><div class="s-knopf">Symbol verwenden</div></div>`,
  start: `<figure><img src="bilder/logo.png" alt=""><figcaption>Willkommen bei Kolleg</figcaption></figure><div class="s-blatt">${schritt('KI erlauben', 'fertig')}${schritt('Semester anlegen', 'fertig')}${schritt('Ersten Kurs anlegen', 'dran')}${schritt('Mit Moodle verbinden', '')}</div>`,
  worte: `<div class="s-worte">Abgegeben werden die PDF und eine ZIP mit allen Messdaten.<i><svg viewBox="0 0 20 20"><path d="M10 16V4M5 9l5-5 5 5"/></svg></i></div><svg class="s-pfeil" viewBox="0 0 40 20"><path d="M2 10h34M28 3l8 7-8 7"/></svg><div class="s-blatt">${titel('#ff6fae', 'So versteht es Kolleg')}${zeile('Datei 1', 'Blatt_3.pdf')}${zeile('Datei 2', 'Messdaten_3.zip')}${zeile('Inhalt der ZIP', 'alle .csv')}</div>`,
  regel: `<div class="s-spalte s-regel"><p>Zu jedem <u>Blatt</u> ein <u>Testat</u>, <u>montags</u> in der <u>nächsten geraden Woche</u>.</p><div class="s-blatt">${zeile('Blatt 5', 'Mo 26. Okt.')}${zeile('Blatt 6', 'Mo 9. Nov.')}</div></div>`,
  karte: `<div class="s-browser"><div class="s-kopf"><i></i><i></i><i></i></div><div class="s-ablage">Dateien hierher ziehen</div></div><div class="s-karte"><small>Abgeben</small><b>AUTO, Blatt 5</b><div class="s-datei"><svg viewBox="0 0 20 24"><path d="M3 2h9l5 5v15H3zM12 2v5h5"/></svg>Blatt_5.pdf</div></div><svg class="s-zug" viewBox="0 0 120 60"><path d="M114 10C84 2 40 8 10 46"/><path d="M9 32v15l14-4"/></svg>`,
  eintraege: `<div class="s-worte">Jeden Montag kommt ein Blatt aus Moodle. Leg eine Datei an und trag die Frist ein.<i><svg viewBox="0 0 20 20"><path d="M10 16V4M5 9l5-5 5 5"/></svg></i></div><svg class="s-pfeil" viewBox="0 0 40 20"><path d="M2 10h34M28 3l8 7-8 7"/></svg><div class="s-blatt"><div class="s-reihe"><b>Ausprobieren</b><em>Blatt 5</em></div>${schritt('Blatt_5.pdf holen', 'fertig')}${schritt('Blatt_5.typ anlegen', 'fertig')}${schritt('Frist: Mo 26. Okt.', 'fertig')}</div>`,
  bereiche: `<div class="s-blatt s-bereiche">${titel('#6b9bff', 'AUTO')}${bereich('Termine')}${bereich('Übungen', 1)}<div class="s-unter">Übung 5</div><div class="s-unter">Übung 4</div>${bereich('Messprotokolle')}${bereich('Tutor')}</div>`,
  aufbau: `<div class="s-seite"><div class="s-kopf"><i></i><i></i><i></i></div><div class="s-halb"><div><p><b>Aufgaben</b><span>Vorlesung</span></p><u></u><u></u><u></u></div><div><p><b>Übung_5.typ</b></p><u></u><u></u><u></u></div></div></div><div class="s-ipad s-hand"><div><u></u><u></u><u></u></div><div class="s-karo">${strich()}</div></div>`,
  vorlage: `<div class="s-spalte">${wahl('Aus eigener Datei', 'Bericht_2.typ', 1)}${wahl('Beschreiben', 'mit Name, Datum und Gruppe')}${wahl('Leer', 'ohne alles anfangen')}</div>`,
  sperre: `<div class="s-frage"><p>Zeig mir die Lösung zu Aufgabe 2.</p><p>Die gibt es ab Dienstag. Einen Tipp bekommst du gleich.</p></div><div class="s-blatt">${titel('#6b9bff', 'AUTO')}${zeile('Lösungen ab', 'nach der Abgabe')}${zeile('Änderung gilt', 'in 24 Stunden')}</div>`,
  hinweise: `<div class="s-seite"><div class="s-kopf"><i></i><i></i><i></i></div><div class="s-halb"><div><p><b>Übung_5.typ</b></p><u></u><u></u><u></u></div><div><p><b>Vorschau</b></p></div></div></div><div class="s-karten"><div class="gut"><i></i><b>ZIP erstellt</b><span>Messdaten_3.zip</span></div><div><i></i><b>1 Fehler im Text</b><span>Die Vorschau wartet.</span></div></div>`,
  dateien: `<div class="s-ordner"><div class="s-dazeilen"><p>Abgaben</p><p>Übungen</p><p>Übung_5.typ</p><p class="an">Bericht_2.pdf</p></div><div class="s-davor"><div><b>Bericht 2</b><u></u><u></u><svg viewBox="0 0 90 40"><path d="M4 2v34h84"/><path d="M6 34c20 0 24-28 38-28s20 28 42 28"/></svg><u></u></div></div></div>`,
  geraete: `<svg class="s-linie" viewBox="0 0 220 120"><rect x="6" y="14" width="124" height="78" rx="7"/><path d="M0 98h136"/><rect x="142" y="34" width="44" height="62" rx="6"/><rect x="194" y="52" width="22" height="44" rx="5"/></svg>`,
};
const EN = {
  'Übungsblätter sind Pflicht': 'Exercise sheets are required', 'Blätter aus Moodle holen': 'Get sheets from Moodle', 'Fertig bis': 'Done by', 'Testat': 'Review', 'alle zwei Wochen': 'every two weeks',
  'Aufgabe 2: Frostwarnung': 'Exercise 2: Frost warning', 'Lies Temperaturen ein, bis 999 kommt. Gib aus, wie viele Stunden Frost war.': 'Read temperatures until you get 999. Print how many hours had frost.',
  'Eingabe': 'Input', 'Ausgabe': 'Output', 'Frost: 2 Stunden': 'Frost: 2 hours', 'noch 33 Min.': '33 min left', 'Di 20. Okt.': 'Tue 20 Oct', 'Danach': 'Next', 'Neuer Termin': 'New event', 'Titel': 'Title',
  'Lerngruppe': 'Study group', 'Mittwoch': 'Wednesday', 'Raum': 'Room', 'Eintragen': 'Add', 'Als Nächstes': 'Up next', 'morgen': 'tomorrow', 'Mensa': 'Canteen', 'Linsencurry': 'Lentil curry',
  'Kartoffelgratin': 'Potato gratin', 'Fischfilet': 'Fish fillet', 'Nudelpfanne': 'Fried noodles', 'Vorschau rechts': 'Preview on the right', 'Restzeit im Titel': 'Time left in the title', 'Kurskacheln': 'Course tiles',
  'Übungsstunde 5': 'Tutorial 5', 'in 3 Tagen': 'in 3 days', 'ohne Frist': 'no deadline', 'fällt aus': 'cancelled', 'Linde statt Birke': 'Lime, not Birch', 'AUTO Übung': 'AUTO Tutorial',
  'In der Schublade liegen Socken.': 'There are socks in the drawer.', 'Socken im Schrank': 'Socks in the wardrobe', 'Verwerfen': 'Discard', 'Behalten': 'Keep', 'Wie kommt die Tabelle in die Mitte?': 'How do I centre the table?',
  'Setz <code>#align(center)</code> davor.': 'Put <code>#align(center)</code> in front of it.', 'erledigt': 'done', 'Moodle lesen': 'Read Moodle', 'Blätter ablegen': 'Save sheets', 'Mitteilungen': 'Notifications',
  'Claude im Kursordner': 'Claude in the course folder', 'Dienstag': 'Tuesday', 'Gilt': 'Applies', 'nur diesmal': 'just this once', 'Vorlesung': 'Lecture', 'Labor': 'Lab', 'Blatt': 'Sheet', 'Übung': 'Exercise',
  'Eine Wolke mit einer Messkurve': 'A cloud with a chart line', 'Symbol verwenden': 'Use icon', 'Willkommen bei Kolleg': 'Welcome to Kolleg',
  'Semester anlegen': 'Create a semester', 'Ersten Kurs anlegen': 'Create the first course', 'Mit Moodle verbinden': 'Connect to Moodle', 'KI erlauben': 'Allow AI',
  'Abgegeben werden die PDF und eine ZIP mit allen Messdaten.': 'We hand in the PDF and a ZIP with all the readings.', 'So versteht es Kolleg': 'What Kolleg understands', 'Datei 1': 'File 1', 'Datei 2': 'File 2',
  'Blatt_3.pdf': 'Sheet_3.pdf', 'Messdaten_3.zip': 'Readings_3.zip', 'Inhalt der ZIP': 'Inside the ZIP', 'alle .csv': 'every .csv',
  'Zu jedem <u>Blatt</u> ein <u>Testat</u>, <u>montags</u> in der <u>nächsten geraden Woche</u>.': 'One <u>review</u> for every <u>sheet</u>, on a <u>Monday</u> in the <u>next even week</u>.', 'Mo 26. Okt.': 'Mon 26 Oct', 'Mo 9. Nov.': 'Mon 9 Nov',
  'Dateien hierher ziehen': 'Drop files here', 'Abgeben': 'Hand in', 'Blatt_5.pdf': 'Sheet_5.pdf',
  'Jeden Montag kommt ein Blatt aus Moodle. Leg eine Datei an und trag die Frist ein.': 'Every Monday there is a new sheet on Moodle. Create a file and add the deadline.', 'Ausprobieren': 'Try it', 'Blatt_5.pdf holen': 'Get Sheet_5.pdf',
  'Blatt_5.typ anlegen': 'Create Sheet_5.typ', 'Frist: Mo 26. Okt.': 'Due: Mon 26 Oct', 'Termine': 'Schedule', 'Übungen': 'Exercises', 'Messprotokolle': 'Lab reports', 'Aufgaben': 'Tasks', 'Übung_5.typ': 'Exercise_5.typ',
  'Aus eigener Datei': 'From your own file', 'Bericht_2.typ': 'Report_2.typ', 'Beschreiben': 'Describe it', 'mit Name, Datum und Gruppe': 'with name, date and group', 'Leer': 'Blank', 'ohne alles anfangen': 'start from nothing',
  'Eiche': 'Oak', 'Linde': 'Lime', 'Buche': 'Beech', 'bilder/iphone.png': 'bilder/en/iphone.png',
  'ZIP erstellt': 'ZIP created',
  '1 Fehler im Text': '1 mistake in the text',
  'Die Vorschau wartet.': 'The preview is waiting.',
  'Bericht_2.pdf': 'Report_2.pdf',
  'Bericht 2': 'Report 2',
  'Vorschau': 'Preview',
  'Abgaben': 'Hand-ins',
  'Zeig mir die Lösung zu Aufgabe 2.': 'Show me the solution to exercise 2.', 'Die gibt es ab Dienstag. Einen Tipp bekommst du gleich.': 'You can see it from Tuesday. Here is a hint for now.',
  'Lösungen ab': 'Solutions from', 'nach der Abgabe': 'after hand-in', 'Änderung gilt': 'Change applies', 'in 24 Stunden': 'in 24 hours',
};
const EN_SUCHE = new RegExp(Object.keys(EN).sort((a, b) => b.length - a.length).map(w => '(?<![A-Za-zÄÖÜäöüß])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![a-zäöüß])').join('|'), 'g');
const szene = n => ['de', 'en'].map(s => `<div class="szene sz-${n}" lang="${s}" aria-hidden="true">${s === 'de' ? SZENEN[n] : SZENEN[n].replace(EN_SUCHE, w => EN[w])}</div>`).join('');
