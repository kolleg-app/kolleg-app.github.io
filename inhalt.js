// Texte, die sich nicht von selbst ändern, immer [Deutsch, Englisch]. Alles andere steht in daten.js.
const STATIONEN = [
 { id: 'heute', zeit: '07:50', farbe: '#ffd257', kurz: ['Heute', 'Today'], bild: ['heute.png', ''],
   titel: ['Beim Frühstück sehen, was ansteht', 'See what is due over breakfast'],
   text: ['„Heute“ zeigt zuerst, was sich geändert hat, dann die nächsten Abgaben und den Stundenplan.', '“Today” starts with what has changed, then lists upcoming assignments and the day’s classes.'],
   alt: ['Die Seite Heute mit Terminen und Abgaben', 'The Today page with classes and assignments'],
   fakten: [
    [['Fristen', 'Deadlines'], ['kommen aus Moodle, auch die der Quizze. Kolleg fragt tagsüber etwa jede halbe Stunde nach.', 'come from Moodle, quizzes included. During the day Kolleg checks about every half hour.']],
    [['Abhaken', 'Checking off'], ['geht mit einem Rechtsklick, ein Doppelklick öffnet die Aufgabe in Moodle.', 'takes a right-click. A double-click opens the assignment in Moodle.']],
    [['Gruppenabgaben', 'Group work'], ['gelten als erledigt, sobald jemand aus der Gruppe abgegeben hat.', 'counts as done as soon as anyone in the group has handed it in.']]] },
 { id: 'unterwegs', zeit: '08:40', farbe: '#ff8a80', kurz: ['Unterwegs', 'On the way'], bild: ['iphone.png', 'iphone'],
   titel: ['In der Bahn den Raum nachschlagen', 'Look up the room on the train'],
   text: ['Auf dem iPhone steht dasselbe wie am Mac, nur kleiner. Bisher zeigt es Heute, Kurse und Abgaben. Die App, die du hier siehst, wird gerade gebaut.', 'The iPhone shows what the Mac shows, only smaller. So far that means Today, courses and assignments. The app pictured here is being built right now.'],
   alt: ['Zwei iPhones mit Heute und Kalender', 'Two iPhones showing Today and the calendar'],
   fakten: [
    [['Ohne Konto', 'No account'], ['Die Daten kommen über dein eigenes iCloud Drive vom Mac.', 'Your data travels from the Mac through your own iCloud Drive.']],
    [['Stand', 'Freshness'], ['Unten steht immer, von wann die Daten sind.', 'The bottom of the page always says how old the data is.']]] },
 { id: 'kalender', zeit: '10:40', farbe: '#ff9f7a', kurz: ['Kalender', 'Calendar'], bild: ['kalender.png', ''],
   titel: ['Zwischen zwei Vorlesungen die Woche planen', 'Plan the week between two lectures'],
   text: ['Die Übung am Mittwoch ist in einem anderen Raum, die Vorlesung am Donnerstag fällt aus. Beides steht direkt im Termin. Die rote Linie zeigt, wo du gerade bist.', 'Wednesday’s tutorial has moved to another room and Thursday’s lecture is cancelled. Both are noted on the event itself. The red line shows where you are right now.'],
   alt: ['Der Wochenkalender mit Vorlesungen, einer Raumänderung und einem Ausfall', 'The week with lectures, a room change and a cancellation'],
   fakten: [
    [['Neue Termine', 'New events'], ['legst du mit dem Plus an: einmalig, jede Woche oder alle zwei Wochen.', 'start with the plus button: once, every week or every two weeks.']],
    [['Änderungen', 'Changes'], ['gelten nur diesmal oder ab jetzt. Was du selbst geändert hast, überschreibt kein Abgleich.', 'apply just this once or from now on. Syncing never overwrites what you changed yourself.']],
    [['Ferien', 'Holidays'], ['stehen als „vorlesungsfrei“ im Kalender, die wöchentlichen Termine fallen dann weg.', 'are marked as lecture-free, and weekly events disappear for that time.']],
    [['Freie Zeiten', 'Free slots'], ['siehst du im Kurs: Die Termine der anderen Kurse stehen blass dahinter.', 'are easy to spot inside a course, where the other courses’ events show faintly behind it.']]] },
 { id: 'ipad', zeit: '12:30', farbe: '#6cb8ff', kurz: ['Schreibseite', 'Handwriting'], bild: ['ipad.png', 'ipad'],
   titel: ['Auf dem iPad rechnen, das Blatt daneben', 'Work it out on the iPad, next to the sheet'],
   text: ['Zu jedem Übungsblatt gehört eine Schreibseite für den Apple Pencil. Am Mac kannst du mitlesen, während du weiterschreibst.', 'Every exercise sheet comes with a page for the Apple Pencil. You can read along on the Mac while you keep writing.'],
   alt: ['Links das Übungsblatt, rechts die karierte Schreibseite auf dem iPad', 'The exercise sheet on the left, squared paper on the right'],
   fakten: [
    [['Papier', 'Paper'], ['Du schreibst auf Karos oder direkt auf das Aufgabenblatt.', 'Write on squared paper or straight onto the exercise sheet.']],
    [['Skizzen', 'Sketches'], ['wählst du mit dem Lasso aus. Am Mac kommen sie mit einem Klick in die Hausaufgabe.', 'are picked with the lasso. On the Mac, one click puts them into your homework.']],
    [['Ablage', 'Filing'], ['Jede Seite liegt danach auch auf dem Mac, samt PDF.', 'Each page is also stored on the Mac, along with a PDF.']]] },
 { id: 'hausaufgabe', zeit: '15:15', farbe: '#ff6fae', kurz: ['Hausaufgabe', 'Homework'], bild: ['hausaufgabe.png', ''],
   titel: ['Links schreiben, rechts sehen, wie es wird', 'Write on the left, see the page on the right'],
   text: ['Kolleg holt das neue Blatt aus Moodle und legt die Datei dazu an. Du schreibst in Typst, und die fertige Seite ändert sich beim Tippen mit.', 'Kolleg fetches the new sheet from Moodle and creates the file for it. You write in Typst, and the finished page updates as you type.'],
   alt: ['Eine Hausaufgabe: links der Text, rechts die Vorschau', 'A homework file: text on the left, preview on the right'],
   fakten: [
    [['Fehler', 'Mistakes'], ['sind an ihrer Stelle unterstrichen. Die letzte gute PDF bleibt so lange erhalten.', 'are underlined where they happen. The last good PDF is kept until they are fixed.']],
    [['Befehle', 'Commands'], ['erklären sich mit gedrückter ⌘-Taste, mit einem kurzen Beispiel.', 'explain themselves when you hold ⌘, with a short example.']],
    [['Fotos', 'Photos'], ['nimmst du direkt mit iPhone oder iPad auf. Aufnahmeort und Kameradaten entfernt Kolleg.', 'can be taken straight from your iPhone or iPad. Kolleg strips the location and camera data.']],
    [['Lösungen', 'Solutions'], ['lädt Kolleg nie. Was danach aussieht, bleibt in Moodle.', 'are never downloaded. Anything that looks like one stays in Moodle.']]] },
 { id: 'claude', zeit: '16:40', farbe: '#5fd07e', kurz: ['Claude', 'Claude'], bild: ['claude.png', ''],
   titel: ['Claude zeichnet die Abbildung', 'Claude draws the figure'],
   text: ['Vorschläge stehen grün in der Datei, bis du sie behältst oder verwirfst. Fragst du nach einer Aufgabe, bekommst du Hinweise. Lösungen gibt es erst, wenn die Frist sicher vorbei ist.', 'Suggestions stay green in the file until you keep or discard them. Ask about an exercise and you get hints. Solutions only come once the deadline has definitely passed.'],
   alt: ['Grün markierte Änderung von Claude, daneben die gezeichnete Abbildung', 'A change by Claude marked in green, next to the finished figure'],
   fakten: [
    [['Skizzen', 'Sketches'], ['vom iPad oder als Foto zeichnet Claude sauber nach und fügt nichts hinzu.', 'from the iPad or a photo are redrawn cleanly, with nothing added.']],
    [['Kurze Fragen', 'Quick questions'], ['stellst du mit ⌘J direkt an der Stelle, an der du schreibst.', 'can be asked with ⌘J right where you are typing.']],
    [['Zugriff', 'Access'], ['Claude liest nur den Ordner des Kurses. Dafür sorgt eine Sperre von macOS.', 'Claude can only read the course folder. A macOS sandbox enforces that.']]] },
 { id: 'code', zeit: '18:00', farbe: '#5ec8d8', kurz: ['Programmieren', 'Coding'], bild: ['code.png', ''],
   titel: ['Das C-Programm gleich hier ausführen', 'Run the C program right here'],
   text: ['Unter dem Code liegt ein echtes Terminal. „Ausführen“ startet das Programm, „Stopp“ hält es an, auch wenn es in einer Schleife hängt.', 'There is a real terminal below the code. “Run” starts the program and “Stop” ends it, even when it is stuck in a loop.'],
   alt: ['C-Code mit Terminal, daneben das Aufgabenblatt', 'C code with a terminal, next to the exercise sheet'],
   fakten: [
    [['Fehler', 'Errors'], ['stehen auf Deutsch an der Zeile, in der sie passieren.', 'appear in German at the line that causes them.']],
    [['Vorgegebener Code', 'Starter code'], ['kommt mit dem Blatt aus Moodle. Bevor fremder Code läuft, fragt Kolleg nach.', 'arrives from Moodle with the sheet. Kolleg asks before running code it did not get from you.']],
    [['Abgabe', 'Handing in'], ['Die ZIP-Datei packt Kolleg.', 'Kolleg packs the ZIP file.']]] },
 { id: 'abgabe', zeit: '21:30', farbe: '#c08cff', kurz: ['Abgabe', 'Handing in'],
   titel: ['Abgeben und den Rechner zuklappen', 'Hand it in and close the laptop'],
   text: ['„In Moodle abgeben“ öffnet die richtige Seite in Moodle und zeigt dir die fertige Datei. Hochladen musst du sie selbst. Sobald Moodle die Abgabe kennt, ist das Blatt in Kolleg erledigt.', '“Hand in on Moodle” opens the right page and shows you the finished file. You upload it yourself. Once Moodle has it, Kolleg marks the sheet as done.'],
   fakten: [] },
];
const RECHTE = [
 [['Kolleg fragt vorher', 'Kolleg asks first'], ['Beim ersten Start siehst du gesammelt, was Kolleg lesen, ablegen oder melden möchte. Was du nicht erlaubst, passiert nicht.', 'On first launch you see everything Kolleg would like to read, store or notify you about. Whatever you don’t allow doesn’t happen.']],
 [['Alles lässt sich zurücknehmen', 'You can change your mind'], ['Unter „Berechtigungen“ steht, wofür jeder Zugriff da ist und wann er zuletzt genutzt wurde. Auf Wunsch löscht Kolleg die Daten gleich mit.', 'The permissions page shows what each one is for and when it was last used. If you like, Kolleg deletes the data along with it.']],
 [['In Moodle liest es nur', 'Moodle is read-only'], ['Kolleg gibt nichts ab und ändert dort nichts.', 'Kolleg never submits or changes anything there.']],
 [['Jeden Tag eine Sicherung', 'A backup every day'], ['Sie liegt auf dem Mac und auf Wunsch auch in iCloud Drive.', 'It is kept on the Mac and, if you want, in iCloud Drive too.']],
];
// 2 = geht, 1 = nur ansehen, 0 = im Bau, -1 = noch nicht
const GERAETE = [
 [['Heute und Abgaben', 'Today and assignments'], 2, 1, 1],
 [['Kalender', 'Calendar'], 2, 1, 0],
 [['Mit dem Stift schreiben', 'Writing with the Pencil'], 1, 2, -1],
 [['Hausaufgaben tippen', 'Typing homework'], 2, -1, -1],
 [['Programme ausführen', 'Running programs'], 2, -1, -1],
 [['Claude fragen', 'Asking Claude'], 2, -1, -1],
];
