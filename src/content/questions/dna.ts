import type { Question } from '../types';
import { src } from '../sources';

/** Thema: Erbinformation – DNA & RNA (Skript 2) */
export const dnaQuestions: Question[] = [
  /* ---------- Grundbegriffe & Glossar ---------- */
  {
    id: 'dna-g1',
    topic: 'dna-grund',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'Wofür steht die Abkürzung DNS?',
    options: ['Desoxyribonukleinsäure', 'Ribonukleinsäure', 'Desoxyribose-Nukleosid-Strang', 'Doppel-Nukleotid-Säure'],
    source: src(2, 'Kap. 2 Molekularer Aufbau der DNA und RNA', 5)
  },
  {
    id: 'dna-g2',
    topic: 'dna-grund',
    type: 'zuordnen',
    difficulty: 2,
    prompt: 'Ordnen Sie den Fachbegriffen die passende Erklärung zu.',
    left: ['Gen', 'Genom', 'Allel', 'Chromosomensatz', 'Karyogramm', 'Chromatide'],
    right: [
      'Variation eines Gens auf homologen Chromosomen',
      'Darstellung des Chromosomensatzes',
      'Erbanlage – ein Abschnitt auf der DNA',
      'Spalthälfte des Chromosoms',
      'Gesamtheit der Erbanlagen (Gene) in einem Zellkern',
      'Gesamtheit der Chromosomen in einem Zellkern'
    ],
    leftLabel: 'Begriff',
    rightLabel: 'Erklärung',
    source: src(2, 'Glossar', 2)
  },
  {
    id: 'dna-g3',
    topic: 'dna-grund',
    type: 'zuordnen',
    difficulty: 2,
    prompt: 'Ordnen Sie die Begriffe zum Chromosomensatz richtig zu.',
    left: ['Diploider Chromosomensatz', 'Haploider Chromosomensatz', 'Polyploider Chromosomensatz', 'Autosomen', 'Gonosomen'],
    right: [
      'Jedes Chromosom ist nur einmal vorhanden (n), z. B. in Ei- und Samenzelle',
      'Geschlechtschromosomen XX / XY',
      'Jedes Chromosom ist doppelt vorhanden (2n) – eines von der Mutter, eines vom Vater',
      'Alle Chromosomenpaare außer den Geschlechtschromosomen (44 → 22 Paare)',
      'Jedes Chromosom ist 3× (triploid) oder 4× (tetraploid) vorhanden'
    ],
    source: src(2, 'Glossar', 2)
  },
  {
    id: 'dna-g4',
    topic: 'dna-grund',
    type: 'mc',
    difficulty: 2,
    multi: false,
    prompt: 'Welche Aussage über homologe Chromosomen ist richtig?',
    options: [
      'Sie sind völlig identisch, weil sie dieselben Gene tragen.',
      'Sie sind gleichartig in Form, Struktur und Abfolge der Genarten, aber nicht identisch, weil Gene verschiedene Ausführungen (Allele) haben können.',
      'Es sind die beiden Geschlechtschromosomen X und Y.',
      'Es sind die beiden Spalthälften eines Chromosoms.'
    ],
    source: src(2, 'Glossar', 2)
  },
  {
    id: 'dna-g5',
    topic: 'dna-grund',
    type: 'beschriften',
    difficulty: 1,
    prompt: 'Die Abbildung zeigt ein verdoppeltes Chromosom. Beschriften Sie die markierten Strukturen.',
    figure: 'chromosom',
    markers: 2,
    labels: ['Chromatide', 'Centromer', 'Nukleosom', 'Histon', 'Gen'],
    source: src(2, 'Glossar · Kap. 1 Verpackung der DNA', 2, 9)
  },
  {
    id: 'dna-g6',
    topic: 'dna-grund',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'Was versteht man unter „arttypischer Zahlenkonstanz“?',
    options: [
      'Alle Lebewesen besitzen gleich viele Chromosomen.',
      'Jede Spezies hat eine für sie charakteristische Chromosomenanzahl.',
      'Die Zahl der Gene ist in allen Zellen eines Körpers verschieden.',
      'Die Anzahl der Basen A und T ist immer gleich.'
    ],
    source: src(2, 'Glossar', 2)
  },
  {
    id: 'dna-g7',
    topic: 'dna-grund',
    type: 'zuordnen',
    difficulty: 1,
    prompt: 'Ordnen Sie die Arten der Zellteilung richtig zu.',
    left: ['Mitose', 'Meiose', '„Spaltung“'],
    right: ['Keimzellbildung', 'Teilung bei Bakterien', 'machen alle Eukaryoten'],
    source: src(2, 'Glossar: Zellteilungen', 2)
  },
  {
    id: 'dna-g8',
    topic: 'dna-grund',
    type: 'lueckentext',
    difficulty: 1,
    prompt: 'Ergänzen Sie den Lückentext.',
    text: 'Die DNA befindet sich bei eukaryotischen Zellen hauptsächlich im {0} und ist dort gemeinsam mit {1} zu Chromatin und Chromosomen verpackt. Ein Abschnitt der DNS, der die Information für ein bestimmtes Merkmal oder Protein enthält, heißt {2}.',
    bank: ['Zellkern', 'Proteinen', 'Gen', 'Zellplasma', 'Zuckern', 'Genom'],
    source: src(2, 'Kap. 2 Molekularer Aufbau der DNA und RNA', 5)
  },
  {
    id: 'dna-g9',
    topic: 'dna-grund',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'Wer veröffentlichte 1953 das Modell für die Struktur der DNA?',
    options: ['Watson und Crick', 'Chargaff und Darwin', 'Nirenberg und Watson', 'Crick und Darwin'],
    source: src(2, 'Zeitungsartikel „Zwei Chaoten knacken die DNA“', 1)
  },

  /* ---------- Nukleotide & Basen ---------- */
  {
    id: 'dna-b1',
    topic: 'dna-bau',
    type: 'beschriften',
    difficulty: 1,
    prompt: 'Ein Nukleotid der DNA: Beschriften Sie die drei Bestandteile.',
    figure: 'nukleotid',
    markers: 3,
    labels: ['Phosphatgruppe', 'Zucker (Desoxyribose)', 'organische Base', 'Aminosäure', 'Histon'],
    source: src(2, 'Kap. 2.1 Aufbau eines Nukleotids', 5)
  },
  {
    id: 'dna-b2',
    topic: 'dna-bau',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'Wie heißt der Zucker der DNS?',
    options: ['Ribose', 'Desoxyribose', 'Uracil', 'Phosphat'],
    source: src(2, 'Kap. 2.1 Aufbau eines Nukleotids', 5)
  },
  {
    id: 'dna-b3',
    topic: 'dna-bau',
    type: 'lueckentext',
    difficulty: 2,
    prompt: 'Ergänzen Sie den Text zu den Basengruppen.',
    text: 'Adenin und Guanin besitzen einen größeren {0} und heißen deshalb {1}. Cytosin und Thymin besitzen nur einen einfachen Ring und werden als {2} bezeichnet.',
    bank: ['Doppelring', 'Purine', 'Pyrimidine', 'Nukleoside', 'Histone'],
    source: src(2, 'Kap. 2.1 Aufbau eines Nukleotids', 5)
  },
  {
    id: 'dna-b4',
    topic: 'dna-bau',
    type: 'mc',
    difficulty: 1,
    multi: true,
    prompt: 'Welche Basen der DNA gehören zu den Pyrimidinbasen? (Mehrere Antworten möglich)',
    options: ['Adenin', 'Thymin', 'Guanin', 'Cytosin'],
    source: src(2, 'Eselsbrücken', 4)
  },
  {
    id: 'dna-b5',
    topic: 'dna-bau',
    type: 'mc',
    difficulty: 2,
    multi: false,
    prompt: 'Was unterscheidet ein Nukleotid von einem Nukleosid?',
    options: [
      'Das Nukleotid enthält zusätzlich zu Zucker und Base eine Phosphatgruppe.',
      'Das Nukleosid enthält zusätzlich eine Phosphatgruppe.',
      'Das Nukleotid enthält keine Base.',
      'Nukleosid und Nukleotid sind zwei Namen für dasselbe.'
    ],
    source: src(2, 'Kap. 2.1 Aufbau eines Nukleotids', 5)
  },
  {
    id: 'dna-b6',
    topic: 'dna-bau',
    type: 'mc',
    difficulty: 3,
    multi: true,
    prompt: 'Kreuzen Sie die richtigen Aussagen an. Die DNS …',
    options: [
      'ist ein Polynukleotid und besteht aus zwei antiparallelen Strängen.',
      'enthält die Pyrimidinbasen Adenin und Guanin sowie die Purinbasen Cytosin und Thymin.',
      'enthält Phosphatgruppen, die jeweils das dritte C-Atom des Zuckers mit dem fünften C-Atom des nächsten Zuckers verknüpfen.',
      'enthält Nukleoside, die aus Phosphorsäure und einer der vier Basen bestehen.',
      'unterscheidet sich von der RNA durch den Zucker und durch eine Pyrimidinbase.'
    ],
    source: src(2, 'Übung, Aufgabe 6', 11)
  },

  /* ---------- Doppelstrang, Helix & Strukturebenen ---------- */
  {
    id: 'dna-s1',
    topic: 'dna-strang',
    type: 'reihenfolge',
    difficulty: 2,
    important: false,
    prompt: 'Bringen Sie die Strukturebenen der DNA in die richtige Reihenfolge – vom einfachsten zum am stärksten verpackten Zustand.',
    items: ['DNA-Doppelhelix', 'Chromatinfaser', 'Polynukleotidstrang', 'Chromosom (stark verdichtet)', 'DNA-Doppelstrang'],
    topLabel: 'einfachste Ebene',
    bottomLabel: 'am stärksten verpackt',
    source: src(2, 'Kap. 1 Die 4 Strukturebenen der DNA', 3)
  },
  {
    id: 'dna-s2',
    topic: 'dna-strang',
    type: 'zuordnen',
    difficulty: 2,
    prompt: 'Ordnen Sie jeder Strukturebene der DNA ihre Beschreibung zu.',
    left: ['Primärstruktur', 'Sekundärstruktur', 'Tertiärstruktur', 'Quartärstruktur'],
    right: [
      'Räumliche Form: der Doppelstrang windet sich zur Doppelhelix',
      'DNA ist um Histone gewickelt → Nukleosomen → Chromatinfaser',
      'Reihenfolge der Nukleotide in einem einzelnen Strang (Polynukleotidstrang)',
      'DNA-Doppelstrang durch komplementäre Basenpaarung'
    ],
    source: src(2, 'Kap. 1 Die 4 Strukturebenen der DNA', 3)
  },
  {
    id: 'dna-s3',
    topic: 'dna-strang',
    type: 'mc',
    difficulty: 2,
    multi: false,
    prompt: 'Was ist ein Nukleosom?',
    options: [
      'Ein Baustein der DNA aus Zucker, Phosphat und Base',
      'DNA, die um Histon-Proteine gewickelt ist',
      'Die Spalthälfte eines Chromosoms',
      'Der Ort der Proteinbiosynthese'
    ],
    source: src(2, 'Kap. 1 Quartärstruktur: Chromatinfaser', 3)
  },
  {
    id: 'dna-s4',
    topic: 'dna-strang',
    type: 'lueckentext',
    difficulty: 1,
    prompt: 'Die DNA als Leiter: Ergänzen Sie.',
    text: 'Die beiden seitlichen Holme der „Leiter“ bestehen aus {0} und {1}. Die Sprossen werden von den {2} gebildet.',
    bank: ['Zucker', 'Phosphat', 'Basenpaaren', 'Histonen', 'Aminosäuren'],
    source: src(2, 'Kap. 2.2 Zucker-Phosphat-Rückgrat', 6)
  },
  {
    id: 'dna-s5',
    topic: 'dna-strang',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'Was bedeutet es, dass die beiden DNS-Stränge „antiparallel“ verlaufen?',
    options: [
      'Sie verlaufen in entgegengesetzter Richtung.',
      'Sie verlaufen genau gerade nebeneinander, ohne sich zu winden.',
      'Sie enthalten unterschiedliche Zucker.',
      'Sie sind nicht miteinander verbunden.'
    ],
    source: src(2, 'Kap. 2.2 Zucker-Phosphat-Rückgrat', 6)
  },
  {
    id: 'dna-s6',
    topic: 'dna-strang',
    type: 'lueckentext',
    difficulty: 2,
    prompt: 'Ergänzen Sie den Text zu den Strangenden.',
    text: 'Am 5′-Ende eines DNA-Strangs liegt typischerweise eine freie {0}, am 3′-Ende eine freie {1} am dritten Kohlenstoffatom des Zuckers. Bei der Verdopplung können neue DNS-Bausteine nur am {2} angefügt werden.',
    bank: ['Phosphatgruppe', 'Hydroxygruppe (–OH)', '3′-Ende', '5′-Ende', 'Base'],
    source: src(2, 'Kap. 2.2 Zucker-Phosphat-Rückgrat', 6)
  },
  {
    id: 'dna-s7',
    topic: 'dna-strang',
    type: 'beschriften',
    difficulty: 2,
    prompt: 'Ausschnitt aus einem DNA-Doppelstrang: Beschriften Sie die markierten Strukturen.',
    figure: 'dna-leiter',
    markers: 4,
    labels: ['Phosphatgruppe', 'Zucker (Desoxyribose)', 'Base', 'Wasserstoffbrückenbindung', 'Histon', 'Aminosäure'],
    source: src(2, 'Kap. 2.2 / 2.3', 6)
  },
  {
    id: 'dna-s8',
    topic: 'dna-strang',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'Wie viele Wasserstoffbrücken bilden die Basenpaare A–T und G–C?',
    options: ['A–T: 2, G–C: 3', 'A–T: 3, G–C: 2', 'beide jeweils 2', 'beide jeweils 3'],
    source: src(2, 'Kap. 2.3', 6)
  },
  {
    id: 'dna-s9',
    topic: 'dna-strang',
    type: 'freitext',
    difficulty: 2,
    prompt: 'Erklären Sie, warum das G-C-Basenpaar stabiler ist als die Paarung aus A-T.',
    source: src(2, 'Übung, Aufgabe 3', 10)
  },
  {
    id: 'dna-s10',
    topic: 'dna-strang',
    type: 'freitext',
    difficulty: 3,
    prompt: 'Begründen Sie, weshalb A-T und G-C komplementäre Basen sind.',
    source: src(2, 'Übung, Aufgabe 2', 10)
  },
  {
    id: 'dna-s11',
    topic: 'dna-strang',
    type: 'mc',
    difficulty: 3,
    multi: false,
    prompt: 'Wovon hängt die Stabilität der gesamten DNA laut Skript ab?',
    options: [
      'Ausschließlich von der Zahl der Wasserstoffbrücken',
      'Nicht nur von der Zahl der Wasserstoffbrücken, sondern auch von weiteren Wechselwirkungen zwischen benachbarten Basen',
      'Nur von der Menge an Desoxyribose',
      'Nur davon, wie viele Histone vorhanden sind'
    ],
    source: src(2, 'Kap. 2.3', 6)
  },

  /* ---------- Komplementäre Stränge & Chargaff ---------- */
  {
    id: 'dna-r1',
    topic: 'dna-regeln',
    type: 'lueckentext',
    difficulty: 2,
    mono: true,
    prompt: 'Ergänzen Sie den komplementären DNA-Strang in Gegenrichtung (also von 3′ nach 5′ gelesen, Base für Base gegenüber).',
    text: 'Vorgegeben: 5′-GATTACACGT-3′\nKomplementär: 3′-{0}-5′',
    source: src(2, 'Kap. 2.3 Komplementäre Basenpaarung', 7)
  },
  {
    id: 'dna-r2',
    topic: 'dna-regeln',
    type: 'lueckentext',
    difficulty: 3,
    mono: true,
    prompt: 'Schreiben Sie den komplementären Strang zu 5′-GATTACACGT-3′ ebenfalls in 5′→3′-Richtung.',
    text: '5′-{0}-3′',
    source: src(2, 'Kap. 2.3 Komplementäre Basenpaarung', 7)
  },
  {
    id: 'dna-r3',
    topic: 'dna-regeln',
    type: 'mc',
    difficulty: 2,
    multi: false,
    prompt: 'Ein DNA-Strang hat die Sequenz 5′-ATTCCG-3′. Der komplementäre Strang ist …',
    options: ['5′-TAAGGC-3′', '5′-ATTCCG-3′', '5′-ACCTTA-3′', '5′-CGGAAT-3′', '5′-GCCTTA-3′'],
    source: src(2, 'Übung, Aufgabe 8', 11)
  },
  {
    id: 'dna-r4',
    topic: 'dna-regeln',
    type: 'lueckentext',
    difficulty: 2,
    prompt: 'Ein doppelsträngiges DNA-Molekül enthält 31 % Guanin. Berechnen Sie die Anteile der anderen Basen (nur die Zahl in % eingeben).',
    text: 'Cytosin: {0} %   Adenin: {1} %   Thymin: {2} %',
    source: src(2, 'Chargaff-Regel', 7)
  },
  {
    id: 'dna-r5',
    topic: 'dna-regeln',
    type: 'mc',
    difficulty: 3,
    multi: false,
    prompt: 'Für die Anzahl der unterschiedlichen Basen in einem doppelsträngigen DNA-Abschnitt gilt:',
    options: ['A = C', 'A + G = C + T', 'G = T', 'A + T = C + G'],
    source: src(2, 'Übung, Aufgabe 7', 11)
  },
  {
    id: 'dna-r6',
    topic: 'dna-regeln',
    type: 'freitext',
    difficulty: 3,
    prompt: 'Für ein DNA-Molekül wird ein Thymin-Anteil von 18 % gemessen. Berechnen Sie die Anteile der drei anderen Basen und begründen Sie Ihr Ergebnis.',
    source: src(2, 'Übung, Aufgabe 5 / Chargaff-Regel', 7, 11)
  },

  /* ---------- RNA ---------- */
  {
    id: 'dna-n1',
    topic: 'dna-rna',
    type: 'zuordnen',
    difficulty: 2,
    prompt: 'Vergleichen Sie DNS und RNS: Ordnen Sie richtig zu.',
    left: ['Zucker der DNS', 'Zucker der RNS', 'Strangform der DNS', 'Strangform der RNS', 'Base nur in der DNS', 'Base nur in der RNS'],
    right: ['meist Einzelstrang', 'Uracil (U)', 'Desoxyribose', 'Thymin (T)', 'Ribose', 'Doppelstrang'],
    source: src(2, 'Kap. 2.4 RNA und ihre Aufgaben / Übung 1', 7, 10)
  },
  {
    id: 'dna-n2',
    topic: 'dna-rna',
    type: 'zuordnen',
    difficulty: 1,
    prompt: 'Ordnen Sie die drei RNA-Typen ihrer Aufgabe zu.',
    left: ['mRNA (Boten-RNA)', 'tRNA', 'rRNA'],
    right: [
      'transportiert passende Aminosäuren zu den Ribosomen',
      'Bestandteil der Ribosomen, beteiligt an deren Aufbau und Funktion',
      'überträgt eine Abschrift eines Gens aus dem Zellkern zu den Ribosomen'
    ],
    source: src(2, 'Kap. 2.4 RNA und ihre Aufgaben', 8)
  },
  {
    id: 'dna-n3',
    topic: 'dna-rna',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'Mit welcher Base paart sich Adenin in der RNS?',
    options: ['Thymin', 'Uracil', 'Guanin', 'Cytosin'],
    source: src(2, 'Kap. 2.4 RNA und ihre Aufgaben', 7)
  },
  {
    id: 'dna-n4',
    topic: 'dna-rna',
    type: 'mc',
    difficulty: 2,
    multi: true,
    prompt: 'Welche Basen kommen sowohl in der DNS als auch in der RNS vor? (Mehrere Antworten möglich)',
    options: ['Adenin', 'Guanin', 'Cytosin', 'Thymin', 'Uracil'],
    source: src(2, 'Kap. 2.4 RNA und ihre Aufgaben', 7)
  },
  {
    id: 'dna-n5',
    topic: 'dna-rna',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'Welche Aufgabenverteilung zwischen DNS und RNS ist richtig?',
    options: [
      'DNS: langfristige Speicherung der Erbinformation – RNS: Umsetzung dieser Information in Proteine',
      'DNS: Transport von Aminosäuren – RNS: Speicherung der Erbinformation',
      'DNS und RNS haben genau dieselbe Aufgabe',
      'DNS: Bau der Ribosomen – RNS: Verpackung im Zellkern'
    ],
    source: src(2, 'Kap. 2.4 RNA und ihre Aufgaben', 7)
  },
  {
    id: 'dna-n6',
    topic: 'dna-rna',
    type: 'freitext',
    difficulty: 2,
    prompt: 'Erklären Sie, warum die RNS als „Verbindungsglied“ zwischen der DNS und der Bildung von Proteinen bezeichnet wird.',
    source: src(2, 'Kap. 2.4 / Zusammenfassung', 8)
  }
];
