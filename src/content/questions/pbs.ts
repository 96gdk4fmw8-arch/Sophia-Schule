import type { Question } from '../types';
import { src } from '../sources';

/** Thema: Von der DNA zum Protein (Skript 3) */
export const pbsQuestions: Question[] = [
  /* ---------- Aufgaben der Proteine (SchA!) ---------- */
  {
    id: 'pbs-p1',
    topic: 'pbs-proteine',
    type: 'zuordnen',
    difficulty: 2,
    important: true,
    prompt: 'Ordnen Sie jeder Aufgabe von Proteinen ein passendes Beispiel zu.',
    left: ['Energiereserve', 'Steuerung, Regelung', 'Zell-Kommunikation', 'Transportvorgänge', 'Bewegung', 'Schutzfunktion', 'Bau-, Gerüststoffe'],
    right: [
      'Hämoglobin, Albumin',
      'Antikörper (Immunglobuline), Gerinnungsfaktoren',
      'Kollagen, Elastin, Keratin',
      'Muskelproteine, Eiweißdepots im Körper',
      'Aktin und Myosin',
      'Enzyme wie Pepsin',
      'Neurotransmitter-Rezeptoren, Zytokine'
    ],
    leftLabel: 'Aufgabe',
    rightLabel: 'Beispiel',
    source: src(3, 'Kap. 1 Aufgaben von Proteinen im menschlichen Körper', 1)
  },
  {
    id: 'pbs-p2',
    topic: 'pbs-proteine',
    type: 'zuordnen',
    difficulty: 3,
    important: true,
    prompt: 'Bezug zur Augenoptik: Ordnen Sie jedes Beispiel am Auge der passenden Protein-Aufgabe zu.',
    left: ['Bau-, Gerüststoffe', 'Schutzfunktion', 'Bewegung', 'Steuerung, Regelung', 'Zell-Kommunikation', 'Transportvorgänge'],
    right: [
      'Lysozym und Lactoferrin im Tränenfilm schützen die Augenoberfläche vor Bakterien',
      'Lichtsinneszellen der Retina tauschen sich über Rezeptorproteine und Neurotransmitter aus',
      'Die Hornhaut besteht größtenteils aus Kollagen',
      'Versorgung des Auges mit Sauerstoff und Nährstoffen über die Blutgefäße der Choroidea',
      'Antioxidantien-Enzyme schützen die Augenlinse vor altersbedingten Veränderungen',
      'Aktin und Myosin ermöglichen die Bewegungen der äußeren Augenmuskeln'
    ],
    leftLabel: 'Aufgabe',
    rightLabel: 'Beispiel am Auge',
    source: src(3, 'Kap. 1 – „Bezug zur Augenoptik“', 1)
  },
  {
    id: 'pbs-p3',
    topic: 'pbs-proteine',
    type: 'mc',
    difficulty: 1,
    important: true,
    multi: false,
    prompt: 'Woraus sind Proteine (Eiweiße) aufgebaut?',
    options: ['aus Aminosäuren', 'aus Nukleotiden', 'aus Fettsäuren', 'aus Histonen'],
    source: src(3, 'Kap. 1 Aufgaben von Proteinen', 1)
  },
  {
    id: 'pbs-p4',
    topic: 'pbs-proteine',
    type: 'mc',
    difficulty: 2,
    important: true,
    multi: true,
    prompt: 'Welche Proteine gehören zu den Bau- und Gerüststoffen? (Mehrere Antworten möglich)',
    options: ['Kollagen', 'Hämoglobin', 'Elastin', 'Insulin', 'Keratin', 'Lysozym'],
    source: src(3, 'Kap. 1 Aufgaben von Proteinen', 1)
  },
  {
    id: 'pbs-p5',
    topic: 'pbs-proteine',
    type: 'freitext',
    difficulty: 2,
    important: true,
    prompt: 'Nennen Sie vier Aufgaben von Proteinen im menschlichen Körper und geben Sie zu jeder Aufgabe ein Beispiel an.',
    source: src(3, 'Kap. 1 Aufgaben von Proteinen', 1)
  },
  {
    id: 'pbs-p6',
    topic: 'pbs-proteine',
    type: 'mc',
    difficulty: 1,
    important: true,
    multi: false,
    prompt: 'Welches Protein bildet die äußere Schutzschicht von Haut und Haaren – z. B. in den Augenlidern und Wimpern?',
    options: ['Keratin', 'Hämoglobin', 'Albumin', 'Pepsin'],
    source: src(3, 'Kap. 1 – Bau-, Gerüststoffe', 1)
  },
  {
    id: 'pbs-p7',
    topic: 'pbs-proteine',
    type: 'mc',
    difficulty: 2,
    important: true,
    multi: false,
    prompt: 'Wie können Proteine als Energiereserve dienen?',
    options: [
      'Sie werden bei Bedarf als Energiequelle genutzt, z. B. wenn Kohlenhydrate und Fette nicht ausreichen.',
      'Sie sind immer die erste Energiequelle des Körpers.',
      'Sie speichern Energie in der DNA.',
      'Proteine können nie als Energiequelle dienen.'
    ],
    source: src(3, 'Kap. 1 – Energiereserve', 1)
  },

  /* ---------- Überblick ---------- */
  {
    id: 'pbs-u1',
    topic: 'pbs-ueberblick',
    type: 'reihenfolge',
    difficulty: 2,
    prompt: 'Bringen Sie die Stationen der Proteinbiosynthese (grobe Übersicht) in die richtige Reihenfolge.',
    items: [
      'Translation: An den Ribosomen entsteht eine Aminosäurekette',
      'Transport des fertigen Proteins an seinen Zielort',
      'Transkription: Ein Gen wird im Zellkern in mRNA umgeschrieben',
      'Die mRNA verlässt den Zellkern durch die Kernporen',
      'Das Protein wird im ER und Golgi-Apparat weiterverarbeitet'
    ],
    topLabel: 'Start: Gen im Zellkern',
    bottomLabel: 'Ziel: fertiges Protein',
    source: src(3, 'Kap. 2 Proteinbiosynthese (Übersicht)', 2)
  },
  {
    id: 'pbs-u2',
    topic: 'pbs-ueberblick',
    type: 'zuordnen',
    difficulty: 2,
    prompt: 'Die Firma „Deal 4 Steel“ arbeitet wie eine Zelle. Ordnen Sie jeder Station der Firma den passenden biologischen Fachbegriff zu.',
    left: ['Safe der Firmenleitung', 'Original-Konstruktionspläne', 'Fotokopie eines Auszugs der Pläne', 'Maschine in der Werkstatt', 'Einzelteile', 'Fertiges, verpacktes Produkt'],
    right: ['Ribosom', 'Protein', 'Zellkern', 'mRNA', 'Aminosäuren', 'DNA'],
    leftLabel: 'Firma',
    rightLabel: 'Zelle',
    source: src(3, 'Aufgaben 1 und 2 („Deal 4 Steel“)', 3)
  },
  {
    id: 'pbs-u3',
    topic: 'pbs-ueberblick',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'Wo finden die beiden Schritte der Proteinbiosynthese statt?',
    options: [
      'Transkription im Zellkern – Translation an den Ribosomen im Zellplasma',
      'Transkription an den Ribosomen – Translation im Zellkern',
      'Beide Schritte im Zellkern',
      'Beide Schritte im Golgi-Apparat'
    ],
    source: src(3, 'Kap. 2.2 Der genetische Code (Infografik „Von der DNA zum Protein“)', 8)
  },
  {
    id: 'pbs-u4',
    topic: 'pbs-ueberblick',
    type: 'lueckentext',
    difficulty: 1,
    prompt: 'Ergänzen Sie den Überblick.',
    text: 'Bei der {0} wird die Information eines Gens in eine mRNA umgeschrieben. Bei der {1} wird die Basensequenz der mRNA an den {2} in die richtige Aminosäuresequenz übersetzt.',
    bank: ['Transkription', 'Translation', 'Ribosomen', 'Replikation', 'Mitochondrien'],
    source: src(3, 'Kap. 2.2 Der genetische Code', 8)
  },
  {
    id: 'pbs-u5',
    topic: 'pbs-ueberblick',
    type: 'mc',
    difficulty: 2,
    multi: false,
    prompt: 'Was wird über die Genexpression gesteuert?',
    options: [
      'Welche Proteine wann und in welcher Menge hergestellt werden',
      'Wie viele Chromosomen eine Zelle besitzt',
      'Wann sich die Zelle teilt',
      'Welche Basen in der DNA vorkommen'
    ],
    source: src(3, 'Kap. 2.2 Der genetische Code', 8)
  },
  {
    id: 'pbs-u6',
    topic: 'pbs-ueberblick',
    type: 'mc',
    difficulty: 3,
    multi: false,
    prompt: 'Wo werden laut Übersicht die Proteine gebildet, die nach außen abgegeben werden sollen (Sekretion, z. B. Tränenfilmproteine)?',
    options: ['An Ribosomen am rauen ER', 'An freien Ribosomen im Zytoplasma', 'Im Zellkern', 'In den Lysosomen'],
    source: src(3, 'Kap. 2 Übersicht – „Wichtigste Orte der Proteinbiosynthese“', 2)
  },

  /* ---------- Transkription & Replikation ---------- */
  {
    id: 'pbs-t1',
    topic: 'pbs-transkription',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'Welches Enzym überträgt bei der Transkription die genetische Information von der DNA auf die mRNA?',
    options: ['RNA-Polymerase', 'DNA-Polymerase', 'tRNA-Synthetase', 'Pepsin'],
    source: src(3, 'Kap. 2.1 Transkription', 4)
  },
  {
    id: 'pbs-t2',
    topic: 'pbs-transkription',
    type: 'mc',
    difficulty: 2,
    multi: false,
    prompt: 'Woran erkennt die RNA-Polymerase die Startstelle auf der DNA?',
    options: ['Am Promotor, einer spezifischen Basensequenz', 'Am Startcodon AUG der mRNA', 'An einem Primer', 'Am Centromer'],
    source: src(3, 'Kap. 2.1 Transkription', 4)
  },
  {
    id: 'pbs-t3',
    topic: 'pbs-transkription',
    type: 'mc',
    difficulty: 2,
    multi: false,
    prompt: 'Welcher DNA-Einzelstrang wird bei der Transkription abgelesen?',
    options: [
      'Der in 3′→5′-Richtung verlaufende Strang – der Matrizenstrang (codogener Strang)',
      'Der in 5′→3′-Richtung verlaufende Strang',
      'Beide Stränge gleichzeitig',
      'Immer der Strang mit den meisten Guanin-Basen'
    ],
    source: src(3, 'Kap. 2.1 Transkription', 4)
  },
  {
    id: 'pbs-t4',
    topic: 'pbs-transkription',
    type: 'lueckentext',
    difficulty: 1,
    prompt: 'Ergänzen Sie.',
    text: 'In der RNA steht {0} anstelle von Thymin und {1} anstelle von Desoxyribose.',
    bank: ['Uracil', 'Ribose', 'Adenin', 'Glukose'],
    source: src(3, 'Kap. 2.1 Transkription', 4)
  },
  {
    id: 'pbs-t5',
    topic: 'pbs-transkription',
    type: 'mc',
    difficulty: 2,
    multi: false,
    prompt: 'Warum kann die mRNA als „Proteinbauanleitung“ an den Ribosomen dienen, obwohl sie viel kürzer ist als die DNA?',
    options: [
      'Sie trägt nur die Information eines Gens, ist dadurch kurz und beweglich und kann den Zellkern verlassen.',
      'Sie enthält die Information aller Gene gleichzeitig.',
      'Sie ist doppelsträngig und dadurch besonders stabil.',
      'Sie bleibt im Zellkern und die Ribosomen kommen zu ihr.'
    ],
    source: src(3, 'Kap. 2.1 Transkription', 4)
  },
  {
    id: 'pbs-t6',
    topic: 'pbs-transkription',
    type: 'mc',
    difficulty: 1,
    important: true,
    multi: false,
    prompt: 'Wo finden Transkription und Replikation statt?',
    options: ['Beide im Zellkern', 'Transkription im Zellkern, Replikation im Zellplasma', 'Beide an den Ribosomen', 'Transkription im Golgi-Apparat, Replikation im Zellkern'],
    source: src(3, 'Aufgabe 4 – Vergleich Transkription/Replikation', 6)
  },
  {
    id: 'pbs-t7',
    topic: 'pbs-transkription',
    type: 'zuordnen',
    difficulty: 2,
    important: true,
    prompt: 'Vergleich Transkription und Replikation – Produkt und Bedeutung: Ordnen Sie zu.',
    left: ['Produkt der Transkription', 'Produkt der Replikation', 'Bedeutung der Transkription', 'Bedeutung der Replikation'],
    right: [
      'Verdopplung der Erbinformation vor der Zellteilung',
      'RNA (z. B. mRNA)',
      'Umschreiben genetischer Information, z. B. als Grundlage der Proteinbiosynthese',
      'Zwei identische DNA-Doppelstränge'
    ],
    source: src(3, 'Aufgabe 4 – Vergleich Transkription/Replikation', 6)
  },
  {
    id: 'pbs-t8',
    topic: 'pbs-transkription',
    type: 'zuordnen',
    difficulty: 2,
    important: true,
    prompt: 'Vergleich Transkription und Replikation – beteiligte Proteine und Umfang: Ordnen Sie zu.',
    left: ['Proteine bei der Transkription', 'Proteine bei der Replikation', 'Umfang der Transkription', 'Umfang der Replikation'],
    right: [
      'Das gesamte Genom wird verdoppelt.',
      'Vor allem RNA-Polymerase und Transkriptionsfaktoren',
      'Einzelne Gene bzw. bestimmte DNA-Abschnitte werden abgeschrieben.',
      'DNA-Polymerase, Helicase, Primase, Ligase und weitere'
    ],
    source: src(3, 'Aufgabe 4 – Vergleich Transkription/Replikation', 6)
  },
  {
    id: 'pbs-t9',
    topic: 'pbs-transkription',
    type: 'freitext',
    difficulty: 3,
    important: true,
    prompt: 'Vergleichen Sie den allgemeinen Ablauf von Transkription und Replikation.',
    source: src(3, 'Aufgabe 4 – Zeile „Ablauf allgemein“', 6)
  },
  {
    id: 'pbs-t10',
    topic: 'pbs-transkription',
    type: 'freitext',
    difficulty: 3,
    important: true,
    prompt:
      'Bei der Transkription tritt etwa alle 10.000 Nukleotide ein Basenpaarungsfehler auf, bei der Replikation dank Korrekturmechanismen nur etwa alle 10.000.000. Erklären Sie, weshalb eine hohe Fehlerzahl bei der Transkription für den Organismus weniger problematisch ist.',
    source: src(3, 'Aufgabe 6', 7)
  },
  {
    id: 'pbs-t11',
    topic: 'pbs-transkription',
    type: 'zusammenhang',
    difficulty: 2,
    important: true,
    prompt: 'Fehler beim Kopieren: Ordnen Sie jeder Ursache die passende Folge zu.',
    causes: [
      'Ein Fehler entsteht bei der Replikation.',
      'Ein Fehler entsteht bei der Transkription.',
      'Die mRNA hat nur eine begrenzte Lebensdauer.',
      'Der genetische Code ist degeneriert (redundant).'
    ],
    effects: [
      'Ein fehlerhaftes Codon kann trotzdem dieselbe Aminosäure ergeben.',
      'Der Fehler verändert den dauerhaften Bauplan (Mutation) und wird an alle Tochterzellen weitergegeben.',
      'Der Fehler ist nicht dauerhaft – die mRNA wird nach kurzer Zeit wieder abgebaut.',
      'Nur ein vorübergehendes Transkript ist betroffen, also höchstens einige wenige Proteine.'
    ],
    causeLabel: 'Ursache',
    effectLabel: 'Folge',
    source: src(3, 'Aufgabe 6', 7)
  },

  /* ---------- Der genetische Code ---------- */
  {
    id: 'pbs-c1',
    topic: 'pbs-code',
    type: 'zuordnen',
    difficulty: 2,
    prompt: 'Ordnen Sie jedem Merkmal des genetischen Codes die passende Erläuterung zu.',
    left: ['Triplett-Code', 'eindeutig', 'universell', 'degeneriert / redundant', 'kommafrei', 'nicht überlappend'],
    right: [
      'Fast alle Aminosäuren werden durch mehrere Tripletts codiert.',
      'Eine Base ist immer nur Bestandteil eines Codons.',
      'Immer 3 Basen (= Codon) verschlüsseln eine Aminosäure.',
      'Die Codons schließen lückenlos aneinander.',
      'Jedes Codon codiert nur eine Aminosäure.',
      'Alle Lebewesen nutzen (fast) denselben Code.'
    ],
    leftLabel: 'Merkmal',
    rightLabel: 'Erläuterung',
    source: src(3, 'Aufgabe 7', 9)
  },
  {
    id: 'pbs-c2',
    topic: 'pbs-code',
    type: 'freitext',
    difficulty: 2,
    prompt: 'Nennen und erläutern Sie mindestens drei Merkmale des genetischen Codes.',
    source: src(3, 'Aufgabe 7', 9)
  },
  {
    id: 'pbs-c3',
    topic: 'pbs-code',
    type: 'mc',
    difficulty: 1,
    important: true,
    multi: true,
    prompt: 'Welche Codons sind Stoppcodons? (Mehrere Antworten möglich)',
    options: ['UAA', 'AUG', 'UAG', 'UGG', 'UGA', 'GCA'],
    source: src(3, 'Aufgabe 8 / Code-Sonne', 9, 11)
  },
  {
    id: 'pbs-c4',
    topic: 'pbs-code',
    type: 'mc',
    difficulty: 1,
    important: true,
    multi: false,
    prompt: 'Welche Doppelfunktion hat das Codon AUG?',
    options: [
      'Es codiert Methionin (Met) und ist das Startcodon.',
      'Es codiert Alanin und ist ein Stoppcodon.',
      'Es ist gleichzeitig Start- und Stoppcodon.',
      'Es codiert keine Aminosäure, sondern nur den Start.'
    ],
    source: src(3, 'Kap. 2.2 Der genetische Code', 8)
  },
  {
    id: 'pbs-c5',
    topic: 'pbs-code',
    type: 'lueckentext',
    difficulty: 2,
    prompt: 'Ergänzen Sie die Zahlen zum genetischen Code.',
    text: 'Es gibt {0} verschiedene Basen. Daraus ergeben sich 4³ = {1} mögliche Codons. {2} davon codieren die 20 Aminosäuren, {3} sind Stoppsignale.',
    source: src(3, 'Kap. 2.2 Der genetische Code', 8)
  },
  {
    id: 'pbs-c6',
    topic: 'pbs-code',
    type: 'mc',
    difficulty: 3,
    multi: false,
    prompt: 'Warum muss ein Codon aus mindestens drei Basen bestehen?',
    options: [
      'Mit Zwei-Buchstaben-Wörtern gäbe es nur 4² = 16 Kombinationen – zu wenig für 20 Aminosäuren.',
      'Weil die DNA drei Stränge hat.',
      'Weil es genau drei Stoppcodons gibt.',
      'Weil jedes Nukleotid aus drei Bestandteilen besteht.'
    ],
    source: src(3, 'Kap. 2.2 Der genetische Code', 8)
  },
  {
    id: 'pbs-c7',
    topic: 'pbs-code',
    type: 'mc',
    difficulty: 2,
    multi: true,
    tool: 'code',
    prompt: 'Der Code ist redundant. Welche dieser Codons codieren alle die Aminosäure Leucin (Leu)? (Mehrere Antworten möglich)',
    options: ['CUU', 'AUU', 'CUA', 'UUG', 'UCU'],
    source: src(3, 'Code-Tabelle / Code-Sonne', 10, 11)
  },
  {
    id: 'pbs-c8',
    topic: 'pbs-code',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'In welcher Richtung liest man ein Codon in der Code-Sonne ab?',
    options: ['Von innen (5′) nach außen (3′)', 'Von außen (3′) nach innen (5′)', 'Von links nach rechts', 'In beliebiger Richtung'],
    source: src(3, 'Kap. 2.2 Der genetische Code', 8)
  },

  /* ---------- Code-Sonne anwenden ---------- */
  {
    id: 'pbs-x1',
    topic: 'pbs-uebersetzen',
    type: 'lueckentext',
    difficulty: 1,
    important: true,
    mono: true,
    tool: 'code',
    prompt: 'Übersetzen Sie die mRNA in eine Aminosäuresequenz (Abkürzungen mit Bindestrich, z. B. Met-Gly-…).',
    text: 'mRNA: 5′-AUG GGC AAA UGG UAG-3′\nAminosäuren: {0}',
    source: src(3, 'Code-Sonne', 11)
  },
  {
    id: 'pbs-x2',
    topic: 'pbs-uebersetzen',
    type: 'lueckentext',
    difficulty: 2,
    important: true,
    mono: true,
    tool: 'code',
    prompt: 'Übersetzen Sie die folgende mRNA in eine Aminosäuresequenz.',
    text: 'mRNA: 5′-AUG UAU CUU AUU GUU UGA-3′\nAminosäuren: {0}',
    source: src(3, 'Aufgabe 9', 9)
  },
  {
    id: 'pbs-x3',
    topic: 'pbs-uebersetzen',
    type: 'lueckentext',
    difficulty: 3,
    important: true,
    mono: true,
    tool: 'code',
    prompt: 'Übersetzen Sie den codogenen DNA-Strang: zuerst in mRNA (5′→3′), dann in die Aminosäuresequenz.',
    text: 'codogener Strang: 3′-CTT AAG AGC CAC GAG ACT-5′\nmRNA: 5′-{0}-3′\nAminosäuren: {1}',
    source: src(3, 'Aufgabe 10', 9)
  },
  {
    id: 'pbs-x4',
    topic: 'pbs-uebersetzen',
    type: 'lueckentext',
    difficulty: 3,
    important: true,
    mono: true,
    tool: 'code',
    prompt:
      'Geben Sie die mRNA an, die am folgenden (codogenen) DNA-Strang synthetisiert wird, und ermitteln Sie mit der Code-Sonne die Aminosäuren. Der DNA-Strang ist von 3′ nach 5′ notiert.',
    text: 'DNA: 3′-TACGTGAGAACGCGGTCGCCTTTGGTACAGATT-5′\nmRNA: 5′-{0}-3′\nAminosäuren: {1}',
    source: src(3, 'Aufgaben 12 und 13', 10, 11)
  },
  {
    id: 'pbs-x5',
    topic: 'pbs-uebersetzen',
    type: 'lueckentext',
    difficulty: 3,
    important: true,
    mono: true,
    tool: 'code',
    prompt: 'In welches Peptid wird die folgende mRNA übersetzt? Tipp: Suchen Sie zuerst das Startcodon.',
    text: 'mRNA: 5′-UUAGAUGAGCGACGAACCCCUAAAAUUUACCUAGUAGUAGCCGAA-3′\nPeptid: {0}',
    source: src(3, 'Aufgabe 16', 12)
  },
  {
    id: 'pbs-x6',
    topic: 'pbs-uebersetzen',
    type: 'lueckentext',
    difficulty: 3,
    important: true,
    mono: true,
    tool: 'code',
    prompt: 'In welches Peptid wird der folgende Abschnitt eines codogenen DNA-Strangs übersetzt?',
    text: 'codogener Strang: 3′-CTGGCTACTGACCCGCTTCTTCTATC-5′\nmRNA: 5′-{0}-3′\nPeptid: {1}',
    source: src(3, 'Aufgabe 17', 12)
  },
  {
    id: 'pbs-x7',
    topic: 'pbs-uebersetzen',
    type: 'lueckentext',
    difficulty: 3,
    important: true,
    mono: true,
    tool: 'code',
    prompt:
      'Der codogene Strang einer DNA lautet 5′-GCACTCGAA-3′ (Startcodon vernachlässigt). Geben Sie die mRNA (in 5′→3′-Richtung), die Anticodons der tRNA-Moleküle (jeweils 3′→5′ notiert, durch Leerzeichen getrennt) und das Peptid an.',
    text: 'mRNA: 5′-{0}-3′\ntRNA-Anticodons (3′→5′): {1}\nPeptid: {2}',
    source: src(3, 'Aufgabe 15', 12)
  },
  {
    id: 'pbs-x8',
    topic: 'pbs-uebersetzen',
    type: 'freitext',
    difficulty: 2,
    important: true,
    tool: 'code',
    placeholder: 'z. B. 5′-AUG …-3′',
    prompt: 'Notieren Sie für das folgende Polypeptid eine mögliche mRNA: Start(Met) – Ala – Val – Gln – Leu – Ser – Asn – Stopp',
    source: src(3, 'Aufgabe 14', 11)
  },
  {
    id: 'pbs-x9',
    topic: 'pbs-uebersetzen',
    type: 'freitext',
    difficulty: 3,
    important: true,
    tool: 'code',
    prompt: 'Leiten Sie zwei mögliche DNA-Abschnitte (codogener Strang) für folgende Aminosäurekette ab: Cys – Cys – Ala – Ser – Val – Cys',
    source: src(3, 'Aufgabe 11', 10)
  },
  {
    id: 'pbs-x10',
    topic: 'pbs-uebersetzen',
    type: 'mc',
    difficulty: 1,
    multi: false,
    tool: 'code',
    prompt: 'Welche Aminosäure wird durch das mRNA-Codon UGG codiert?',
    options: ['Tryptophan (Trp)', 'Cystein (Cys)', 'Glycin (Gly)', 'Stopp'],
    source: src(3, 'Code-Tabelle / Code-Sonne', 10, 11)
  },

  /* ---------- Translation (grob) ---------- */
  {
    id: 'pbs-l1',
    topic: 'pbs-translation',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'Was versteht man unter Translation?',
    options: [
      'Die Übersetzung der mRNA-Basensequenz in die Aminosäuresequenz eines Polypeptids an den Ribosomen',
      'Das Umschreiben eines Gens in mRNA im Zellkern',
      'Die Verdopplung der DNA vor der Zellteilung',
      'Den Transport des Proteins aus der Zelle'
    ],
    source: src(3, 'Kap. 2.3 (Translation)', 13)
  },
  {
    id: 'pbs-l2',
    topic: 'pbs-translation',
    type: 'lueckentext',
    difficulty: 2,
    prompt: 'Ergänzen Sie den Text zur Rolle der tRNA.',
    text: 'Die tRNA ist der „Dolmetscher“: Sie bringt die passende {0} zum Ribosom. Mit ihrem {1} bindet sie komplementär an das passende {2} der mRNA.',
    bank: ['Aminosäure', 'Anticodon', 'Codon', 'Promotor', 'Base'],
    source: src(3, 'Kap. 2.3 (Translation)', 13)
  },
  {
    id: 'pbs-l3',
    topic: 'pbs-translation',
    type: 'mc',
    difficulty: 2,
    multi: false,
    prompt: 'Mit welcher Aminosäure beginnen alle neu gebildeten Polypeptide – und warum?',
    options: [
      'Mit Methionin, weil das Startcodon AUG für Methionin codiert',
      'Mit Alanin, weil GCA das erste Codon ist',
      'Mit einer beliebigen Aminosäure',
      'Mit Tryptophan, weil es essentiell ist'
    ],
    source: src(3, 'Kap. 2.2 Der genetische Code', 8)
  },
  {
    id: 'pbs-l4',
    topic: 'pbs-translation',
    type: 'mc',
    difficulty: 2,
    multi: false,
    prompt: 'Was passiert, wenn das Ribosom ein Stoppcodon erreicht?',
    options: [
      'Die Synthese endet: Die Polypeptidkette wird freigesetzt und die ribosomalen Untereinheiten trennen sich.',
      'Das Ribosom springt zurück zum Startcodon.',
      'Es wird eine Stopp-Aminosäure eingebaut.',
      'Die mRNA wird in DNA zurückgeschrieben.'
    ],
    source: src(3, 'Kap. 2 Übersicht – Termination', 2)
  },
  {
    id: 'pbs-l5',
    topic: 'pbs-translation',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'Aus welchen Teilen besteht ein Ribosom?',
    options: ['Aus einer kleinen und einer großen Untereinheit', 'Aus zwei identischen Chromatiden', 'Aus Zellkern und Kernpore', 'Aus einem DNA-Doppelstrang'],
    source: src(3, 'Kap. 2 Übersicht – Initiation', 2)
  },
  {
    id: 'pbs-l6',
    topic: 'pbs-translation',
    type: 'mc',
    difficulty: 2,
    multi: false,
    prompt: 'In welche Richtung wird die mRNA bei der Translation abgelesen?',
    options: ['In 5′→3′-Richtung', 'In 3′→5′-Richtung', 'Von beiden Enden gleichzeitig', 'Von der Mitte nach außen'],
    source: src(3, 'Kap. 2 Übersicht – Elongation', 2)
  },

  /* ---------- Aminosäuren ---------- */
  {
    id: 'pbs-a1',
    topic: 'pbs-aminos',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'Was ist eine essentielle Aminosäure?',
    options: [
      'Eine Aminosäure, die der Organismus benötigt, aber nicht selbst aufbauen kann – sie muss mit der Nahrung aufgenommen werden.',
      'Eine Aminosäure, die der Körper selbst herstellt und nicht braucht.',
      'Eine Aminosäure, die nur in Pflanzen vorkommt.',
      'Eine Aminosäure, die als Stoppsignal dient.'
    ],
    source: src(3, 'Kap. 2.4 Aminosäuren', 17)
  },
  {
    id: 'pbs-a2',
    topic: 'pbs-aminos',
    type: 'mc',
    difficulty: 2,
    multi: true,
    prompt: 'Welche dieser Aminosäuren sind für den Menschen essentiell? (Mehrere Antworten möglich)',
    options: ['Leucin', 'Alanin', 'Lysin', 'Glycin', 'Valin', 'Serin', 'Tryptophan', 'Prolin'],
    source: src(3, 'Kap. 2.4 Aminosäuren', 17)
  },
  {
    id: 'pbs-a3',
    topic: 'pbs-aminos',
    type: 'mc',
    difficulty: 2,
    multi: true,
    prompt: 'Welche Aminosäuren sind „semi-essentiell“, also nur für Heranwachsende oder während der Genesung essentiell? (Mehrere Antworten möglich)',
    options: ['Arginin', 'Histidin', 'Methionin', 'Cystein'],
    source: src(3, 'Kap. 2.4 Aminosäuren', 17)
  },
  {
    id: 'pbs-a4',
    topic: 'pbs-aminos',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'Wie viele Aminosäuren gelten laut Skript für den Menschen als essentiell?',
    options: ['8', '3', '20', '64'],
    source: src(3, 'Kap. 2.4 Aminosäuren', 17)
  },
  {
    id: 'pbs-a5',
    topic: 'pbs-aminos',
    type: 'freitext',
    difficulty: 2,
    important: true,
    prompt: 'Wählen Sie drei essentielle Aminosäuren aus und nennen Sie jeweils eine Eigenschaft und das Vorkommen.',
    source: src(3, 'Kap. 2.4 – Essentielle Aminosäuren', 17)
  },
  {
    id: 'pbs-a6',
    topic: 'pbs-aminos',
    type: 'mc',
    difficulty: 1,
    multi: false,
    prompt: 'Welche Faustregel zum Eiweißbedarf ist auf der Aminosäure-Seite des Skripts notiert?',
    options: ['0,8 g pro kg Körpergewicht', '8 g pro kg Körpergewicht', '0,8 g insgesamt', '80 g pro kg Körpergewicht'],
    source: src(3, 'Kap. 2.4 Aminosäuren – handschriftliche Notiz (im Lösungsteil, Seite 18/18)', 17)
  }
];
