import type { SolutionMap } from '../types';

/** Akzeptierte Schreibweisen einer Aminosäuresequenz (mit/ohne Stopp). */
function pep(seq: string): string[] {
  return [seq, `${seq}-Stopp`, `${seq}-Stop`];
}

/** Lösungen zu Thema „Von der DNA zum Protein“ – getrennt von den Aufgaben gespeichert. */
export const pbsSolutions: SolutionMap = {
  'pbs-p1': {
    pairs: [3, 5, 6, 0, 4, 1, 2],
    explanation:
      'Energiereserve: Muskelproteine, Eiweißdepots. Steuerung/Regelung: Enzyme (z. B. Pepsin), Hormone, Transkriptionsfaktoren. Zell-Kommunikation: Rezeptoren, Zytokine, Hormone. Transport: Hämoglobin, Albumin, Membrantransporter. Bewegung: Aktin und Myosin, Motorproteine. Schutz: Antikörper, Gerinnungsfaktoren, Enzyme zur Entgiftung. Bau-/Gerüststoffe: Kollagen, Elastin, Keratin, Zytoskelett-Proteine.',
    context: 'Diese Übersicht ist im Skript als Schulaufgaben-relevant markiert.'
  },
  'pbs-p2': {
    pairs: [2, 0, 5, 4, 1, 3],
    explanation:
      'Bau: Die Hornhaut besteht größtenteils aus Kollagen. Schutz: Tränenfilmproteine (Lysozym, Lactoferrin, Immunglobuline). Bewegung: Aktin und Myosin in den äußeren Augenmuskeln (auch der Ziliarmuskel). Steuerung: Enzyme in der Augenlinse (Antioxidantien-Enzyme). Kommunikation: Rezeptorproteine und Neurotransmitter der Retina. Transport: Versorgung über die Blutgefäße der Choroidea und Transporter im retinalen Pigmentepithel.'
  },
  'pbs-p3': {
    correct: [0],
    explanation: 'Proteine (Eiweiße) sind aus Aminosäuren aufgebaut und übernehmen vielfältige, lebenswichtige Aufgaben im Körper.',
    context: 'Welche Aminosäuren in welcher Reihenfolge verknüpft werden, legt die Basensequenz der DNA fest (genetischer Code).'
  },
  'pbs-p4': {
    correct: [0, 2, 4],
    explanation: 'Bau- und Gerüststoffe sind z. B. Kollagen, Elastin und Keratin. Hämoglobin ist ein Transportprotein, Insulin ein Hormon, Lysozym ein Schutzprotein im Tränenfilm.'
  },
  'pbs-p5': {
    model:
      'Mögliche Antworten (vier davon genügen):\n• Energiereserve – Muskelproteine, Eiweißdepots\n• Steuerung/Regelung – Enzyme (Pepsin), Hormone (Insulin)\n• Zell-Kommunikation – Rezeptoren, Zytokine\n• Transport – Hämoglobin (Sauerstoff), Albumin\n• Bewegung – Aktin und Myosin\n• Schutz – Antikörper (Immunglobuline), Gerinnungsfaktoren\n• Bau-/Gerüststoffe – Kollagen, Elastin, Keratin',
    keyPoints: ['vier verschiedene Aufgaben genannt', 'zu jeder Aufgabe ein passendes Beispiel', 'Bonus: Bezug zum Auge (z. B. Kollagen der Hornhaut, Lysozym im Tränenfilm)'],
    explanation: 'Insgesamt nennt das Skript sieben Aufgabenbereiche von Proteinen.'
  },
  'pbs-p6': {
    correct: [0],
    explanation: 'Keratin bildet die äußere Schutzschicht von Haut und Haaren, z. B. in den Augenlidern und Wimpern. Es gehört zu den Bau- und Gerüststoffen.'
  },
  'pbs-p7': {
    correct: [0],
    explanation: 'Proteine können bei Bedarf als Energiequelle genutzt werden, z. B. wenn Kohlenhydrate und Fette nicht ausreichen (Beispiel im Skript: Augenbewegungsmuskeln als Proteinquelle bei Energiebedarf, Eiweißdepots bei längerem Fasten).'
  },

  'pbs-u1': {
    order: [2, 3, 0, 4, 1],
    explanation:
      '1. Transkription im Zellkern (Gen → mRNA) → 2. Export der mRNA durch die Kernporen → 3. Translation an den Ribosomen (Aminosäurekette) → 4. Weiterverarbeitung im ER und Golgi-Apparat → 5. Transport zum Zielort (Sekretion, Zellmembran, Lysosomen).',
    context: 'Laut Skript genügt hier die grobe Übersicht – Details wie Spleißen oder Glykosylierung musst du nicht können.'
  },
  'pbs-u2': {
    pairs: [2, 5, 3, 0, 4, 1],
    explanation:
      'Der Safe ist der Zellkern, die Originalpläne sind die DNA (bleiben geschützt im Kern). Die Fotokopie eines Auszugs ist die mRNA (Abschrift eines Gens). Die Maschine ist das Ribosom, die Einzelteile sind die Aminosäuren, das fertige Produkt ist das Protein.',
    context: 'Kopieren der Pläne = Transkription, Zusammenbauen in der Werkstatt = Translation.'
  },
  'pbs-u3': {
    correct: [0],
    explanation: 'Die Transkription (Abschrift eines Gens in mRNA) findet im Zellkern statt, die Translation (Übersetzung der mRNA in eine Aminosäurekette) an den Ribosomen im Zellplasma.'
  },
  'pbs-u4': {
    gaps: [['Transkription'], ['Translation'], ['Ribosomen', 'Ribosom']],
    explanation: 'Transkription = Abschrift (DNA → mRNA, im Zellkern). Translation = Übersetzung (mRNA → Aminosäuresequenz, an den Ribosomen).'
  },
  'pbs-u5': {
    correct: [0],
    explanation: 'Über die Genexpression wird gesteuert, welche Proteine wann und in welcher Menge hergestellt werden. Genexpression ist der Prozess vom Gen zum Genprodukt.'
  },
  'pbs-u6': {
    correct: [0],
    explanation:
      'Proteine, die in das ER, den Golgi-Apparat, die Lysosomen, die Zellmembran oder nach außen (Sekretion) gelangen sollen, entstehen an Ribosomen am rauen ER. Freie Ribosomen im Zytoplasma bilden Proteine für den Eigenbedarf der Zelle.',
    context: 'Verbindung zu Skript 1: Drüsenzellen (z. B. die Tränendrüse) geben Sekrete ab – solche Sekretproteine laufen über diesen Weg.'
  },

  'pbs-t1': {
    correct: [0],
    explanation: 'Die RNA-Polymerase überträgt die Information der DNA auf die einzelsträngige mRNA. Die DNA-Polymerase arbeitet dagegen bei der Replikation.'
  },
  'pbs-t2': {
    correct: [0],
    explanation: 'Die RNA-Polymerase benötigt keinen Primer. Sie erkennt eine spezifische Basensequenz auf der DNA als Startstelle – den Promotor.'
  },
  'pbs-t3': {
    correct: [0],
    explanation:
      'Die RNA-Polymerase kann die mRNA nur in 5′→3′-Richtung bauen. Deshalb wird der in 3′→5′-Richtung verlaufende DNA-Strang abgelesen – der Matrizenstrang oder codogene Strang.'
  },
  'pbs-t4': {
    gaps: [['Uracil', 'U'], ['Ribose']],
    explanation: 'In der RNA steht Uracil statt Thymin und Ribose statt Desoxyribose.',
    context: 'Genau diese beiden Unterschiede kennst du schon aus dem DNA/RNA-Vergleich in Skript 2.'
  },
  'pbs-t5': {
    correct: [0],
    explanation: 'Die mRNA trägt nur die Information eines Gens. Deshalb ist sie viel kürzer als die DNA, dafür aber beweglich – sie kann zu den Ribosomen gelangen und dort als Bauanleitung dienen.'
  },
  'pbs-t6': {
    correct: [0],
    explanation: 'Laut Vergleichstabelle finden sowohl die Transkription als auch die Replikation im Zellkern statt.'
  },
  'pbs-t7': {
    pairs: [1, 3, 2, 0],
    explanation:
      'Transkription: Produkt RNA (z. B. mRNA), Bedeutung: Umschreiben genetischer Information, z. B. als Grundlage der Proteinbiosynthese. Replikation: Produkt zwei identische DNA-Doppelstränge, Bedeutung: Verdopplung der Erbinformation vor der Zellteilung.'
  },
  'pbs-t8': {
    pairs: [1, 3, 2, 0],
    explanation:
      'Transkription: vor allem RNA-Polymerase und Transkriptionsfaktoren; nur einzelne Gene bzw. DNA-Abschnitte werden abgeschrieben. Replikation: DNA-Polymerase, Helicase, Primase, Ligase u. a.; das gesamte Genom wird verdoppelt.'
  },
  'pbs-t9': {
    model:
      'Transkription: Die DNA wird nur lokal geöffnet. Die RNA-Polymerase liest einen DNA-Strang ab und stellt einen komplementären RNA-Strang her.\nReplikation: Die DNA-Doppelhelix wird geöffnet. Beide DNA-Einzelstränge dienen als Vorlage für die Bildung neuer komplementärer DNA-Stränge.',
    keyPoints: ['Transkription: DNA nur lokal geöffnet', 'nur ein Strang wird abgelesen → RNA', 'Replikation: Doppelhelix wird geöffnet', 'beide Stränge sind Vorlage → neue DNA-Stränge', 'beide nutzen komplementäre Basenpaarung'],
    explanation: 'Gemeinsam ist beiden das Prinzip der komplementären Basenpaarung („Schlüssel-Schloss-Prinzip“).'
  },
  'pbs-t10': {
    model:
      'Bei der Replikation wird die komplette Erbinformation verdoppelt. Ein Fehler würde dauerhaft in den Bauplan eingehen (Mutation), an alle Tochterzellen weitergegeben und könnte langfristig die Zellfunktion stören oder Krankheiten (z. B. Krebs) begünstigen.\nBei der Transkription entstehen nur kurzlebige RNA-Kopien einzelner Gene, oft mehrere gleichzeitig. Ein Fehler betrifft nur ein Transkript, ist nicht dauerhaft (die mRNA wird bald abgebaut) und wirkt sich höchstens auf einige wenige Proteine aus. Außerdem kann die Degeneration (Redundanz) des genetischen Codes verhindern, dass ein Fehler überhaupt eine andere Aminosäure ergibt.',
    keyPoints: [
      'Replikationsfehler → dauerhaft im Erbgut, an Tochterzellen weitergegeben',
      'Transkriptionsfehler → nur eine kurzlebige mRNA betroffen',
      'nur einzelne/wenige Proteine betroffen, nicht dauerhaft',
      'Redundanz des Codes kann Fehler abfangen'
    ],
    explanation: 'Fazit im Skript: Fehler bei der Transkription bestehen nur vorübergehend, betreffen nur einzelne Proteine und gehen nicht dauerhaft in das Erbgut ein.',
    context: 'Verbindung zu Skript 4: Die Replikation ist Voraussetzung für die Zellteilung – deshalb muss sie so genau sein.'
  },
  'pbs-t11': {
    pairs: [1, 3, 2, 0],
    explanation:
      'Replikationsfehler verändern den dauerhaften Bauplan und werden weitergegeben. Transkriptionsfehler betreffen nur ein vorübergehendes Transkript. Weil die mRNA nur kurz lebt, ist der Fehler nicht dauerhaft. Und wegen der Redundanz des Codes kann ein verändertes Codon trotzdem dieselbe Aminosäure codieren.'
  },

  'pbs-c1': {
    pairs: [2, 4, 5, 0, 3, 1],
    explanation:
      'Triplett-Code: 3 Basen = 1 Codon = 1 Aminosäure. Eindeutig: jedes Codon codiert nur eine Aminosäure. Universell: (fast) alle Lebewesen nutzen denselben Code. Degeneriert/redundant: fast alle Aminosäuren haben mehrere Codons. Kommafrei: Codons schließen lückenlos aneinander. Nicht überlappend: jede Base gehört nur zu einem Codon.',
    context: 'Nicht verwechseln: „eindeutig“ (ein Codon → eine Aminosäure) und „redundant“ (eine Aminosäure ← mehrere Codons) widersprechen sich nicht!'
  },
  'pbs-c2': {
    model:
      '• Triplett-Code: Immer 3 Basen (= Codon) verschlüsseln eine Aminosäure.\n• Eindeutig: Jedes Codon codiert nur eine Aminosäure.\n• Universell: Alle Lebewesen nutzen denselben genetischen Code (nur wenige Ausnahmen).\n• Degeneriert/redundant: Fast alle Aminosäuren werden durch mehrere Tripletts codiert.\n• Kommafrei: Die Codons schließen lückenlos aneinander.\n• Nicht überlappend: Eine Base ist immer nur Bestandteil eines Codons.',
    keyPoints: ['mindestens drei Merkmale genannt', 'jedes Merkmal kurz erläutert'],
    explanation: 'Drei korrekt erläuterte Merkmale reichen für die volle Punktzahl.'
  },
  'pbs-c3': {
    correct: [0, 2, 4],
    explanation: 'Stoppcodons sind UAA, UAG und UGA. AUG ist das Startcodon (Methionin), UGG codiert Tryptophan, GCA codiert Alanin.'
  },
  'pbs-c4': {
    correct: [0],
    explanation: 'AUG codiert für Methionin (Met) und signalisiert außerdem den Startpunkt der Proteinsynthese. Deshalb beginnen alle neu gebildeten Polypeptide mit Methionin.'
  },
  'pbs-c5': {
    gaps: [['4', 'vier'], ['64'], ['61'], ['3', 'drei']],
    explanation: 'Mit 4 Basen (A, U, G, C) und je 3 Basen pro Codon gibt es 4³ = 64 Codons. 61 codieren die 20 Aminosäuren, 3 sind Stoppcodons (UAA, UAG, UGA).'
  },
  'pbs-c6': {
    correct: [0],
    explanation:
      'Mit Ein-Buchstaben-Wörtern gäbe es nur 4, mit Zwei-Buchstaben-Wörtern nur 4² = 16 Kombinationen – zu wenig für 20 Aminosäuren. Erst mit drei Basen ergeben sich 4³ = 64 Tripletts.'
  },
  'pbs-c7': {
    correct: [0, 2, 3],
    explanation: 'Leucin wird u. a. durch CUU, CUA und UUG codiert (insgesamt 6 Codons). AUU codiert Isoleucin, UCU codiert Serin.',
    context: 'Das ist die Redundanz (Degeneration) des genetischen Codes.'
  },
  'pbs-c8': {
    correct: [0],
    explanation: 'In der Code-Sonne liest man die Codons von innen (5′) nach außen (3′) – erste Base innen, dritte Base außen.'
  },

  'pbs-x1': {
    gaps: [pep('Met-Gly-Lys-Trp')],
    explanation: 'AUG = Met (Start), GGC = Gly, AAA = Lys, UGG = Trp, UAG = Stopp. Ergebnis: Met – Gly – Lys – Trp – (Stopp).'
  },
  'pbs-x2': {
    gaps: [pep('Met-Tyr-Leu-Ile-Val')],
    explanation: 'AUG = Met, UAU = Tyr, CUU = Leu, AUU = Ile, GUU = Val, UGA = Stopp → Met – Tyr – Leu – Ile – Val – Stopp.'
  },
  'pbs-x3': {
    gaps: [['GAAUUCUCGGUGCUCUGA'], pep('Glu-Phe-Ser-Val-Leu')],
    explanation:
      'Zuerst komplementär umschreiben (in der RNA U statt T): 3′-CTT AAG AGC CAC GAG ACT-5′ → 5′-GAA UUC UCG GUG CUC UGA-3′. Dann übersetzen: Glu – Phe – Ser – Val – Leu – Stopp.'
  },
  'pbs-x4': {
    gaps: [['AUGCACUCUUGCGCCAGCGGAAACCAUGUCUAA'], pep('Met-His-Ser-Cys-Ala-Ser-Gly-Asn-His-Val')],
    explanation:
      'mRNA (komplementär, U statt T): 5′-AUG CAC UCU UGC GCC AGC GGA AAC CAU GUC UAA-3′. Übersetzt: Met – His – Ser – Cys – Ala – Ser – Gly – Asn – His – Val – Stopp (UAA).',
    context: 'Die DNA beginnt mit TAC – komplementär dazu entsteht das Startcodon AUG.'
  },
  'pbs-x5': {
    gaps: [pep('Met-Ser-Asp-Glu-Pro-Leu-Lys-Phe-Thr')],
    explanation:
      'Das erste AUG steht nach „UUAG“: AUG AGC GAC GAA CCC CUA AAA UUU ACC UAG → Met – Ser – Asp – Glu – Pro – Leu – Lys – Phe – Thr – Stopp. Alles vor dem Startcodon und nach dem ersten Stoppcodon wird nicht übersetzt.'
  },
  'pbs-x6': {
    gaps: [['GACCGAUGACUGGGCGAAGAAGAUAG'], pep('Met-Thr-Gly-Arg-Arg-Arg')],
    explanation:
      'mRNA: 5′-GACCG AUG ACU GGG CGA AGA AGA UAG-3′. Die Übersetzung beginnt am Startcodon AUG: Met – Thr – Gly – Arg – Arg – Arg – Stopp (UAG).',
    context: 'Arg wird hier durch zwei verschiedene Codons (CGA, AGA) codiert – wieder die Redundanz des Codes.'
  },
  'pbs-x7': {
    gaps: [['UUCGAGUGC'], ['AAG CUC ACG', 'AAGCUCACG'], pep('Phe-Glu-Cys')],
    explanation:
      'Der codogene Strang 5′-GCACTCGAA-3′ wird antiparallel abgelesen: Die mRNA ist 3′-CGUGAGCUU-5′, also in 5′→3′ geschrieben 5′-UUC GAG UGC-3′. Die tRNA-Anticodons sind komplementär zu den Codons: 3′-AAG-5′, 3′-CUC-5′, 3′-ACG-5′. Peptid: Phe – Glu – Cys.',
    context: 'Wie beim Startcodon im Skript: Codon 5′-AUG-3′ ↔ Anticodon 3′-UAC-5′.'
  },
  'pbs-x8': {
    model:
      'Eine mögliche Lösung: 5′-AUG GCU GUU CAA CUU UCU AAU UAA-3′\n(Met – Ala – Val – Gln – Leu – Ser – Asn – Stopp)\nAndere Codons sind ebenfalls richtig, z. B. GCC/GCA/GCG für Ala, GUC/GUA/GUG für Val, CAG für Gln, CUC/CUA/CUG/UUA/UUG für Leu, UCC/UCA/UCG/AGU/AGC für Ser, AAC für Asn, UAG/UGA als Stopp.',
    keyPoints: ['beginnt mit AUG', 'je ein passendes Codon pro Aminosäure (Code-Sonne)', 'endet mit einem Stoppcodon (UAA, UAG oder UGA)'],
    explanation: 'Weil der Code redundant ist, gibt es mehrere richtige Lösungen. Prüfe jedes deiner Codons mit der Code-Sonne.'
  },
  'pbs-x9': {
    model:
      'mRNA 1: 5′-UGU UGU GCU UCU GUU UGU-3′ → codogener DNA-Strang: 3′-ACA ACA CGA AGA CAA ACA-5′\nmRNA 2: 5′-UGC UGC GCC AGC GUC UGC-3′ → codogener DNA-Strang: 3′-ACG ACG CGG TCG CAG ACG-5′',
    keyPoints: ['zuerst passende mRNA-Codons wählen (Cys: UGU/UGC …)', 'dann komplementär in DNA umschreiben', 'in der DNA T statt U', 'zwei verschiedene Varianten'],
    explanation: 'Rückwärts arbeiten: Aminosäure → mögliches Codon (Code-Sonne) → komplementäre DNA-Basen. Weil fast jede Aminosäure mehrere Codons hat, gibt es mehrere Lösungen.'
  },
  'pbs-x10': {
    correct: [0],
    explanation: 'UGG codiert Tryptophan (Trp). UGU/UGC = Cystein, GGx = Glycin, UGA = Stopp.'
  },

  'pbs-l1': {
    correct: [0],
    explanation: 'Translation („Übersetzung“) ist die Übertragung der mRNA-Basensequenz in die Aminosäuresequenz eines Polypeptids an den Ribosomen. Der genetische Code ist die Übersetzungsvorschrift.'
  },
  'pbs-l2': {
    gaps: [['Aminosäure'], ['Anticodon'], ['Codon']],
    explanation: 'Jede tRNA transportiert eine bestimmte Aminosäure zum Ribosom. Ihr Anticodon ist komplementär zu einem Codon der mRNA – so kommt immer die passende Aminosäure an die richtige Stelle.'
  },
  'pbs-l3': {
    correct: [0],
    explanation: 'Das Startcodon AUG codiert für Methionin. Deshalb beginnen alle neu gebildeten Polypeptide mit Methionin.'
  },
  'pbs-l4': {
    correct: [0],
    explanation: 'Am Stoppcodon (UAA, UAG oder UGA) endet die Synthese. Die Polypeptidkette wird freigesetzt und die ribosomalen Untereinheiten trennen sich.'
  },
  'pbs-l5': {
    correct: [0],
    explanation: 'Ein Ribosom besteht aus einer kleinen und einer großen ribosomalen Untereinheit, die sich zur Translation an der mRNA zusammenlagern.'
  },
  'pbs-l6': {
    correct: [0],
    explanation: 'Die mRNA wird in 5′→3′-Richtung abgelesen; die Polypeptidkette wächst dabei Aminosäure für Aminosäure.'
  },

  'pbs-a1': {
    correct: [0],
    explanation: 'Essentielle (lebensnotwendige) Aminosäuren braucht der Organismus, kann sie aber nicht aus elementaren Bestandteilen aufbauen. Fehlen sie in der Nahrung, kann er auf Dauer nicht überleben.'
  },
  'pbs-a2': {
    correct: [0, 2, 4, 6],
    explanation: 'Essentiell sind Isoleucin, Leucin, Lysin, Methionin, Phenylalanin, Threonin, Tryptophan und Valin. Alanin, Glycin, Serin und Prolin sind nicht-essentiell.'
  },
  'pbs-a3': {
    correct: [0, 1],
    explanation: 'Arginin und Histidin sind semi-essentiell: für Heranwachsende oder während der Genesung essentiell. Methionin ist immer essentiell, Cystein nicht-essentiell.'
  },
  'pbs-a4': {
    correct: [0],
    explanation: 'Für den Menschen gelten 8 Aminosäuren als essentiell: Isoleucin, Leucin, Lysin, Methionin, Phenylalanin, Threonin, Tryptophan und Valin.'
  },
  'pbs-a5': {
    model:
      'Drei davon genügen:\n• Isoleucin – Muskelaufbau – Cashewkerne, Erdnüsse, Linsen, Erbsen, Rindfleisch, Hühnchen, Garnelen, Käse\n• Leucin – Muskelaufbau – Erdnüsse, Mandeln, Sojabohnen, Erbsen, Käse, Thunfisch, Hühnerbrust, Rinderleber\n• Lysin – Binde- und Muskelgewebeerhalt – Bohnen, Orangen, Mandarinen, Sellerie\n• Methionin – Aufbau von Körpereiweißen, vorbeugend gegen Harnwegsinfekte – Paranüsse, Fisch, Leber, Eier\n• Phenylalanin – unterstützt Bildung weißer und roter Blutkörperchen sowie Nierenfunktion – Soja, Schweinefleisch, Lachs, Eier, Kürbiskerne, Kuhmilch\n• Threonin – Umwandlung in Glycin (beruhigt Nerven), Knochenaufbau, Bildung von Antikörpern – Papaya, Karotten, Blattspinat\n• Tryptophan – Körper stellt daraus Serotonin (Glückshormon) und Melatonin (Schlafhormon) her, wichtig für die Leberfunktion – Karotten, Tomaten, Bananen, Spinat\n• Valin – reguliert Blutzucker, transportiert Botenstoffe zum Gehirn, stärkt das Immunsystem – Dinkelmehl, Haferflocken, Thunfisch, Hefe, Eier, Käse, Hühnchen',
    keyPoints: ['drei essentielle Aminosäuren', 'je eine Eigenschaft', 'je mindestens ein Vorkommen'],
    explanation: 'Du darfst dir laut Lehrkraft drei aussuchen – lerne am besten immer dieselben drei.',
    context: 'Tipp: Leucin und Isoleucin haben dieselbe Eigenschaft (Muskelaufbau) – leicht zu merken.'
  },
  'pbs-a6': {
    correct: [0],
    explanation: 'Notiert ist: 0,8 g Eiweiß pro 1 kg Körpergewicht.'
  }
};
