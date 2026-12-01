import type { SolutionMap } from '../types';

/** Lösungen zu Thema DNA & RNA – getrennt von den Aufgaben gespeichert. */
export const dnaSolutions: SolutionMap = {
  'dna-g1': {
    correct: [0],
    explanation: 'DNS steht für Desoxyribonukleinsäure (englisch DNA). Sie ist der wichtigste Träger der Erbinformation eines Lebewesens.',
    context: 'Der Name steckt schon im Zucker: Desoxyribose. Die RNS (Ribonukleinsäure) enthält dagegen Ribose.'
  },
  'dna-g2': {
    pairs: [2, 4, 0, 5, 1, 3],
    explanation:
      'Gen = Erbanlage, ein Abschnitt auf der DNA. Genom = Gesamtheit der Erbanlagen (Gene) in einem Zellkern. Allel = Variation eines Gens auf homologen Chromosomen. Chromosomensatz = Gesamtheit der Chromosomen in einem Zellkern. Karyogramm = Darstellung des Chromosomensatzes. Chromatide = Spalthälfte des Chromosoms.',
    context: 'Achtung Verwechslungsgefahr: Gen (ein Abschnitt) ↔ Genom (alle Gene) – Chromosomensatz (alle Chromosomen) ↔ Karyogramm (dessen Darstellung).'
  },
  'dna-g3': {
    pairs: [2, 0, 4, 3, 1],
    explanation:
      'Diploid (2n): jedes Chromosom doppelt – je eines von Mutter und Vater. Haploid (n): jedes Chromosom nur einmal, z. B. in Eizelle und Samenzelle (Keimzellen). Polyploid: 3× = triploid, 4× = tetraploid. Autosomen: alle Chromosomenpaare außer den Geschlechtschromosomen (44 → 22 homologe Paare). Gonosomen: Geschlechtschromosomen XX / XY.'
  },
  'dna-g4': {
    correct: [1],
    explanation:
      'Homologe Chromosomen sind gleichartig (Form, Struktur, Abfolge der Genarten), aber nicht identisch, weil Gene verschiedene Ausführungen haben können – diese heißen Allele.',
    context: 'Beim diploiden Satz stammt von jedem homologen Paar ein Chromosom von der Mutter und eins vom Vater – deshalb können die Allele verschieden sein.'
  },
  'dna-g5': {
    pairs: [0, 1],
    explanation:
      '1 = Chromatide (Spalthälfte des Chromosoms; die beiden Chromatiden sind identisch), 2 = Centromer (verbindet die Chromatiden). Nukleosom und Histon gehören zur Verpackung der DNA, ein Gen ist ein Abschnitt auf der DNA.',
    context: 'Ein verdoppeltes Chromosom besteht aus zwei identischen Chromatiden. In der Anaphase der Mitose werden genau diese Schwesterchromatiden getrennt.'
  },
  'dna-g6': {
    correct: [1],
    explanation:
      'Arttypische Zahlenkonstanz bedeutet: Jede Spezies hat eine für sie charakteristische Chromosomenanzahl (im Skript z. B. Hund, Biene, Roggen mit jeweils eigener Zahl).'
  },
  'dna-g7': {
    pairs: [2, 0, 1],
    explanation: 'Mitose machen alle Eukaryoten. Meiose ist die Keimzellbildung. Bakterien vermehren sich durch „Spaltung“.',
    context: 'Die Mitose lernst du ausführlich in Skript 4 (Prophase, Metaphase, Anaphase, Telophase).'
  },
  'dna-g8': {
    gaps: [['Zellkern', 'Kern', 'Nukleus'], ['Proteinen', 'Proteine', 'Protein'], ['Gen']],
    explanation:
      'Die DNA liegt bei Eukaryoten hauptsächlich im Zellkern und ist dort mit Proteinen zu Chromatin und Chromosomen verpackt. Ein DNS-Abschnitt mit der Information für ein Merkmal oder Protein ist ein Gen; die Gesamtheit aller Gene ist das Genom.'
  },
  'dna-g9': {
    correct: [0],
    explanation:
      'James Watson und Francis Crick veröffentlichten am 25. April 1953 im Magazin Nature ihr Modell der DNA-Struktur. Sie wussten: Die DNA besteht aus vier Basen, dazu Phosphat und Zucker.'
  },

  'dna-b1': {
    pairs: [0, 1, 2],
    explanation:
      'Jedes Nukleotid besteht aus drei Bestandteilen: 1 Phosphatgruppe, 2 Zucker (bei der DNS Desoxyribose) und 3 einer organischen Base (A, T, G oder C).',
    context: 'Ohne Phosphatgruppe hieße der Baustein Nukleosid (nur Zucker + Base).'
  },
  'dna-b2': {
    correct: [1],
    explanation: 'Der Zucker der DNS heißt Desoxyribose. Ribose ist der Zucker der RNS; Uracil ist eine Base, Phosphat kein Zucker.'
  },
  'dna-b3': {
    gaps: [['Doppelring'], ['Purine', 'Purinbasen'], ['Pyrimidine', 'Pyrimidinbasen']],
    explanation:
      'Adenin und Guanin haben einen größeren Doppelring → Purine. Cytosin und Thymin haben nur einen einfachen Ring → Pyrimidine.',
    context: 'Eselsbrücke: In Cytosin und Thymin steckt ein „y“ – genau wie in Pyrimidin.'
  },
  'dna-b4': {
    correct: [1, 3],
    explanation:
      'Pyrimidinbasen sind Cytosin und Thymin (einfacher Ring). Adenin und Guanin sind Purinbasen (Doppelring). Eselsbrücke: Cytosin und Thymin enthalten ein „y“ – wie Pyrimidin.'
  },
  'dna-b5': {
    correct: [0],
    explanation: 'Nukleosid = Zucker + Base. Nukleotid = Zucker + Base + Phosphatgruppe. Das Nukleotid enthält also zusätzlich die Phosphatgruppe.'
  },
  'dna-b6': {
    correct: [0, 2, 4],
    explanation:
      'Richtig: (1) Die DNS ist ein Polynukleotid aus zwei antiparallelen Strängen. (3) Die Phosphatgruppen verknüpfen den Zucker eines Nukleotids mit dem Zucker des nächsten (3′- und 5′-C-Atom). (5) DNS und RNS unterscheiden sich im Zucker (Desoxyribose/Ribose) und in einer Pyrimidinbase (Thymin/Uracil).\nFalsch: (2) Adenin und Guanin sind Purine, Cytosin und Thymin Pyrimidine – hier vertauscht. (4) Nukleoside bestehen aus Zucker und Base – ohne Phosphat.',
    context: 'Diese Aufgabe stammt direkt aus den Übungen des Skripts – typisch für die Schulaufgabe.'
  },

  'dna-s1': {
    order: [2, 4, 0, 1, 3],
    explanation:
      'Primärstruktur: Polynukleotidstrang → Sekundärstruktur: DNA-Doppelstrang → Tertiärstruktur: DNA-Doppelhelix → Quartärstruktur: Chromatinfaser → während der Zellteilung stark verdichtet zum Chromosom.'
  },
  'dna-s2': {
    pairs: [2, 3, 0, 1],
    explanation:
      'Primär: Reihenfolge der Nukleotide in einem Strang. Sekundär: Doppelstrang durch komplementäre Basenpaarung. Tertiär: räumliche Form der Doppelhelix (rechtsgängig). Quartär: DNA um Histone gewickelt → Nukleosomen → Chromatinfaser.'
  },
  'dna-s3': {
    correct: [1],
    explanation: 'Ein Nukleosom entsteht, wenn die DNA-Doppelhelix um Histon-Proteine gewickelt ist (im Skript: aus 8 Histon-Molekülen). Viele Nukleosomen bilden die Chromatinfaser.',
    context: 'Antwort A beschreibt ein Nukleotid – nicht verwechseln: Nukleo-TID (Baustein) vs. Nukleo-SOM (Verpackung).'
  },
  'dna-s4': {
    gaps: [['Zucker', 'Phosphat'], ['Phosphat', 'Zucker'], ['Basenpaaren', 'Basenpaare', 'Basen']],
    explanation:
      'Die Holme der Leiter bilden das Zucker-Phosphat-Rückgrat. Die Basen ragen seitlich heraus und bilden als Basenpaare die Sprossen.'
  },
  'dna-s5': {
    correct: [0],
    explanation: 'Antiparallel heißt: Die beiden Stränge verlaufen in entgegengesetzter Richtung – einer von 5′ nach 3′, der andere von 3′ nach 5′.',
    context: 'Deshalb schreibt man den Gegenstrang „3′-…-5′“ unter einen „5′-…-3′“-Strang.'
  },
  'dna-s6': {
    gaps: [['Phosphatgruppe', 'Phosphat'], ['Hydroxygruppe (–OH)', 'Hydroxygruppe', 'OH-Gruppe', 'OH'], ['3′-Ende', "3'-Ende", '3 Ende', '3']],
    explanation:
      'Am 5′-Ende liegt eine freie Phosphatgruppe, am 3′-Ende eine freie Hydroxygruppe (–OH) am dritten C-Atom des Zuckers. Neue Bausteine können nur am 3′-Ende angefügt werden.',
    context: 'Die Bezeichnungen 5′ und 3′ kommen von der Nummerierung der Kohlenstoffatome im Zucker.'
  },
  'dna-s7': {
    pairs: [0, 1, 2, 3],
    explanation:
      '1 = Phosphatgruppe und 2 = Zucker (Desoxyribose) bilden zusammen das Zucker-Phosphat-Rückgrat. 3 = Base, die seitlich herausragt. 4 = Wasserstoffbrückenbindung zwischen den komplementären Basen.'
  },
  'dna-s8': {
    correct: [0],
    explanation: 'A–T bilden 2 Wasserstoffbrücken, G–C bilden 3. Eselsbrücke: Guanin und Cytosin haben je 3 Silben, Thymin hat 2 Silben.'
  },
  'dna-s9': {
    model:
      'Das G-C-Basenpaar ist stabiler als die Paarung aus A-T, da sich zwischen Guanin und Cytosin drei Wasserstoffbrücken ausbilden. Im Vergleich dazu hat die A-T-Bindung nur zwei Wasserstoffbrücken und ist damit instabiler.',
    keyPoints: ['G–C: 3 Wasserstoffbrücken', 'A–T: nur 2 Wasserstoffbrücken', 'mehr Bindungen → stabiler'],
    explanation: 'Entscheidend ist die Zahl der Wasserstoffbrückenbindungen zwischen den Basen.'
  },
  'dna-s10': {
    model:
      'Adenin und Guanin sind große Purinbasen, die sich mit den kleinen Pyrimidinbasen Thymin und Cytosin verbinden müssen, damit die DNA gleichförmig bleibt. Adenin verbindet sich dabei mit Thymin, da sich zwischen diesen Basen nur zwei H-Brücken bilden können; Guanin verbindet sich mit Cytosin, weil sich zwischen ihnen drei H-Brücken bilden können.',
    keyPoints: ['Purin (groß) paart immer mit Pyrimidin (klein)', 'DNA bleibt dadurch gleichförmig breit', 'A–T: 2 H-Brücken passen', 'G–C: 3 H-Brücken passen'],
    explanation: 'Komplementär heißt: Die Basen passen nach Größe (Purin + Pyrimidin) und nach der Zahl der möglichen Wasserstoffbrücken genau zusammen.'
  },
  'dna-s11': {
    correct: [1],
    explanation:
      'Laut Skript hängt die Stabilität der gesamten DNA nicht nur von der Zahl der Wasserstoffbrücken ab, sondern auch von weiteren Wechselwirkungen zwischen den benachbarten Basen.'
  },

  'dna-r1': {
    gaps: [['CTAATGTGCA']],
    explanation:
      'Jede Base wird durch ihren Partner ersetzt: A↔T, G↔C. Aus 5′-GATTACACGT-3′ wird gegenüber 3′-CTAATGTGCA-5′.',
    context: 'Gleiches Prinzip wie Übung 4 im Skript.'
  },
  'dna-r2': {
    gaps: [['ACGTGTAATC']],
    explanation:
      'Erst komplementär ergänzen (3′-CTAATGTGCA-5′), dann die Reihenfolge umdrehen, damit der Strang von 5′ nach 3′ gelesen wird: 5′-ACGTGTAATC-3′.',
    context: 'Wichtig: Beim Schreiben in 5′→3′-Richtung muss die Reihenfolge umgekehrt werden.'
  },
  'dna-r3': {
    correct: [3],
    explanation:
      'Komplementär zu 5′-ATTCCG-3′ ist 3′-TAAGGC-5′. In 5′→3′-Richtung geschrieben (umgedreht): 5′-CGGAAT-3′. Die Antwort 5′-TAAGGC-3′ ist die typische Falle – die Richtung stimmt dort nicht.'
  },
  'dna-r4': {
    gaps: [['31'], ['19'], ['19']],
    explanation:
      'Chargaff-Regel: G = C → Cytosin = 31 %. G + C = 62 %, bleiben 100 % − 62 % = 38 % für A + T. Da A = T: je 19 %.'
  },
  'dna-r5': {
    correct: [1],
    explanation:
      'Weil A = T und G = C gilt, ist auch A + G = T + C (Purine = Pyrimidine). A = C, G = T oder A + T = C + G gelten im Allgemeinen nicht.'
  },
  'dna-r6': {
    model:
      'Thymin = 18 % → Adenin = 18 %, weil A und T komplementär sind (Chargaff-Regel). A + T = 36 % → G + C = 100 % − 36 % = 64 %. Da G und C gleich häufig sind: Guanin = 32 %, Cytosin = 32 %.',
    keyPoints: ['A = T = 18 % (komplementär)', 'G + C = 64 %', 'G = C = 32 %', 'Begründung mit Chargaff-Regel / Basenpaarung'],
    explanation: 'Immer zuerst den Partner der gegebenen Base bestimmen, dann den Rest auf 100 % verteilen und halbieren.'
  },

  'dna-n1': {
    pairs: [2, 4, 5, 0, 3, 1],
    explanation:
      'DNS: Zucker Desoxyribose, Doppelstrang, Base Thymin. RNS: Zucker Ribose, meist Einzelstrang, Base Uracil statt Thymin. Gemeinsam sind Adenin, Guanin und Cytosin.'
  },
  'dna-n2': {
    pairs: [2, 0, 1],
    explanation:
      'mRNA (Boten-RNA) bringt eine Abschrift eines Gens aus dem Zellkern zu den Ribosomen und dient dort als Vorlage. tRNA transportiert passende Aminosäuren zu den Ribosomen. rRNA ist Bestandteil der Ribosomen.',
    context: 'Alle drei RNA-Typen braucht man bei der Proteinbiosynthese (Skript 3).'
  },
  'dna-n3': {
    correct: [1],
    explanation: 'Die RNS verwendet Uracil (U) statt Thymin. Deshalb paart sich Adenin in der RNS mit Uracil.'
  },
  'dna-n4': {
    correct: [0, 1, 2],
    explanation: 'Adenin, Guanin und Cytosin kommen in beiden vor. Thymin gibt es nur in der DNS, Uracil nur in der RNS.'
  },
  'dna-n5': {
    correct: [0],
    explanation:
      'Die DNS ist vor allem für die langfristige Speicherung der Erbinformation zuständig. Die RNS übernimmt verschiedene Aufgaben bei der Umsetzung dieser Information in Proteine.'
  },
  'dna-n6': {
    model:
      'Die DNS speichert die Erbinformation in der Abfolge ihrer Basen im Zellkern. Die RNS nimmt diese Information auf (mRNA als Abschrift eines Gens), bringt sie zu den Ribosomen und hilft beim Aufbau der Proteine (tRNA bringt Aminosäuren, rRNA ist Teil der Ribosomen). Damit verbindet sie die gespeicherte Erbinformation mit der Bildung von Proteinen.',
    keyPoints: ['DNS speichert die Information', 'mRNA = Abschrift, bringt Information zu den Ribosomen', 'tRNA / rRNA helfen beim Proteinaufbau', 'RNS setzt die Information um'],
    explanation: 'Die RNS ist der „Vermittler“: Sie überträgt die Information der DNS dorthin, wo Proteine gebaut werden.'
  }
};
