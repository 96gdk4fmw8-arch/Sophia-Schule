import type { Question } from '../types';
import { multi, src } from '../sources';

/** Thema: Zusammenhänge & Praxisfälle (skriptübergreifend) */
export const transferQuestions: Question[] = [
  /* ---------- Zusammenhänge ---------- */
  {
    id: 'tr-z1',
    topic: 'tr-zusammen',
    type: 'zusammenhang',
    difficulty: 3,
    transfer: true,
    prompt: 'Verbinden Sie Inhalte aus verschiedenen Skripten: Was folgt woraus?',
    causes: [
      'Basen paaren sich nur komplementär (A–T bzw. A–U, G–C).',
      'Vor der Zellteilung wird die gesamte DNA verdoppelt (Replikation).',
      'Die DNA wird für die Zellteilung stark verpackt.',
      'Mikrovilli und Kinozilien besitzen ein Gerüst aus Proteinen.'
    ],
    effects: [
      'In der Prophase kondensieren die Chromosomen und werden sichtbar.',
      'Aktin und Tubulin sind Beispiele für Gerüst-Proteine (Zytoskelett).',
      'Bei der Transkription entsteht eine mRNA, die genau zum abgelesenen DNA-Strang passt.',
      'Die Mitose liefert zwei genetisch identische Tochterzellen.'
    ],
    causeLabel: 'Grundlage',
    effectLabel: 'Folge / Verbindung',
    source: multi(src(2, 'Kap. 2.3 / Verpackung der DNA', 7, 9), src(3, 'Kap. 2.1 Transkription / Aufgabe 4', 4, 6), src(4, 'Die Mitose', 1), src(1, '2.1 – Gibt es eine Besonderheit?', 6))
  },
  {
    id: 'tr-z2',
    topic: 'tr-zusammen',
    type: 'mc',
    difficulty: 2,
    transfer: true,
    multi: false,
    prompt: 'Warum muss die Replikation besonders genau sein, die Transkription dagegen nicht?',
    options: [
      'Weil bei der Replikation die komplette Erbinformation für die Tochterzellen verdoppelt wird – ein Fehler würde an alle Tochterzellen weitergegeben.',
      'Weil bei der Transkription gar keine Basenpaarung stattfindet.',
      'Weil die Replikation an den Ribosomen stattfindet.',
      'Weil bei der Transkription Proteine statt RNA entstehen.'
    ],
    source: multi(src(3, 'Aufgabe 6', 7), src(4, 'Zellteilung vs. Apoptose – Vergleich', 1))
  },
  {
    id: 'tr-z3',
    topic: 'tr-zusammen',
    type: 'freitext',
    difficulty: 3,
    transfer: true,
    prompt:
      'Die Hornhaut besteht größtenteils aus dem Protein Kollagen. Beschreiben Sie in groben Schritten den Weg von der Erbinformation im Zellkern bis zum fertigen Kollagen.',
    source: src(3, 'Kap. 1 Bau-, Gerüststoffe / Kap. 2 Übersicht', 1, 2, 8)
  },
  {
    id: 'tr-z4',
    topic: 'tr-zusammen',
    type: 'zuordnen',
    difficulty: 2,
    transfer: true,
    prompt: 'Wo findet es statt? Ordnen Sie zu.',
    left: ['Replikation und Transkription', 'Translation', 'Bildung von Proteinen, die nach außen abgegeben werden', 'Ständige Erneuerung des Hornhautepithels'],
    right: ['An Ribosomen am rauen ER', 'Von den Stammzellen der Basalschicht aus', 'Zellkern', 'An den Ribosomen im Zellplasma'],
    source: multi(src(3, 'Kap. 2 Übersicht / Aufgabe 4', 2, 6), src(4, 'Relevanz in der Augenoptik', 1))
  },
  {
    id: 'tr-z5',
    topic: 'tr-zusammen',
    type: 'zusammenhang',
    difficulty: 2,
    transfer: true,
    prompt: 'Zellteilung und Zelltod im Gewebe: Ordnen Sie jeder Situation die passende Folge zu.',
    causes: [
      'Die Oberfläche des Urothels schilfert ständig ab.',
      'Das Hornhautepithel wird durch eine Kontaktlinse leicht verletzt.',
      'In der Hornhaut sammeln sich alte oder geschädigte Zellen an.',
      'Zellen sterben nicht mehr ab und teilen sich unendlich oft.'
    ],
    effects: [
      'Sie werden durch Apoptose entfernt – Transparenz und Funktion bleiben erhalten.',
      'Es kommt zu unkontrollierter Zellvermehrung (Krebszellen).',
      'Die untersten Zellen teilen sich laufend und ersetzen die Oberfläche.',
      'Die Verletzung heilt dank hoher Zellteilungsrate schnell.'
    ],
    causeLabel: 'Situation',
    effectLabel: 'Folge',
    source: multi(src(1, 'Sonderformen', 7), src(4, 'Überblick / Relevanz in der Augenoptik', 1))
  },
  {
    id: 'tr-z6',
    topic: 'tr-zusammen',
    type: 'mc',
    difficulty: 3,
    transfer: true,
    multi: true,
    prompt: 'Krebs im Zusammenhang: Welche Aussagen lassen sich mit den Skripten begründen? (Mehrere Antworten möglich)',
    options: [
      'Ein Fehler bei der Replikation verändert den dauerhaften Bauplan und kann z. B. Krebs begünstigen.',
      'Die Apoptose schützt vor Tumorentstehung, indem sie unkontrollierte Zellvermehrung vermeidet.',
      'Krebszellen sterben nicht, sondern teilen sich unendlich oft.',
      'Ein einzelner Fehler bei der Transkription führt immer zu Krebs.'
    ],
    source: multi(src(3, 'Aufgabe 6', 7), src(4, 'Überblick / Bedeutung im Organismus', 1))
  },
  {
    id: 'tr-z7',
    topic: 'tr-zusammen',
    type: 'mc',
    difficulty: 2,
    transfer: true,
    multi: false,
    prompt: 'Welche Struktur aus Skript 2 wird in der Anaphase der Mitose getrennt?',
    options: ['Die Chromatiden (Spalthälften des Chromosoms)', 'Die beiden DNA-Einzelstränge', 'Die Nukleotide', 'Die Histone'],
    source: multi(src(2, 'Glossar', 2), src(4, 'Die Mitose', 1))
  },
  {
    id: 'tr-z8',
    topic: 'tr-zusammen',
    type: 'reihenfolge',
    difficulty: 2,
    transfer: true,
    prompt: 'Von der Erbinformation zum Gewebe: Bringen Sie die Begriffe in eine sinnvolle Reihenfolge – vom Kleinsten zum Größten.',
    items: ['Epithelgewebe', 'Nukleotid', 'Zelle', 'Gen (DNA-Abschnitt)', 'Chromosom'],
    topLabel: 'kleinste Einheit',
    bottomLabel: 'größte Einheit',
    source: multi(src(1, 'II. Histologie – Übersicht', 2), src(2, 'Glossar / Kap. 1 Strukturebenen', 2, 3))
  },
  {
    id: 'tr-z9',
    topic: 'tr-zusammen',
    type: 'zusammenhang',
    difficulty: 3,
    transfer: true,
    prompt: 'Vom Baustein zur Funktion: Ordnen Sie zu.',
    causes: ['Basensequenz der mRNA', 'Startcodon AUG', 'Anticodon der tRNA', 'Reihenfolge der Aminosäuren'],
    effects: [
      'bestimmt, welches Protein mit welcher Aufgabe entsteht',
      'bindet komplementär an das passende Codon',
      'wird in Dreiergruppen (Codons) in Aminosäuren übersetzt',
      'legt den Beginn der Übersetzung fest (Methionin)'
    ],
    causeLabel: 'Baustein',
    effectLabel: 'Funktion',
    source: src(3, 'Kap. 2.2 und 2.3 Der genetische Code', 8, 13)
  },

  /* ---------- Fallbeispiele Augenoptik ---------- */
  {
    id: 'tr-f1',
    topic: 'tr-faelle',
    type: 'fall',
    difficulty: 2,
    transfer: true,
    mode: 'mc',
    multi: true,
    scenario:
      'Eine Kundin trägt seit Jahren Kontaktlinsen. Beim Einsetzen hat sie sich einen kleinen Kratzer am Hornhautepithel zugezogen. Sie fragt besorgt, ob das dauerhaft sichtbar bleibt.',
    prompt: 'Welche Aussagen aus den Skripten helfen Ihnen bei der Erklärung? (Mehrere Antworten möglich)',
    options: [
      'Das Hornhautepithel hat eine hohe Zellteilungsrate und erneuert sich ständig.',
      'In der Basalschicht liegen Stammzellen, von denen die Erneuerung ausgeht.',
      'Durch Mitose entstehen genetisch identische Tochterzellen, die die Lücke schließen.',
      'Die Hornhaut wird durch eigene Blutgefäße schnell repariert.'
    ],
    source: src(4, 'Kasten „Relevanz in der Augenoptik“', 1)
  },
  {
    id: 'tr-f2',
    topic: 'tr-faelle',
    type: 'fall',
    difficulty: 2,
    transfer: true,
    mode: 'mc',
    multi: false,
    scenario:
      'Ein Kunde fragt, warum sich der Tränenfilm überhaupt gleichmäßig auf der Hornhautoberfläche halten kann und nicht einfach abperlt.',
    prompt: 'Welche Oberflächendifferenzierung des Hornhautepithels spielt dabei laut Skript eine Rolle?',
    options: [
      'Mikroplicae – sie unterstützen die Benetzung und stabilisieren den Flüssigkeitsfilm',
      'Kinozilien – sie transportieren den Tränenfilm aktiv',
      'Crustae – sie bilden eine undurchlässige Barriere',
      'Mikrovilli – sie verbessern die Resorption der Tränen'
    ],
    source: src(1, '2.1 – Gibt es eine Besonderheit?', 6)
  },
  {
    id: 'tr-f3',
    topic: 'tr-faelle',
    type: 'fall',
    difficulty: 2,
    transfer: true,
    mode: 'mc',
    multi: false,
    scenario:
      'In der Berufsschule wird ein Bild der Lidranddrüsen gezeigt. Eine Mitschülerin fragt, wie die Meibom-Drüsen ihr Sekret eigentlich abgeben.',
    prompt: 'Wie lautet die richtige Antwort?',
    options: [
      'Holokrin: Die ganze Zelle geht zugrunde und wird mit dem Sekret ausgestoßen.',
      'Merokrin: Die Zelle bleibt nach der Abgabe unverändert.',
      'Apokrin: Nur ein Teil der Zelloberfläche schnürt sich ab.',
      'Endokrin: Das Sekret wird direkt ins Blut abgegeben.'
    ],
    source: src(1, '3. Drüsenepithel – Sekretbildung', 9)
  },
  {
    id: 'tr-f4',
    topic: 'tr-faelle',
    type: 'fall',
    difficulty: 2,
    transfer: true,
    mode: 'mc',
    multi: false,
    scenario:
      'Unter dem Mikroskop sehen Sie einen Schnitt durch die Hornhautvorderfläche: mehrere Zelllagen übereinander, die oberste Lage besteht aus flachen Zellen, eine Hornschicht fehlt.',
    prompt: 'Wie heißt dieses Epithel?',
    options: [
      'Mehrschichtiges unverhorntes Plattenepithel',
      'Mehrschichtiges verhorntes Plattenepithel',
      'Mehrreihiges Flimmerepithel',
      'Einschichtiges Plattenepithel'
    ],
    source: src(1, 'Der Namensbaukasten', 7)
  },
  {
    id: 'tr-f5',
    topic: 'tr-faelle',
    type: 'fall',
    difficulty: 3,
    transfer: true,
    mode: 'freitext',
    scenario:
      'Eine Kundin mit trockenen Augen fragt Sie: „Warum schützt meine Tränenflüssigkeit eigentlich vor Bakterien – und wo kommt sie her?“',
    prompt: 'Erklären Sie mithilfe der Skripte (Proteine + Drüsen), was Sie ihr antworten können.',
    source: multi(src(3, 'Kap. 1 – Schutzfunktion', 1), src(1, '3. Drüsenepithel', 9, 10))
  },
  {
    id: 'tr-f6',
    topic: 'tr-faelle',
    type: 'fall',
    difficulty: 2,
    transfer: true,
    mode: 'mc',
    multi: false,
    scenario:
      'Im Praktikum betrachten Sie ein Präparat der Bindehaut. Es zeigt mehrere Zellschichten, die obersten Zellen sind hoch und säulenförmig, dazwischen liegen viele Becherzellen – besonders im Fornix conjunctivae.',
    prompt: 'Um welches Epithel handelt es sich?',
    options: [
      'Mehrschichtig hochprismatisches Epithel',
      'Einschichtiges hochprismatisches Epithel',
      'Mehrschichtiges unverhorntes Plattenepithel',
      'Übergangsepithel (Urothel)'
    ],
    source: src(1, 'Sonderformen', 7)
  },
  {
    id: 'tr-f7',
    topic: 'tr-faelle',
    type: 'fall',
    difficulty: 1,
    transfer: true,
    mode: 'mc',
    multi: false,
    scenario: 'Ein Kunde interessiert sich für die Netzhaut und fragt, welche Zellen im Auge eigentlich das Licht aufnehmen.',
    prompt: 'Welche Antwort ist richtig?',
    options: [
      'Stäbchen und Zapfen – Sinneszellen des Sinnesepithels',
      'Das Pigmentepithel – ein Drüsenepithel',
      'Die Becherzellen der Bindehaut',
      'Das Hornhautendothel'
    ],
    source: src(1, '4. Sinnesepithel', 10)
  },
  {
    id: 'tr-f8',
    topic: 'tr-faelle',
    type: 'fall',
    difficulty: 2,
    transfer: true,
    mode: 'mc',
    multi: false,
    scenario: 'Eine Mitschülerin behauptet beim Lernen: „Bei der Transkription wird die DNA verdoppelt, damit sich die Zelle teilen kann.“',
    prompt: 'Wie korrigieren Sie sie?',
    options: [
      'Bei der Transkription wird nur ein Gen in RNA umgeschrieben; die Verdopplung der DNA vor der Zellteilung heißt Replikation.',
      'Die Aussage stimmt genau so.',
      'Bei der Transkription werden Proteine verdoppelt.',
      'Die DNA wird bei der Translation verdoppelt.'
    ],
    source: src(3, 'Aufgabe 4 – Vergleich Transkription/Replikation', 6)
  },
  {
    id: 'tr-f9',
    topic: 'tr-faelle',
    type: 'fall',
    difficulty: 2,
    transfer: true,
    mode: 'mc',
    multi: false,
    scenario:
      'Ein älterer Kunde liest, dass in seiner Augenlinse Enzyme arbeiten, die vor altersbedingten Veränderungen schützen. Er fragt, zu welcher „Proteinaufgabe“ das gehört.',
    prompt: 'Welche Aufgabe von Proteinen ist gemeint?',
    options: ['Steuerung, Regelung (Enzyme)', 'Bau-, Gerüststoffe', 'Transportvorgänge', 'Energiereserve'],
    source: src(3, 'Kap. 1 Aufgaben von Proteinen', 1)
  },
  {
    id: 'tr-f10',
    topic: 'tr-faelle',
    type: 'fall',
    difficulty: 3,
    transfer: true,
    mode: 'freitext',
    scenario: 'Eine Kollegin wundert sich: „Die Hornhaut erneuert sich ständig – warum bleibt sie trotzdem so klar?“',
    prompt: 'Erklären Sie das Zusammenspiel von Zellteilung und Apoptose an der Hornhaut.',
    source: src(4, 'Bedeutung im Organismus / Relevanz in der Augenoptik', 1)
  },
  {
    id: 'tr-f11',
    topic: 'tr-faelle',
    type: 'fall',
    difficulty: 2,
    transfer: true,
    mode: 'mc',
    multi: false,
    scenario:
      'Ein Labor untersucht die DNA aus Hornhautzellen. Ergebnis: 22 % der Basen sind Cytosin.',
    prompt: 'Wie hoch ist der Anteil an Thymin?',
    options: ['28 %', '22 %', '56 %', '44 %'],
    source: src(2, 'Chargaff-Regel', 7)
  },
  {
    id: 'tr-f12',
    topic: 'tr-faelle',
    type: 'fall',
    difficulty: 1,
    transfer: true,
    mode: 'mc',
    multi: false,
    scenario: 'Ein Kind fragt beim Sehtest neugierig, wie sich seine Augen eigentlich hin und her bewegen können.',
    prompt: 'Welche Proteine ermöglichen laut Skript die Bewegungen der Augenmuskeln (auch im Ziliarmuskel)?',
    options: ['Aktin und Myosin', 'Kollagen und Elastin', 'Hämoglobin und Albumin', 'Lysozym und Lactoferrin'],
    source: src(3, 'Kap. 1 – Bewegung', 1)
  }
];
