import type { SolutionMap } from '../types';

/** Lösungen zu „Zusammenhänge & Praxisfälle“ – getrennt von den Aufgaben gespeichert. */
export const transferSolutions: SolutionMap = {
  'tr-z1': {
    pairs: [2, 3, 0, 1],
    explanation:
      'Komplementäre Basenpaarung (Skript 2) → die mRNA passt genau zum abgelesenen DNA-Strang (Skript 3). Replikation (Skript 3) → zwei genetisch identische Tochterzellen bei der Mitose (Skript 4). DNA-Verpackung zu Chromosomen (Skript 2) → in der Prophase kondensieren die Chromosomen (Skript 4). Mikrovilli (Aktinfilamente) und Kinozilien (Mikrotubuli) haben ein Gerüst aus Proteinen (Skript 1) → Aktin und Tubulin sind Zytoskelett-Proteine (Skript 3).'
  },
  'tr-z2': {
    correct: [0],
    explanation:
      'Bei der Replikation wird die komplette Erbinformation vor der Zellteilung verdoppelt. Ein Fehler würde dauerhaft in den Bauplan eingehen und an alle Tochterzellen weitergegeben. Ein Transkriptionsfehler betrifft dagegen nur eine kurzlebige mRNA.'
  },
  'tr-z3': {
    model:
      '1. Das Gen für Kollagen liegt als DNA-Abschnitt im Zellkern.\n2. Transkription: Die RNA-Polymerase schreibt das Gen im Zellkern in eine mRNA um.\n3. Die mRNA verlässt den Zellkern durch die Kernporen.\n4. Translation: An den Ribosomen wird die mRNA Codon für Codon abgelesen; tRNAs bringen die passenden Aminosäuren → Aminosäurekette.\n5. Das Protein wird (im ER/Golgi) weiterverarbeitet und an seinen Zielort transportiert.\n6. Kollagen wirkt in der Hornhaut als Bau- und Gerüststoff.',
    keyPoints: ['Gen/DNA im Zellkern', 'Transkription → mRNA', 'Translation an den Ribosomen → Aminosäurekette', 'Kollagen = Bau-/Gerüststoff der Hornhaut'],
    explanation: 'Grobe Übersicht genügt: DNA → mRNA → Protein. Das ist genau der „gesamte Ablauf“ aus der Infografik in Skript 3.'
  },
  'tr-z4': {
    pairs: [2, 3, 0, 1],
    explanation:
      'Replikation und Transkription: im Zellkern. Translation: an den Ribosomen im Zellplasma. Proteine für die Sekretion: an Ribosomen am rauen ER. Erneuerung des Hornhautepithels: von den Stammzellen der Basalschicht aus.'
  },
  'tr-z5': {
    pairs: [2, 3, 0, 1],
    explanation:
      'Urothel: Die Oberfläche schilfert ab, deshalb teilen sich die untersten Zellen laufend (Skript 1). Hornhautverletzung: schnelle Heilung durch hohe Zellteilungsrate (Skript 4). Alte/geschädigte Hornhautzellen: Apoptose erhält die Transparenz (Skript 4). Zellen, die nicht sterben und sich unendlich teilen: Krebszellen (Notiz Skript 4).'
  },
  'tr-z6': {
    correct: [0, 1, 2],
    explanation:
      'Richtig: Replikationsfehler verändern den dauerhaften Bauplan und können z. B. Krebs begünstigen (Skript 3, Aufgabe 6). Apoptose schützt vor Tumorentstehung (Skript 4). Krebszellen sterben nicht und teilen sich unendlich oft (Notiz Skript 4). Falsch: Ein Transkriptionsfehler betrifft nur eine kurzlebige mRNA und ist meist wenig problematisch.'
  },
  'tr-z7': {
    correct: [0],
    explanation: 'In der Anaphase werden die Schwesterchromatiden getrennt – die Chromatiden sind laut Glossar die Spalthälften des Chromosoms, verbunden am Centromer.'
  },
  'tr-z8': {
    order: [1, 3, 4, 2, 0],
    explanation:
      'Nukleotid (Baustein der DNA) → Gen (Abschnitt auf der DNA aus vielen Nukleotiden) → Chromosom (verpackte DNA mit vielen Genen) → Zelle (enthält im Zellkern die Chromosomen) → Epithelgewebe (Verband vieler Zellen).'
  },
  'tr-z9': {
    pairs: [2, 3, 1, 0],
    explanation:
      'Die Basensequenz der mRNA wird in Codons (Tripletts) übersetzt. Das Startcodon AUG legt den Beginn fest und codiert Methionin. Das Anticodon der tRNA bindet komplementär an das Codon. Die Reihenfolge der Aminosäuren bestimmt das Protein und damit seine Aufgabe.'
  },
  'tr-f1': {
    correct: [0, 1, 2],
    explanation:
      'Das Hornhautepithel hat eine hohe Zellteilungsrate und erneuert sich ständig (Stammzellen in der Basalschicht). Durch Mitose entstehen neue, genetisch identische Zellen – kleine Verletzungen, z. B. durch Kontaktlinsen, heilen deshalb schnell. Falsch ist die letzte Aussage: Epithel hat keine eigenen Blutgefäße (avaskulär) und wird durch Diffusion versorgt.'
  },
  'tr-f2': {
    correct: [0],
    explanation: 'Die oberflächlichen Zellen des Hornhaut- und Bindehautepithels besitzen Mikroplicae: faltenförmige Erhebungen, die die Benetzung unterstützen und den Flüssigkeitsfilm stabilisieren.'
  },
  'tr-f3': {
    correct: [0],
    explanation: 'Die Meibom-Drüsen sind im Skript das Beispiel für holokrine Sekretion: Die ganze Zelle geht zugrunde und wird mit dem Sekret ausgestoßen. Die Tränendrüse arbeitet dagegen merokrin.'
  },
  'tr-f4': {
    correct: [0],
    explanation: 'Mehrere Schichten + oberste Zellen platt + keine Hornschicht = mehrschichtiges unverhorntes Plattenepithel. Das ist genau das Beispiel „Hornhautepithel“ aus dem Namensbaukasten.'
  },
  'tr-f5': {
    model:
      'Die Tränenflüssigkeit enthält Tränenfilmproteine wie Lysozym, Lactoferrin und Immunglobuline. Diese Proteine haben eine Schutzfunktion: Sie schützen die Augenoberfläche vor Bakterien und anderen Krankheitserregern.\nGebildet wird die Tränenflüssigkeit von der Tränendrüse. Sie ist eine exokrine Drüse (Sekret gelangt über Ausführungsgänge an die Oberfläche) und gibt ihr Sekret merokrin ab (die Zelle bleibt dabei unverändert).',
    keyPoints: ['Tränenfilmproteine: Lysozym, Lactoferrin, Immunglobuline', 'Schutzfunktion gegen Bakterien/Krankheitserreger', 'Tränendrüse = exokrine Drüse', 'merokrine Sekretion'],
    explanation: 'Hier verbindest du Skript 3 (Aufgaben der Proteine) mit Skript 1 (Drüsenepithel).'
  },
  'tr-f6': {
    correct: [0],
    explanation: 'Mehrere Schichten, oberste Zellen hochprismatisch, viele Becherzellen im Fornix conjunctivae: Das ist die Sonderform „mehrschichtig hochprismatisches Epithel“ der Bindehaut.'
  },
  'tr-f7': {
    correct: [0],
    explanation: 'Licht wird von den Stäbchen und Zapfen aufgenommen – Sinneszellen des Sinnesepithels der Netzhaut. Das Pigmentepithel ist ein Deckepithel.'
  },
  'tr-f8': {
    correct: [0],
    explanation: 'Transkription = Umschreiben einzelner Gene in RNA (z. B. mRNA) als Grundlage der Proteinbiosynthese. Replikation = Verdopplung der gesamten Erbinformation vor der Zellteilung.'
  },
  'tr-f9': {
    correct: [0],
    explanation: 'Enzyme gehören zur Aufgabe „Steuerung, Regelung“. Bezug zur Augenoptik im Skript: Enzyme regulieren den Stoffwechsel in der Augenlinse, z. B. Antioxidantien-Enzyme zum Schutz vor altersbedingten Veränderungen.'
  },
  'tr-f10': {
    model:
      'Im Hornhautepithel teilen sich die Zellen sehr häufig (hohe Zellteilungsrate, Stammzellen in der Basalschicht). So werden ständig neue Zellen gebildet.\nGleichzeitig entfernt die Apoptose (programmierter, kontrollierter Zelltod) alte oder geschädigte Zellen – geordnet und ohne Entzündung.\nDurch dieses Gleichgewicht (Gewebehomöostase) bleiben Transparenz und Funktion der Hornhaut erhalten.',
    keyPoints: ['Zellteilung ersetzt Zellen (hohe Teilungsrate, Basalschicht)', 'Apoptose entfernt alte/geschädigte Zellen', 'ohne Entzündung', 'Gleichgewicht → Transparenz bleibt erhalten'],
    explanation: 'Zellteilung und Apoptose sind Gegenspieler, die zusammen das Gewebe im Gleichgewicht halten.'
  },
  'tr-f11': {
    correct: [0],
    explanation: 'Cytosin = Guanin = 22 % → G + C = 44 %. Für A + T bleiben 56 %, also Thymin = 28 % (und Adenin = 28 %).'
  },
  'tr-f12': {
    correct: [0],
    explanation: 'Augenbewegungen werden durch die Muskelproteine Aktin und Myosin in den äußeren Augenmuskeln ermöglicht. Auch der Ziliarmuskel enthält kontraktile Proteine.'
  }
};
