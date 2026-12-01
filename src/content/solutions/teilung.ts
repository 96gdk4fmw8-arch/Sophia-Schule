import type { SolutionMap } from '../types';

/** Lösungen zu Thema Zellteilung & Apoptose – getrennt von den Aufgaben gespeichert. */
export const teilungSolutions: SolutionMap = {
  'zt-u1': {
    correct: [0],
    explanation: 'Die Zellteilung (Mitose) ist ein geordneter Prozess zur Bildung zweier genetisch identischer Tochterzellen → für Wachstum, Erneuerung und Regeneration von Gewebe.',
    context: 'Die Keimzellbildung heißt dagegen Meiose (Glossar Skript 2).'
  },
  'zt-u2': {
    correct: [0],
    explanation: 'Apoptose ist der programmierte, kontrollierte Zelltod. Sie entfernt überzählige, gealterte oder geschädigte Zellen und erhält die Gewebehomöostase.'
  },
  'zt-u3': {
    gaps: [['identische'], ['Regeneration'], ['geschädigte'], ['Gewebehomöostase', 'Gewebshomöostase', 'Gewebeshomöostase', 'Homöostase']],
    explanation: 'Mitose: zwei genetisch identische Tochterzellen → Wachstum, Erneuerung, Regeneration. Apoptose: entfernt überzählige, gealterte oder geschädigte Zellen → erhält die Gewebehomöostase (das Gleichgewicht im Gewebe).'
  },
  'zt-u4': {
    correct: [0],
    explanation: 'Notiz im Skript: Krebszellen sind Zellen, die nicht sterben, sondern sich unendlich oft teilen und vermehren.',
    context: 'Deshalb ist die Apoptose ein Schutz vor Tumorentstehung: Sie verhindert unkontrollierte Zellvermehrung.'
  },
  'zt-m1': {
    order: [2, 4, 0, 1, 3],
    explanation: 'Prophase → Metaphase → Anaphase → Telophase, anschließend Zytokinese (Teilung des Zellplasmas) → zwei Tochterzellen.',
    context: 'Merksatz: „PMAT“ – Pro, Meta, Ana, Telo.'
  },
  'zt-m2': {
    pairs: [2, 3, 0, 1],
    explanation:
      'Prophase: Chromosomen kondensieren, Kernhülle löst sich auf, Spindelapparat bildet sich. Metaphase: Chromosomen in der Äquatorialebene, Spindelfasern am Centromer. Anaphase: Trennung der Schwesterchromatiden, Transport zu den Polen. Telophase: neue Kernhüllen, Chromosomen entspiralisieren, danach Zytokinese.'
  },
  'zt-m3': {
    pairs: [1, 3, 0, 2],
    explanation:
      'Bild 1: Chromosomen in einer Linie in der Mitte → Metaphase. Bild 2: zwei neue Zellkerne, Zelle schnürt sich ein → Telophase. Bild 3: kondensierte Chromosomen, Spindel bildet sich → Prophase. Bild 4: Chromatiden wandern zu den Polen → Anaphase.',
    context: 'Die Interphase (Zellzyklus) ist im Skript durchgestrichen und gehört nicht zu den 4 Mitosephasen.'
  },
  'zt-m4': {
    correct: [2],
    explanation: 'In der Anaphase werden die Schwesterchromatiden getrennt und zu den Zellpolen transportiert.',
    context: 'Die Chromatiden sind die Spalthälften des Chromosoms (Glossar Skript 2).'
  },
  'zt-m5': {
    correct: [1],
    explanation: 'In der Metaphase ordnen sich die Chromosomen in der Äquatorialebene an; die Spindelfasern heften am Centromer an.'
  },
  'zt-m6': {
    correct: [0, 1, 2],
    explanation: 'Prophase: Chromosomen kondensieren, Kernhülle löst sich auf, Spindelapparat bildet sich. Neubildung der Kernhüllen und Entspiralisieren passieren erst in der Telophase.'
  },
  'zt-m7': {
    order: [1, 4, 3, 5, 0, 2],
    explanation:
      'Chromosomen kondensieren (Prophase) → ordnen sich in der Äquatorialebene an (Metaphase) → Trennung der Schwesterchromatiden → Transport zu den Polen (Anaphase) → Neubildung der Kernhüllen (Telophase) → Zytokinese → zwei Tochterzellen.'
  },
  'zt-m8': {
    correct: [0],
    explanation: 'Die Spindelfasern heften am Centromer an – der Stelle, die die beiden Chromatiden verbindet.',
    context: 'Das Centromer kennst du aus dem Chromosomen-Bild im Glossar von Skript 2.'
  },
  'zt-v1': {
    pairs: [1, 3, 2, 0],
    explanation: 'Zellteilung: Ziel Vermehrung/Erneuerung, Ergebnis zwei identische Tochterzellen. Apoptose: Ziel gezielter Zelltod („Aufräumen“), Ergebnis Abbau der Zelle ohne Entzündung.'
  },
  'zt-v2': {
    pairs: [1, 3, 2, 0],
    explanation:
      'Zellteilung: Bedeutung Wachstum, Wundheilung, Gewebeerneuerung; Ablauf DNA-Verdopplung, Mitose, Zytokinese. Apoptose: Bedeutung Qualitätskontrolle, Gewebshomöostase, Schutz vor Tumorentstehung; Ablauf Aktivierung von Enzymen (Caspasen), geordneter Abbau.',
    context: 'Die DNA-Verdopplung vor der Mitose ist die Replikation aus Skript 3.'
  },
  'zt-v3': {
    correct: [0, 2, 3],
    explanation: 'Apoptose ist wichtig für die Entfernung geschädigter/fehlerhafter Zellen, die Formbildung in der Entwicklung (z. B. Trennung der Finger) und die Vermeidung unkontrollierter Zellvermehrung (Tumorschutz). Wachstum und Wundheilung sind Aufgaben der Zellteilung.'
  },
  'zt-v4': {
    correct: [0, 1, 3],
    explanation: 'Zellteilung ist wichtig für Wachstum (z. B. in der Kindheit), die Erneuerung von Geweben (Haut, Darm, Hornhaut) und die Wundheilung. Trennung der Finger und Tumorschutz sind Aufgaben der Apoptose.'
  },
  'zt-v5': {
    model:
      'Ziel: Zellteilung → Vermehrung und Erneuerung; Apoptose → gezielter Zelltod („Aufräumen“).\nErgebnis: Zellteilung → zwei identische Tochterzellen; Apoptose → Abbau der Zelle ohne Entzündung.\nBedeutung: Zellteilung → Wachstum, Wundheilung, Gewebeerneuerung (z. B. Haut, Darm, Hornhaut); Apoptose → Qualitätskontrolle, Gewebshomöostase, Schutz vor Tumorentstehung, Formbildung (Trennung der Finger).',
    keyPoints: ['Ziel beider Prozesse', 'Ergebnis beider Prozesse', 'Bedeutung beider Prozesse', 'Gegensatz: Vermehrung ↔ gezielter Abbau'],
    explanation: 'Beide Prozesse arbeiten zusammen: Die Zellteilung liefert neue Zellen, die Apoptose räumt alte oder geschädigte Zellen auf – so bleibt das Gewebe im Gleichgewicht.'
  },
  'zt-v6': {
    correct: [0],
    explanation: 'Bei der Apoptose wird die Zelle geordnet abgebaut – ohne Entzündung. Zwei identische Tochterzellen sind das Ergebnis der Zellteilung.'
  },
  'zt-a1': {
    correct: [0],
    explanation: 'Das Hornhautepithel hat eine hohe Zellteilungsrate → ständige Erneuerung und schnelle Heilung bei kleinen Verletzungen (z. B. durch Kontaktlinsen).',
    context: 'Das Hornhautepithel ist ein mehrschichtiges unverhorntes Plattenepithel (Skript 1).'
  },
  'zt-a2': {
    correct: [0],
    explanation: 'Laut Abbildung liegen die Stammzellen in der Basalschicht des Hornhautepithels. Von dort aus wird das Epithel ständig erneuert.',
    context: 'Beim mehrschichtigen Epithel berührt nur die unterste Zellschicht die Basalmembran (Skript 1).'
  },
  'zt-a3': {
    correct: [0],
    explanation: 'Die Apoptose entfernt alte oder geschädigte Zellen und erhält damit die Transparenz und Funktion der Hornhaut.'
  }
};
