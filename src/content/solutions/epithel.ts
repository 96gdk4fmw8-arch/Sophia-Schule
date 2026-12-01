import type { SolutionMap } from '../types';

/** Lösungen zu „Vom Molekül zum Gewebe“ und „Epithelgewebe“ – getrennt von den Aufgaben gespeichert. */
export const epithelSolutions: SolutionMap = {
  'geb-e1': {
    order: [4, 8, 1, 6, 3, 0, 5, 7, 2],
    explanation: '1 Moleküle/Makromoleküle → 2 Zellorganellen → 3 Zelle → 4 Zellverband → 5 Kolonie → 6 Gewebe → 7 Organ → 8 Organsystem → 9 Organismus.',
    context: 'Laut deiner Notiz im Skript musst du diese Reihenfolge und die Zuordnung der Beschreibungen sicher können.'
  },
  'geb-e2': {
    pairs: [2, 4, 0, 3, 1],
    explanation:
      'Moleküle bestehen aus Atomen und können Makromoleküle bilden. Zellorganellen = Organisation von Makromolekülen zu Reaktionsräumen. Zelle = kleinste lebens- und vermehrungsfähige Einheit mit Plasmamembran. Zellverband = Zellen gleicher Gestalt in Kontakt. Kolonie = Verband von Einzelindividuen der gleichen Art an einem Ort.'
  },
  'geb-e3': {
    pairs: [2, 3, 0, 1],
    explanation:
      'Gewebe = geordnete Ansammlung gleichartig gebauter Zellen mit koordinierter Funktion. Organ = mehrere Gewebetypen, die eine Einheit mit bestimmter Gestalt und Funktion bilden. Organsystem = mehrere Organe, die funktionell zusammenarbeiten. Organismus = vielzelliges, geschlossenes Individuum aus Organen und Organsystemen.'
  },
  'geb-e4': {
    correct: [0],
    explanation: 'Die Zelle ist die kleinste lebens- und vermehrungsfähige Einheit. Sie ist eine Kombination aus Zellorganellen, durch eine Plasmamembran begrenzt, und an ihr lassen sich die Grundfunktionen des Lebens nachweisen.'
  },
  'geb-e5': {
    correct: [0],
    explanation: 'Zellverband: Zellen gleicher Gestalt, die miteinander in Kontakt stehen. Gewebe: geordnete Ansammlung gleichartig gebauter Zellen mit koordinierter Funktion. Beim Gewebe kommt also die gemeinsame Funktion hinzu.'
  },
  'geb-g1': {
    model:
      'Die Histologie ist die Wissenschaft von den biologischen Geweben und untersucht deren Aufbau und Funktion unter dem Mikroskop.\nGewebe ist ein Verband spezialisierter Zellen mit gleicher oder ähnlicher Funktion, die gemeinsam eine bestimmte Aufgabe in einem Organismus erfüllen.',
    keyPoints: ['Histologie = Wissenschaft/Lehre von den Geweben', 'Aufbau und Funktion unter dem Mikroskop', 'Gewebe = Verband spezialisierter Zellen', 'gleiche/ähnliche Funktion, gemeinsame Aufgabe'],
    explanation: 'Beide Definitionen stehen wörtlich auf der ersten Seite des Skripts.'
  },
  'geb-g2': {
    correct: [0, 2, 3, 5],
    explanation: 'Die vier Grundgewebe sind Epithelgewebe, Binde- und Stützgewebe, Muskelgewebe und Nervengewebe. Drüsen- und Sinnesepithel sind Formen des Epithelgewebes, keine eigenen Grundgewebe.'
  },
  'geb-g3': {
    pairs: [1, 2, 0],
    explanation:
      'Bau: dicht gelagerte Zellschichten, wenig Zwischenzellsubstanz, auf Basalmembran. Funktionen: Schutz und Barriere, Resorption, Sekretion, Reizaufnahme (Sinnesepithel). Vorkommen: Haut, Auskleidung innerer Hohlräume (Magen-Darm-Trakt, Atemwege), Drüsen.'
  },
  'geb-g4': {
    gaps: [
      ['Epithelgewebe', 'Epithel'],
      ['Binde- und Stützgewebe', 'Binde und Stützgewebe', 'Binde- u. Stützgewebe', 'Bindegewebe', 'Binde- und Stützgewebe'],
      ['Muskelgewebe', 'Muskel'],
      ['Nervengewebe', 'Nerven']
    ],
    explanation: 'Epithelgewebe, Binde- und Stützgewebe, Muskelgewebe, Nervengewebe.'
  },
  'geb-g5': {
    correct: [0],
    explanation: 'Die Histologie ist die Wissenschaft von den biologischen Geweben und untersucht deren Aufbau und Funktion unter dem Mikroskop.'
  },

  'ep-m1': {
    pairs: [3, 5, 1, 4, 0, 2],
    explanation:
      'Schutz: Abgrenzung/Barriere. Resorption: Aufnahme von Stoffen. Sekretion: Produktion und Abgabe von Stoffen. Transport: Bewegung von Stoffen entlang der Oberfläche (z. B. Kinozilien). Stoffaustausch: Austausch von Gasen und anderen Stoffen. Reizaufnahme: Aufnahme und Weiterleitung von Sinnesreizen.'
  },
  'ep-m2': {
    gaps: [['Interzellularsubstanz'], ['Blut- und Lymphgefäße', 'Blut und Lymphgefäße', 'Blutgefäße und Lymphgefäße'], ['Diffusion'], ['Basalmembran']],
    explanation: 'Deckepithel: sehr enger Zellverband, kaum Interzellularsubstanz, keine eigenen Blut- und Lymphgefäße, Versorgung durch Diffusion aus dem Bindegewebe, darunter die Basalmembran.'
  },
  'ep-m3': {
    correct: [0],
    explanation: 'Deckepithel hat keine eigenen Blut- und Lymphgefäße. Es wird durch Diffusion aus dem tiefer gelegenen Bindegewebe versorgt.',
    context: 'Deshalb heißt Epithel in der Übersicht „avaskulär“ (ohne Blutgefäße).'
  },
  'ep-m4': {
    correct: [0],
    explanation: 'Die Basalmembran ist eine feine, nicht-zelluläre Schicht (ca. 1 µm) zwischen Epithel- und Bindegewebe. Sie verbindet beide Gewebe fest miteinander.',
    context: 'An der Basalmembran entscheidet sich auch der Name: einschichtig, mehrreihig oder mehrschichtig.'
  },
  'ep-m5': {
    correct: [0, 2, 3],
    explanation: 'Richtig: flächenhafte Zellverbände, feiner Interzellularspalt mit Zellmembrankontakten, Schutz- und Stoffwechselfunktion. Falsch: Es gibt kaum (nicht viel) Interzellularsubstanz und keine eigenen Blutgefäße.'
  },
  'ep-m6': {
    correct: [0, 1, 2, 3],
    explanation: 'Allgemeine Merkmale: dicht gepackt mit wenig Matrix, auf Basalmembran, avaskulär (ohne Blutgefäße), hohe Regenerationsfähigkeit.'
  },

  'ep-k1': {
    correct: [0, 1, 2],
    explanation: 'Deckepithel wird nach der Zahl der Zellschichten, der Gestalt der Zellen und einer evtl. vorhandenen Oberflächendifferenzierung klassifiziert – die „drei Fragen“ des Namensbaukastens.'
  },
  'ep-k2': {
    pairs: [1, 2, 0],
    explanation:
      'Einschichtig: eine Zellschicht, alle Zellen berühren die BM. Mehrreihig: alle Zellen berühren die BM, aber nicht alle die Oberfläche; Kerne auf unterschiedlicher Höhe. Mehrschichtig: nur die unterste Schicht berührt die BM.'
  },
  'ep-k3': {
    pairs: [0, 1, 2, 3],
    explanation: '1 = einschichtig (eine Zellschicht), 2 = mehrreihig (unterschiedlich hohe Zellen, Kerne auf verschiedenen Höhen, alle auf der BM), 3 = mehrschichtig (mehrere Lagen), 4 = Basalmembran.'
  },
  'ep-k4': {
    pairs: [2, 0, 1],
    explanation:
      'Platt: kurze Wege für den Austausch, glatte Gleitfläche (Beispiel Hornhautendothel). Isoprismatisch: Stoffwechsel und Transport, Zellen so hoch wie breit (Netzhaut-Pigmentepithel). Hochprismatisch: Resorption und Sekretion, Zellen deutlich höher als breit (Darmschleimhaut).',
    context: '„Die Form folgt der Funktion.“'
  },
  'ep-k5': {
    correct: [0],
    explanation: 'Merke: Namengebend ist immer die Form der oberflächlichen Zellschicht.'
  },
  'ep-k6': {
    correct: [0],
    explanation: 'Mehrreihiges Epithel sieht nur nach mehreren Schichten aus, weil die Zellkerne auf unterschiedlicher Höhe liegen. Tatsächlich berühren alle Zellen die Basalmembran (deshalb auch „scheinmehrschichtig“).'
  },
  'ep-k7': {
    pairs: [2, 5, 4, 0, 3, 1],
    explanation:
      'Flach, 1 Schicht → einschichtiges Plattenepithel. Würfelförmig, 1 Schicht → einschichtiges isoprismatisches (kubisches) Epithel. Mehrere Schichten, flach, unverhornt → mehrschichtiges unverhorntes Plattenepithel. Mit Hornschicht → mehrschichtiges verhorntes Plattenepithel. Alle auf BM, Kerne verschieden hoch, Flimmerhärchen → mehrreihiges hochprismatisches Flimmerepithel. Hoch, säulenförmig, Mikrovilli → einschichtiges hochprismatisches Epithel.',
    context: 'Diese Aufgabe stammt direkt aus den Übungen des Skripts.'
  },
  'ep-k8': {
    pairs: [2, 4, 5, 0, 3, 1],
    explanation:
      'Einschichtiges Plattenepithel: Alveolen, Endothel der Gefäße. Einschichtig kubisch: Nierentubuli, kleine Ausführungsgänge. Einschichtig hochprismatisch: Dünn- und Dickdarmschleimhaut, Gallenblase. Mehrschichtig verhornt: Epidermis der Haut. Mehrschichtig hochprismatisch: Bindehaut (Conjunctiva), männliche Urethra. Mehrreihig (Flimmerepithel): Atemwege, Nasenschleimhaut.'
  },
  'ep-k9': {
    gaps: [['mehrschichtiges unverhorntes Plattenepithel'], ['Hornhautepithel']],
    explanation: 'Mehrschichtig + platt + unverhornt = mehrschichtiges unverhorntes Plattenepithel. Beispiel im Skript: das Hornhautepithel.',
    context: 'Mit den drei Fragen kannst du jedes Deckepithel selbst benennen, ohne Namen auswendig zu lernen.'
  },
  'ep-k10': {
    correct: [0],
    explanation: 'Das Hornhautendothel ist im Skript das Beispiel für ein einschichtiges Epithel aus platten Zellen (kurze Wege für den Austausch, glatte Gleitfläche).'
  },
  'ep-k11': {
    correct: [0],
    explanation: 'Das mehrschichtig hochprismatische Epithel kommt selten vor. Am Auge findet man es in der Bindehaut – mit vielen Becherzellen, besonders im Fornix conjunctivae.'
  },
  'ep-k12': {
    correct: [0, 1, 2],
    explanation: 'Das Urothel kleidet die ableitenden Harnwege vom Nierenbecken bis zur Harnblase aus. Die Oberfläche schilfert ständig ab, deshalb teilen sich die untersten Zellen laufend; die Zellen verändern ihr Aussehen, während sie nach oben wandern.',
    context: 'Laufende Zellteilung = Mitose (Skript 4).'
  },
  'ep-k13': {
    correct: [0],
    explanation: 'Isoprismatisch (kubisch): Zellen so hoch wie breit, zuständig für Stoffwechsel und Transport. Beispiel im Skript: Netzhaut-Pigmentepithel.'
  },

  'ep-o1': {
    pairs: [2, 0, 3, 1],
    explanation:
      'Mikrovilli: Oberflächenvergrößerung → bessere Resorption. Mikroplicae: Benetzung und Stabilisierung des Flüssigkeitsfilms. Kinozilien: gerichteter Transport von Schleim, Flüssigkeit oder Partikeln. Crustae: Schutz vor Bestandteilen des Urins.'
  },
  'ep-o2': {
    pairs: [2, 3, 1, 0],
    explanation: 'Mikrovilli: Dünndarmepithel, Nierentubuli. Mikroplicae: Hornhaut- und Bindehautepithel. Kinozilien: Atemwege, Eileiter. Crustae: Harnblase.',
    context: 'Für die Augenoptik besonders wichtig: Die Mikroplicae der Hornhaut halten den Tränenfilm stabil.'
  },
  'ep-o3': {
    correct: [0],
    explanation: 'Kinozilien (Flimmerhaare) sind bewegliche, haarähnliche Zellfortsätze. Mikrovilli sind dagegen unbeweglich.'
  },
  'ep-o4': {
    pairs: [2, 0, 1],
    explanation: 'Mikrovilli: Gerüst aus Aktinfilamenten. Kinozilien: Gerüst aus Mikrotubuli. Crustae: enthalten uroplakinreiche Membranplaques.',
    context: 'Aktin und Tubulin sind Proteine – Beispiele für Bau-/Gerüststoffe (Skript 3).'
  },
  'ep-o5': {
    correct: [0],
    explanation: 'Mikroplicae sind kleine, leisten- bzw. faltenförmige Erhebungen der Zelloberfläche. Fingerförmig = Mikrovilli, haarähnlich beweglich = Kinozilien, widerstandsfähige Verdichtungen = Crustae.'
  },

  'ep-d1': {
    correct: [0],
    explanation: 'Exokrine Drüsen geben ihr Sekret über Ausführungsgänge an eine Oberfläche ab, endokrine Drüsen ins Blut (Hormone).'
  },
  'ep-d2': {
    pairs: [2, 3, 0, 1],
    explanation: '1. Wohin? exokrin/endokrin. 2. Form des Endstücks? tubulös, azinös, alveolär (oder gemischt). 3. Bildung/Abgabe? merokrin, apokrin, holokrin. 4. Art des Sekrets? serös, mukös, seromukös.'
  },
  'ep-d3': {
    pairs: [2, 0, 1],
    explanation: 'Merke: tubulös = schlauchförmig, azinös = beerenförmig, alveolär = bläschenförmig. Gemischte Endstücke heißen tubulo-azinös oder tubulo-alveolär.'
  },
  'ep-d4': {
    pairs: [1, 2, 0],
    explanation: 'Merokrin: Exozytose, die Zelle bleibt unverändert. Apokrin: Ein Teil der Zelloberfläche schnürt sich ab. Holokrin: Die ganze Zelle geht zugrunde und wird mit dem Sekret ausgestoßen.'
  },
  'ep-d5': {
    pairs: [1, 2, 0],
    explanation: 'Merokrin: Tränendrüse. Apokrin: Duftdrüsen der Achsel (auch Milchdrüsen). Holokrin: Meibom-Drüsen.',
    context: 'Tränendrüse und Meibom-Drüsen sind die beiden Drüsenbeispiele am Auge – sehr prüfungsnah für Augenoptiker!'
  },
  'ep-d6': {
    pairs: [1, 2, 0],
    explanation: 'Serös: meist wässrige Sekrete. Mukös: vor allem schleimige Sekrete. Seromukös: je nach Bedarf serös oder mukös (z. B. Nasenschleimhaut).'
  },
  'ep-d7': {
    correct: [0, 1, 2],
    explanation: 'Endokrine Drüsen haben keine Ausführungsgänge, sind stark von Blutgefäßen durchzogen, ihre Hormone heißen auch Inkrete. Die Tränendrüse gibt ihr Sekret über Gänge an die Oberfläche ab – sie ist exokrin.'
  },
  'ep-d8': {
    correct: [0, 1, 3, 4],
    explanation: 'Große endokrine Drüsen: Hypophyse, Schilddrüse, Nebennierenrinde, Nebennierenmark und das Inselorgan der Bauchspeicheldrüse. Meibom- und Schweißdrüsen sind exokrin.'
  },
  'ep-d9': {
    pairs: [0, 1, 2, 3, 4],
    explanation:
      '1 = Deckepithel an der Oberfläche, 2 = Becherzelle (einzelne Drüsenzelle im Epithel), 3 = Ausführungsgang der exokrinen Drüse, 4 = Endstück, 5 = Blutkapillare, in die die endokrine Drüse ihre Hormone abgibt.'
  },
  'ep-d10': {
    correct: [0],
    explanation: 'Der apokrine Typ steht zwischen merokrin (Zelle bleibt unverändert) und holokrin (ganze Zelle geht zugrunde): Es geht ein Teil des Zytoplasmas verloren. Auch Milchdrüsen gehören dazu.'
  },
  'ep-d11': {
    correct: [0],
    explanation: 'Das Drüsenepithel hat sich aus dem Oberflächenepithel entwickelt. Drüsen sind Ansammlungen spezialisierter Epithelzellen, die Sekrete bilden – z. B. Tränen-, Speichel-, Schweiß- und Talgdrüsen.'
  },

  'ep-s1': {
    order: [1, 2, 0],
    explanation: 'Ein Reiz trifft auf eine Sinneszelle im Sinnesepithel, diese gibt das Signal an eine Nervenzelle weiter.'
  },
  'ep-s2': {
    pairs: [2, 4, 1, 0, 3],
    explanation: 'Stäbchen und Zapfen → Licht, Geschmackszellen → Geschmack, Riechzellen → Duftstoffe, Hörzellen → Schall, Tastzellen → Berührung.'
  },
  'ep-s3': {
    pairs: [0, 1, 2, 3, 4],
    explanation: 'Von innen nach außen: 1 Glaskörper, 2 Nervenzellen, 3 Sinnesepithel mit Stäbchen und Zapfen, 4 Pigmentepithel (ein Deckepithel), 5 Aderhaut.',
    context: 'Das Licht muss erst durch die Nervenzellschicht, bevor es die Stäbchen und Zapfen erreicht.'
  },
  'ep-s4': {
    pairs: [1, 2, 0],
    explanation: 'Deckepithel: Pigmentepithel der Netzhaut und Hornhautepithel. Drüsenepithel: Meibom-Drüsen und Becherzelle. Sinnesepithel: Stäbchen.',
    context: 'Aufgabe 9 aus dem Skript – alle drei Epithelarten kommen am Auge vor.'
  },
  'ep-s5': {
    order: [1, 4, 2, 0, 3],
    explanation: 'Glaskörper → Nervenzellen → Sinnesepithel (Stäbchen und Zapfen) → Pigmentepithel → Aderhaut.'
  }
};
