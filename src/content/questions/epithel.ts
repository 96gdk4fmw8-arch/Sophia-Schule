import type { Question } from '../types';
import { src } from '../sources';

/** Themen: Vom Molekül zum Gewebe + Epithelgewebe (Skript 1) */
export const epithelQuestions: Question[] = [
  /* ---------- Vom Molekül zum Lebewesen ---------- */
  {
    id: 'geb-e1',
    topic: 'geb-ebenen',
    type: 'reihenfolge',
    difficulty: 2,
    important: true,
    prompt: 'Vom Molekül zum Lebewesen: Bringen Sie die Organisationsebenen in die richtige Reihenfolge.',
    items: ['Gewebe', 'Zelle', 'Organismus', 'Kolonie', 'Moleküle / Makromoleküle', 'Organ', 'Zellverband', 'Organsystem', 'Zellorganellen'],
    topLabel: 'kleinste Ebene',
    bottomLabel: 'größte Ebene',
    source: src(1, 'II. Histologie – Übersicht', 2, 3)
  },
  {
    id: 'geb-e2',
    topic: 'geb-ebenen',
    type: 'zuordnen',
    difficulty: 2,
    important: true,
    prompt: 'Ordnen Sie den unteren Organisationsebenen ihre Beschreibung zu.',
    left: ['Moleküle / Makromoleküle', 'Zellorganellen', 'Zelle', 'Zellverband', 'Kolonie'],
    right: [
      'Kleinste lebens- und vermehrungsfähige Einheit, durch eine Plasmamembran begrenzt',
      'Verband von Einzelindividuen der gleichen Art, die sich an einem bestimmten Ort vergesellschaften',
      'Bestehen aus Atomen und können in Makromolekülen organisiert sein',
      'Zellen gleicher Gestalt, die miteinander in Kontakt stehen',
      'Organisation von Makromolekülen zu einzelnen Reaktionsräumen'
    ],
    source: src(1, 'II. Histologie – Übersicht', 2)
  },
  {
    id: 'geb-e3',
    topic: 'geb-ebenen',
    type: 'zuordnen',
    difficulty: 2,
    important: true,
    prompt: 'Ordnen Sie den oberen Organisationsebenen ihre Beschreibung zu.',
    left: ['Gewebe', 'Organ', 'Organsystem', 'Organismus'],
    right: [
      'Mehrere Organe, die funktionell zusammenarbeiten',
      'Ein vielzelliges, geschlossenes Individuum aus Organen und Organsystemen',
      'Geordnete Ansammlung von gleichartig gebauten Zellen mit koordinierter Funktion',
      'Besteht aus mehreren Gewebetypen, bildet eine Einheit mit bestimmter Gestalt und Funktion'
    ],
    source: src(1, 'II. Histologie – Übersicht', 2)
  },
  {
    id: 'geb-e4',
    topic: 'geb-ebenen',
    type: 'mc',
    difficulty: 1,
    important: true,
    multi: false,
    prompt: 'Welche Ebene ist die kleinste lebens- und vermehrungsfähige Einheit?',
    options: ['Zelle', 'Zellorganell', 'Molekül', 'Gewebe'],
    source: src(1, 'II. Histologie – Übersicht', 2)
  },
  {
    id: 'geb-e5',
    topic: 'geb-ebenen',
    type: 'mc',
    difficulty: 3,
    important: true,
    multi: false,
    prompt: 'Worin unterscheiden sich ein Zellverband und ein Gewebe laut Skript?',
    options: [
      'Ein Zellverband sind Zellen gleicher Gestalt in Kontakt; ein Gewebe ist eine geordnete Ansammlung gleichartiger Zellen mit koordinierter Funktion.',
      'Ein Zellverband besteht aus mehreren Organen, ein Gewebe aus Molekülen.',
      'Es gibt keinen Unterschied, beide Begriffe sind gleichbedeutend.',
      'Ein Gewebe ist kleiner als ein Zellverband.'
    ],
    source: src(1, 'II. Histologie – Übersicht', 2)
  },

  /* ---------- Histologie & Grundgewebe ---------- */
  {
    id: 'geb-g1',
    topic: 'geb-grund',
    type: 'freitext',
    difficulty: 1,
    important: true,
    prompt: 'Definieren Sie die Begriffe Histologie und Gewebe.',
    source: src(1, 'Übung, Aufgabe 4', 11)
  },
  {
    id: 'geb-g2',
    topic: 'geb-grund',
    type: 'mc',
    difficulty: 1,
    important: true,
    multi: true,
    prompt: 'Welche gehören zu den vier Grundgewebearten des menschlichen Körpers? (Mehrere Antworten möglich)',
    options: ['Epithelgewebe', 'Drüsengewebe', 'Binde- und Stützgewebe', 'Muskelgewebe', 'Sinnesgewebe', 'Nervengewebe'],
    source: src(1, 'Übung, Aufgabe 5', 11)
  },
  {
    id: 'geb-g3',
    topic: 'geb-grund',
    type: 'zuordnen',
    difficulty: 1,
    important: true,
    prompt: 'Das Epithelgewebe in der Übersicht: Ordnen Sie zu.',
    left: ['Bau', 'Funktionen', 'Vorkommen (Beispiele)'],
    right: [
      'Haut, Auskleidung innerer Hohlräume (z. B. Magen-Darm-Trakt, Atemwege), Drüsen',
      'Dicht gelagerte Zellschichten, wenig Zwischenzellsubstanz, auf Basalmembran',
      'Schutz und Barriere, Stoffaufnahme (Resorption), Stoffabgabe (Sekretion), Reizaufnahme (Sinnesepithel)'
    ],
    source: src(1, 'Grafik „Histologie – Lehre von den Geweben“ (Spalte Epithelgewebe)', 2)
  },
  {
    id: 'geb-g4',
    topic: 'geb-grund',
    type: 'lueckentext',
    difficulty: 2,
    important: true,
    prompt: 'Nennen Sie die vier Grundgewebearten (Reihenfolge wie im Skript).',
    text: '1. {0}\n2. {1}\n3. {2}\n4. {3}',
    source: src(1, 'Übung, Aufgabe 5', 11)
  },
  {
    id: 'geb-g5',
    topic: 'geb-grund',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'Was untersucht die Histologie?',
    options: [
      'Den Aufbau und die Funktion biologischer Gewebe unter dem Mikroskop',
      'Die Geschichte der Medizin',
      'Die Vererbung von Merkmalen',
      'Den Aufbau der Atome'
    ],
    source: src(1, 'II. Histologie – Übersicht', 1)
  },

  /* ---------- Merkmale & Funktionen ---------- */
  {
    id: 'ep-m1',
    topic: 'ep-merkmale',
    type: 'zuordnen',
    difficulty: 1,
    prompt: 'Epithelgewebe übernimmt unterschiedliche Aufgaben. Ordnen Sie zu.',
    left: ['Schutz', 'Resorption', 'Sekretion', 'Transport', 'Stoffaustausch', 'Reizaufnahme'],
    right: [
      'Austausch von Gasen und anderen Stoffen',
      'Produktion und Abgabe von Stoffen',
      'Aufnahme und Weiterleitung von Sinnesreizen',
      'Abgrenzung gegenüber äußeren Einflüssen, Bildung einer Barriere',
      'Bewegung von Stoffen entlang der Oberfläche, z. B. durch Kinozilien',
      'Aufnahme von Stoffen'
    ],
    leftLabel: 'Aufgabe',
    rightLabel: 'Beschreibung',
    source: src(1, '1. Merkmale und Funktionen, Aufgabe 3', 3)
  },
  {
    id: 'ep-m2',
    topic: 'ep-merkmale',
    type: 'lueckentext',
    difficulty: 1,
    prompt: 'Ergänzen Sie den Lückentext zum Deckepithel.',
    text: 'Deckepithel bildet einen sehr engen Zellverband mit kaum {0}. Es besitzt keine eigenen {1} und wird durch {2} aus dem tiefer gelegenen Bindegewebe versorgt. Zwischen Epithel und Bindegewebe liegt die feine {3}.',
    bank: ['Interzellularsubstanz', 'Blut- und Lymphgefäße', 'Diffusion', 'Basalmembran'],
    source: src(1, 'Übung, Aufgabe 6', 11)
  },
  {
    id: 'ep-m3',
    topic: 'ep-merkmale',
    type: 'mc',
    difficulty: 2,
    multi: false,
    prompt: 'Wie wird das Deckepithel mit Nährstoffen versorgt?',
    options: [
      'Durch Diffusion aus dem tiefer gelegenen Bindegewebe',
      'Durch eigene Blutgefäße im Epithel',
      'Durch eigene Lymphgefäße im Epithel',
      'Gar nicht – Epithelzellen brauchen keine Nährstoffe'
    ],
    source: src(1, '2. Deckepithel', 4)
  },
  {
    id: 'ep-m4',
    topic: 'ep-merkmale',
    type: 'mc',
    difficulty: 2,
    multi: false,
    prompt: 'Was ist die Basalmembran?',
    options: [
      'Eine feine, nicht-zelluläre Schicht (ca. 1 µm) zwischen Epithel und Bindegewebe, die beide fest verbindet',
      'Die oberste Zellschicht des Epithels',
      'Ein Blutgefäß unter dem Epithel',
      'Die Membran des Zellkerns'
    ],
    source: src(1, '2. Deckepithel', 4)
  },
  {
    id: 'ep-m5',
    topic: 'ep-merkmale',
    type: 'mc',
    difficulty: 2,
    multi: true,
    prompt: 'Welche Aussagen über das Deckepithel sind richtig? (Mehrere Antworten möglich)',
    options: [
      'Es besteht aus flächenhaft angeordneten Zellverbänden, die Oberflächen bedecken und Hohlräume auskleiden.',
      'Es enthält sehr viel Interzellularsubstanz.',
      'Zwischen den Zellen liegt ein feiner Interzellularspalt mit verschiedenen Zellmembrankontakten.',
      'Es erfüllt sowohl Schutz- als auch Stoffwechselfunktion.',
      'Es ist von eigenen Blutgefäßen durchzogen.'
    ],
    source: src(1, '2. Deckepithel', 4)
  },
  {
    id: 'ep-m6',
    topic: 'ep-merkmale',
    type: 'mc',
    difficulty: 2,
    multi: true,
    prompt: 'Welche allgemeinen Merkmale nennt die Übersicht zur Klassifikation für Epithelgewebe? (Mehrere Antworten möglich)',
    options: ['dicht gepackt, wenig Matrix', 'liegt auf einer Basalmembran', 'avaskulär (ohne Blutgefäße)', 'hohe Regenerationsfähigkeit', 'viele Nervenfasern zwischen den Zellen'],
    source: src(1, '2.1 Klassifikation – Übersicht', 7)
  },

  /* ---------- Klassifikation ---------- */
  {
    id: 'ep-k1',
    topic: 'ep-klass',
    type: 'mc',
    difficulty: 1,
    multi: true,
    prompt: 'Nach welchen Kriterien wird Deckepithel klassifiziert? (Mehrere Antworten möglich)',
    options: ['Zahl der Zellschichten', 'Gestalt (Form) der Zellen', 'evtl. vorhandene Oberflächendifferenzierung', 'Farbe der Zellen', 'Anzahl der Blutgefäße'],
    source: src(1, '2. Deckepithel', 4)
  },
  {
    id: 'ep-k2',
    topic: 'ep-klass',
    type: 'zuordnen',
    difficulty: 2,
    important: true,
    prompt: 'Zahl der Zellschichten: Ordnen Sie zu.',
    left: ['einschichtig', 'mehrreihig', 'mehrschichtig'],
    right: [
      'Nur die unterste Zellschicht berührt die Basalmembran.',
      'Eine Zellschicht, alle Zellen berühren die Basalmembran.',
      'Alle Zellen berühren die Basalmembran, aber nicht alle die Oberfläche; Kerne auf unterschiedlicher Höhe.'
    ],
    source: src(1, '2.1 – Wie viele Zell-Schichten gibt es?', 5)
  },
  {
    id: 'ep-k3',
    topic: 'ep-klass',
    type: 'beschriften',
    difficulty: 2,
    important: true,
    prompt: 'Benennen Sie die drei dargestellten Epithelformen nach der Zahl der Schichten und die markierte Struktur darunter.',
    figure: 'epithel-schichten',
    markers: 4,
    labels: ['einschichtig', 'mehrreihig', 'mehrschichtig', 'Basalmembran', 'Interzellularspalt'],
    source: src(1, '2.1 – Wie viele Zell-Schichten gibt es?', 5)
  },
  {
    id: 'ep-k4',
    topic: 'ep-klass',
    type: 'zuordnen',
    difficulty: 2,
    prompt: 'Die Zellform folgt der Funktion: Ordnen Sie zu.',
    left: ['platt', 'isoprismatisch (kubisch)', 'hochprismatisch (zylindrisch)'],
    right: [
      'Stoffwechsel und Transport; Zellen so hoch wie breit',
      'Resorption und Sekretion; Zellen deutlich höher als breit',
      'Kurze Wege für den Austausch, glatte Gleitfläche'
    ],
    source: src(1, '2.1 – Wie sieht die oberste Zellschicht aus?', 5)
  },
  {
    id: 'ep-k5',
    topic: 'ep-klass',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'Welche Zellschicht ist für den zweiten Teil des Namens (die Form) entscheidend?',
    options: ['Die oberflächliche (oberste) Zellschicht', 'Die unterste Zellschicht', 'Die mittlere Zellschicht', 'Die Basalmembran'],
    source: src(1, '2.1 – Wie sieht die oberste Zellschicht aus?', 5)
  },
  {
    id: 'ep-k6',
    topic: 'ep-klass',
    type: 'mc',
    difficulty: 2,
    multi: false,
    prompt: 'Warum sieht mehrreihiges Epithel aus, als hätte es mehrere Schichten?',
    options: [
      'Weil die Zellkerne auf unterschiedlicher Höhe liegen – tatsächlich berühren alle Zellen die Basalmembran.',
      'Weil wirklich mehrere Zellschichten übereinander liegen.',
      'Weil es verhornt ist.',
      'Weil es Kinozilien besitzt.'
    ],
    source: src(1, '2.1 – Merke', 5)
  },
  {
    id: 'ep-k7',
    topic: 'ep-klass',
    type: 'zuordnen',
    difficulty: 3,
    important: true,
    prompt: 'Benennen Sie die Epithelien nach ihren Beschreibungen.',
    left: [
      'eine Zellschicht aus flachen Zellen',
      'eine Zellschicht aus würfelförmigen Zellen',
      'mehrere Schichten, oberste Zellen flach, nicht verhornt',
      'mehrere Schichten, oberste Zellen flach, mit Hornschicht',
      'alle Zellen berühren die Basalmembran, Kerne auf unterschiedlicher Höhe, Flimmerhärchen',
      'eine Zellschicht aus hohen, säulenförmigen Zellen mit Mikrovilli'
    ],
    right: [
      'mehrschichtiges verhorntes Plattenepithel',
      'einschichtiges hochprismatisches Epithel',
      'einschichtiges Plattenepithel',
      'mehrreihiges hochprismatisches Flimmerepithel',
      'mehrschichtiges unverhorntes Plattenepithel',
      'einschichtiges isoprismatisches (kubisches) Epithel'
    ],
    leftLabel: 'Beschreibung',
    rightLabel: 'Name',
    source: src(1, 'Übung, Aufgabe 8', 12)
  },
  {
    id: 'ep-k8',
    topic: 'ep-klass',
    type: 'zuordnen',
    difficulty: 3,
    prompt: 'Ordnen Sie jedem Epitheltyp ein typisches Vorkommen zu.',
    left: [
      'einschichtiges Plattenepithel',
      'einschichtiges kubisches Epithel',
      'einschichtiges hochprismatisches Epithel',
      'mehrschichtiges verhorntes Plattenepithel',
      'mehrschichtiges hochprismatisches Epithel',
      'mehrreihiges Flimmerepithel'
    ],
    right: [
      'Epidermis der Haut',
      'Atemwege (Trachea, Bronchien), Nasenschleimhaut',
      'Alveolen der Lunge, Endothel der Blut- und Lymphgefäße',
      'Bindehaut des Auges, männliche Urethra',
      'Nierentubuli, kleine Ausführungsgänge',
      'Dünn- und Dickdarmschleimhaut, Gallenblase'
    ],
    source: src(1, '2.1 Klassifikation – Tabelle „Die Epitheltypen“', 7)
  },
  {
    id: 'ep-k9',
    topic: 'ep-klass',
    type: 'lueckentext',
    difficulty: 2,
    important: true,
    prompt: 'Der Namensbaukasten: Bilden Sie aus den drei Antworten den Namen des Epithels.',
    text: 'Wie viele Schichten? → mehrschichtig\nWelche Form hat die oberste Zellschicht? → platt\nGibt es eine Besonderheit? → unverhornt\nName: {0}\nBeispiel am Auge: {1}',
    bank: ['mehrschichtiges unverhorntes Plattenepithel', 'Hornhautepithel', 'mehrreihiges Flimmerepithel', 'Hornhautendothel', 'einschichtiges Plattenepithel'],
    source: src(1, 'Der Namensbaukasten', 7)
  },
  {
    id: 'ep-k10',
    topic: 'ep-klass',
    type: 'mc',
    difficulty: 2,
    multi: false,
    prompt: 'Welche Epithelform findet man laut Skript am Hornhautendothel?',
    options: ['Einschichtiges Plattenepithel', 'Mehrschichtiges verhorntes Plattenepithel', 'Mehrreihiges Flimmerepithel', 'Einschichtiges hochprismatisches Epithel'],
    source: src(1, '2.1 – Schichten und Formen', 5)
  },
  {
    id: 'ep-k11',
    topic: 'ep-klass',
    type: 'mc',
    difficulty: 2,
    multi: false,
    prompt: 'Welche Sonderform kommt am Auge in der Bindehaut vor – mit vielen Becherzellen, besonders im Fornix conjunctivae?',
    options: ['Mehrschichtig hochprismatisches Epithel', 'Übergangsepithel (Urothel)', 'Mehrschichtiges verhorntes Plattenepithel', 'Einschichtiges kubisches Epithel'],
    source: src(1, 'Sonderformen', 7)
  },
  {
    id: 'ep-k12',
    topic: 'ep-klass',
    type: 'mc',
    difficulty: 2,
    multi: true,
    prompt: 'Welche Aussagen zum Übergangsepithel (Urothel) sind richtig? (Mehrere Antworten möglich)',
    options: [
      'Es kleidet die ableitenden Harnwege aus – vom Nierenbecken bis zur Harnblase.',
      'Seine Oberfläche schilfert ständig ab.',
      'Die untersten Zellen teilen sich laufend.',
      'Es kommt in der Bindehaut des Auges vor.',
      'Es ist ein einschichtiges Plattenepithel.'
    ],
    source: src(1, 'Sonderformen', 7)
  },
  {
    id: 'ep-k13',
    topic: 'ep-klass',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'Welches Epithel zeigt die Abbildung im Skript als Beispiel für isoprismatische (kubische) Zellen am Auge?',
    options: ['Netzhaut-Pigmentepithel', 'Hornhautendothel', 'Hornhautepithel', 'Bindehaut'],
    source: src(1, '2.1 – Wie sieht die oberste Zellschicht aus?', 5)
  },

  /* ---------- Oberflächendifferenzierungen ---------- */
  {
    id: 'ep-o1',
    topic: 'ep-oberfl',
    type: 'zuordnen',
    difficulty: 1,
    important: true,
    prompt: 'Ordnen Sie jeder Oberflächendifferenzierung ihre Funktion zu.',
    left: ['Mikrovilli', 'Mikroplicae', 'Kinozilien', 'Crustae'],
    right: [
      'Unterstützung der Benetzung und Stabilisierung des Flüssigkeitsfilms',
      'Schutz vor Bestandteilen des Urins',
      'Vergrößerung der Zelloberfläche, dadurch bessere Resorption',
      'gerichteter Transport von Schleim, Flüssigkeit oder Partikeln'
    ],
    source: src(1, 'Übung, Aufgabe 7', 12)
  },
  {
    id: 'ep-o2',
    topic: 'ep-oberfl',
    type: 'zuordnen',
    difficulty: 2,
    prompt: 'Ordnen Sie jeder Oberflächendifferenzierung ein Beispiel zu.',
    left: ['Mikrovilli', 'Mikroplicae', 'Kinozilien', 'Crustae'],
    right: [
      'Harnblase',
      'Flimmerepithel der Atemwege, Eileiter',
      'Dünndarmepithel, Nierentubuli',
      'Oberflächliche Zellen des Hornhaut- und Bindehautepithels'
    ],
    source: src(1, '2.1 – Gibt es eine Besonderheit?', 6)
  },
  {
    id: 'ep-o3',
    topic: 'ep-oberfl',
    type: 'mc',
    difficulty: 2,
    multi: false,
    prompt: 'Welche Oberflächendifferenzierung ist beweglich?',
    options: ['Kinozilien (Flimmerhaare)', 'Mikrovilli', 'Mikroplicae', 'Crustae'],
    source: src(1, '2.1 – Gibt es eine Besonderheit?', 6)
  },
  {
    id: 'ep-o4',
    topic: 'ep-oberfl',
    type: 'zuordnen',
    difficulty: 3,
    prompt: 'Woraus besteht das innere Gerüst? Ordnen Sie zu.',
    left: ['Mikrovilli', 'Kinozilien', 'Crustae'],
    right: ['Gerüst aus Mikrotubuli', 'uroplakinreiche Membranplaques', 'Gerüst aus Aktinfilamenten'],
    source: src(1, '2.1 – Gibt es eine Besonderheit?', 6)
  },
  {
    id: 'ep-o5',
    topic: 'ep-oberfl',
    type: 'mc',
    difficulty: 2,
    important: true,
    multi: false,
    prompt: 'Wie sehen Mikroplicae aus?',
    options: [
      'Kleine, leisten- bzw. faltenförmige Erhebungen der Zelloberfläche',
      'Kleine, fingerförmige, unbewegliche Ausstülpungen',
      'Bewegliche, haarähnliche Zellfortsätze',
      'Besonders widerstandsfähige Verdichtungen'
    ],
    source: src(1, '2.1 – Gibt es eine Besonderheit?', 6)
  },

  /* ---------- Drüsenepithel ---------- */
  {
    id: 'ep-d1',
    topic: 'ep-druesen',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'Wohin geben exokrine und endokrine Drüsen ihr Sekret ab?',
    options: [
      'Exokrin: über Ausführungsgänge an eine Oberfläche – endokrin: ins Blut',
      'Exokrin: ins Blut – endokrin: über Ausführungsgänge an eine Oberfläche',
      'Beide geben ihr Sekret ins Blut ab',
      'Beide geben ihr Sekret über Ausführungsgänge ab'
    ],
    source: src(1, '3. Drüsenepithel', 8)
  },
  {
    id: 'ep-d2',
    topic: 'ep-druesen',
    type: 'zuordnen',
    difficulty: 2,
    prompt: 'Vier Fragen ordnen jede Drüse ein. Ordnen Sie jeder Frage die möglichen Antworten zu.',
    left: ['Wohin geht das Sekret?', 'Welche Form hat das Endstück?', 'Wie wird das Sekret gebildet und abgegeben?', 'Welche Art von Sekret entsteht?'],
    right: ['merokrin, apokrin, holokrin', 'serös, mukös, seromukös', 'exokrin, endokrin', 'tubulös, azinös, alveolär'],
    source: src(1, '3. Drüsenepithel', 8)
  },
  {
    id: 'ep-d3',
    topic: 'ep-druesen',
    type: 'zuordnen',
    difficulty: 1,
    prompt: 'Form des Endstücks: Ordnen Sie zu.',
    left: ['tubulös', 'azinös', 'alveolär'],
    right: ['beerenförmig', 'bläschenförmig', 'schlauchförmig'],
    source: src(1, '3. Drüsenepithel – Form', 9)
  },
  {
    id: 'ep-d4',
    topic: 'ep-druesen',
    type: 'zuordnen',
    difficulty: 2,
    important: true,
    prompt: 'Sekretbildung: Was passiert mit der Zelle? Ordnen Sie zu.',
    left: ['merokrin', 'apokrin', 'holokrin'],
    right: [
      'Die ganze Zelle geht zugrunde und wird mit dem Sekret ausgestoßen.',
      'Exozytose: Die Zelle bleibt nach der Abgabe unverändert.',
      'Ein Teil der Zelloberfläche schnürt sich ab.'
    ],
    source: src(1, '3. Drüsenepithel – Sekretbildung', 9)
  },
  {
    id: 'ep-d5',
    topic: 'ep-druesen',
    type: 'zuordnen',
    difficulty: 2,
    important: true,
    prompt: 'Ordnen Sie jeder Art der Sekretbildung das Beispiel aus dem Skript zu.',
    left: ['merokrin', 'apokrin', 'holokrin'],
    right: ['Meibom-Drüsen', 'Tränendrüse', 'Duftdrüsen der Achsel'],
    source: src(1, '3. Drüsenepithel – Sekretbildung', 9)
  },
  {
    id: 'ep-d6',
    topic: 'ep-druesen',
    type: 'zuordnen',
    difficulty: 1,
    prompt: 'Arten des Sekrets: Ordnen Sie zu.',
    left: ['serös', 'mukös', 'seromukös'],
    right: ['je nach Bedarf seröse oder muköse Produktion (z. B. Nasenschleimhaut)', 'meist wässrige Sekrete', 'vor allem schleimige Sekrete'],
    source: src(1, '3. Drüsenepithel – Arten des Sekrets', 9)
  },
  {
    id: 'ep-d7',
    topic: 'ep-druesen',
    type: 'mc',
    difficulty: 2,
    multi: true,
    prompt: 'Welche Aussagen über endokrine Drüsen sind richtig? (Mehrere Antworten möglich)',
    options: [
      'Sie haben keine Ausführungsgänge.',
      'Sie sind stark von Blutgefäßen durchzogen.',
      'Ihre Hormone heißen auch Inkrete.',
      'Sie geben ihr Sekret über einen Gang an die Haut ab.',
      'Die Tränendrüse ist eine typische endokrine Drüse.'
    ],
    source: src(1, '3. Drüsenepithel – Merke', 8)
  },
  {
    id: 'ep-d8',
    topic: 'ep-druesen',
    type: 'mc',
    difficulty: 2,
    multi: true,
    prompt: 'Welche sind laut Skript große endokrine Drüsen? (Mehrere Antworten möglich)',
    options: ['Hypophyse', 'Schilddrüse', 'Meibom-Drüsen', 'Nebennierenrinde und -mark', 'Inselorgan der Bauchspeicheldrüse', 'Schweißdrüsen'],
    source: src(1, '3. Drüsenepithel – Merke', 8)
  },
  {
    id: 'ep-d9',
    topic: 'ep-druesen',
    type: 'beschriften',
    difficulty: 2,
    prompt: 'Exokrine und endokrine Drüse im Vergleich: Beschriften Sie die markierten Strukturen.',
    figure: 'druese',
    markers: 5,
    labels: ['Deckepithel', 'Becherzelle', 'Ausführungsgang', 'Endstück', 'Blutkapillare', 'Basalmembran'],
    source: src(1, '3. Drüsenepithel – Exokrin oder Endokrin', 8, 10)
  },
  {
    id: 'ep-d10',
    topic: 'ep-druesen',
    type: 'mc',
    difficulty: 3,
    multi: false,
    prompt: 'Warum nimmt der apokrine Sekretionstyp eine Zwischenstellung ein?',
    options: [
      'Bei ihm geht nur ein Teil des Zytoplasmas verloren – weniger als bei holokrin, mehr als bei merokrin.',
      'Weil er gleichzeitig exokrin und endokrin ist.',
      'Weil die Zelle dabei vollständig zugrunde geht.',
      'Weil er nur seromuköses Sekret bildet.'
    ],
    source: src(1, '3. Drüsenepithel – Merke', 9)
  },
  {
    id: 'ep-d11',
    topic: 'ep-druesen',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'Woraus hat sich das Drüsenepithel entwickelt?',
    options: ['Aus dem Oberflächenepithel', 'Aus dem Nervengewebe', 'Aus dem Muskelgewebe', 'Aus der Basalmembran'],
    source: src(1, '3. Drüsenepithel', 8)
  },

  /* ---------- Sinnesepithel ---------- */
  {
    id: 'ep-s1',
    topic: 'ep-sinnes',
    type: 'reihenfolge',
    difficulty: 1,
    prompt: 'Prinzip des Sinnesepithels: Bringen Sie den Weg des Signals in die richtige Reihenfolge.',
    items: ['Nervenzelle', 'Reiz', 'Sinneszelle im Sinnesepithel'],
    source: src(1, '4. Sinnesepithel', 10)
  },
  {
    id: 'ep-s2',
    topic: 'ep-sinnes',
    type: 'zuordnen',
    difficulty: 1,
    prompt: 'Ordnen Sie jeder Sinneszelle den Reiz zu, den sie aufnimmt.',
    left: ['Stäbchen und Zapfen', 'Geschmackszellen', 'Riechzellen', 'Hörzellen', 'Tastzellen'],
    right: ['Schall', 'Duftstoffe', 'Licht', 'Berührung', 'Geschmack'],
    source: src(1, '4. Sinnesepithel', 10)
  },
  {
    id: 'ep-s3',
    topic: 'ep-sinnes',
    type: 'beschriften',
    difficulty: 2,
    important: true,
    prompt: 'Sinnesepithel am Auge (Netzhaut, vereinfacht): Beschriften Sie die markierten Schichten.',
    figure: 'netzhaut',
    markers: 5,
    labels: ['Glaskörper', 'Nervenzellen', 'Sinnesepithel (Stäbchen und Zapfen)', 'Pigmentepithel', 'Aderhaut', 'Hornhautepithel'],
    source: src(1, '4. Sinnesepithel – Abbildung C', 10)
  },
  {
    id: 'ep-s4',
    topic: 'ep-sinnes',
    type: 'zuordnen',
    difficulty: 1,
    important: true,
    prompt: 'Ordnen Sie richtig zu.',
    left: ['Deckepithel', 'Drüsenepithel', 'Sinnesepithel'],
    right: ['Stäbchen', 'Pigmentepithel der Netzhaut + Hornhautepithel', 'Meibom-Drüsen + Becherzelle'],
    source: src(1, 'Übung, Aufgabe 9', 12)
  },
  {
    id: 'ep-s5',
    topic: 'ep-sinnes',
    type: 'reihenfolge',
    difficulty: 3,
    prompt: 'Licht fällt ins Auge: In welcher Reihenfolge durchläuft es laut Abbildung die Schichten bis zur Aderhaut?',
    items: ['Pigmentepithel', 'Glaskörper', 'Sinnesepithel (Stäbchen und Zapfen)', 'Aderhaut', 'Nervenzellen'],
    topLabel: 'Licht kommt an',
    bottomLabel: 'hinten im Auge',
    source: src(1, '4. Sinnesepithel – Abbildung C', 10)
  }
];
