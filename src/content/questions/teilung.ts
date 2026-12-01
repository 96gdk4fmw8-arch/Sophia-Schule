import type { Question } from '../types';
import { src } from '../sources';

/** Thema: Zellteilung & Apoptose (Skript 4, eine Seite) */
export const teilungQuestions: Question[] = [
  /* ---------- Überblick ---------- */
  {
    id: 'zt-u1',
    topic: 'zt-ueberblick',
    type: 'mc',
    difficulty: 1,
    important: true,
    multi: false,
    prompt: 'Was ist die Zellteilung (Mitose)?',
    options: [
      'Ein geordneter Prozess zur Bildung zweier genetisch identischer Tochterzellen',
      'Ein programmierter, kontrollierter Zelltod',
      'Die Bildung von Keimzellen mit halbem Chromosomensatz',
      'Das Umschreiben eines Gens in mRNA'
    ],
    source: src(4, 'Kasten „Überblick“', 1)
  },
  {
    id: 'zt-u2',
    topic: 'zt-ueberblick',
    type: 'mc',
    difficulty: 1,
    important: true,
    multi: false,
    prompt: 'Was ist die Apoptose?',
    options: [
      'Ein programmierter, kontrollierter Zelltod',
      'Ein unkontrollierter Zelltod durch Verletzung',
      'Die Teilung des Zellplasmas',
      'Die Neubildung der Kernhülle'
    ],
    source: src(4, 'Kasten „Überblick“', 1)
  },
  {
    id: 'zt-u3',
    topic: 'zt-ueberblick',
    type: 'lueckentext',
    difficulty: 2,
    important: true,
    prompt: 'Ergänzen Sie den Überblick.',
    text: 'Die Mitose bildet zwei genetisch {0} Tochterzellen und dient dem Wachstum, der Erneuerung und der {1} von Gewebe. Die Apoptose entfernt überzählige, gealterte oder {2} Zellen und erhält die {3}.',
    bank: ['identische', 'Regeneration', 'geschädigte', 'Gewebehomöostase', 'verschiedene', 'Zellkerne'],
    source: src(4, 'Kasten „Überblick“', 1)
  },
  {
    id: 'zt-u4',
    topic: 'zt-ueberblick',
    type: 'mc',
    difficulty: 2,
    important: true,
    multi: false,
    prompt: 'Was zeichnet Krebszellen laut der Notiz im Skript aus?',
    options: [
      'Sie sterben nicht, sondern teilen sich unendlich oft und vermehren sich.',
      'Sie teilen sich überhaupt nicht mehr.',
      'Sie sterben besonders schnell durch Apoptose.',
      'Sie besitzen keine DNA.'
    ],
    source: src(4, 'Kasten „Überblick“ (handschriftliche Notiz)', 1)
  },

  /* ---------- Mitose ---------- */
  {
    id: 'zt-m1',
    topic: 'zt-mitose',
    type: 'reihenfolge',
    difficulty: 1,
    important: true,
    prompt: 'Bringen Sie die Phasen der Mitose in die richtige Reihenfolge (inklusive des Abschlusses).',
    items: ['Anaphase', 'Telophase', 'Prophase', 'Zytokinese', 'Metaphase'],
    topLabel: 'Beginn',
    bottomLabel: 'Ende',
    source: src(4, 'Kasten „Die Mitose – Kernteilung in 4 Phasen“', 1)
  },
  {
    id: 'zt-m2',
    topic: 'zt-mitose',
    type: 'zuordnen',
    difficulty: 2,
    important: true,
    prompt: 'Ordnen Sie jeder Mitosephase die passenden Vorgänge zu.',
    left: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'],
    right: [
      'Trennung der Schwesterchromatiden, Transport zu den Zellpolen',
      'Neubildung der Kernhüllen, Chromosomen entspiralisieren',
      'Chromosomen kondensieren, Kernhülle löst sich auf, Spindelapparat bildet sich',
      'Chromosomen ordnen sich in der Äquatorialebene an, Spindelfasern heften am Centromer an'
    ],
    leftLabel: 'Phase',
    rightLabel: 'Vorgänge',
    source: src(4, 'Kasten „Die Mitose – Kernteilung in 4 Phasen“', 1)
  },
  {
    id: 'zt-m3',
    topic: 'zt-mitose',
    type: 'beschriften',
    difficulty: 2,
    important: true,
    prompt: 'Die Abbildung zeigt vier Stadien der Mitose (nicht in richtiger Reihenfolge). Benennen Sie jedes Stadium.',
    figure: 'mitose',
    markers: 4,
    labels: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase', 'Interphase'],
    source: src(4, 'Kasten „Die Mitose – Kernteilung in 4 Phasen“', 1)
  },
  {
    id: 'zt-m4',
    topic: 'zt-mitose',
    type: 'mc',
    difficulty: 2,
    important: true,
    multi: false,
    prompt: 'In welcher Phase werden die Schwesterchromatiden getrennt und zu den Zellpolen transportiert?',
    options: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'],
    source: src(4, 'Kasten „Die Mitose – Kernteilung in 4 Phasen“', 1)
  },
  {
    id: 'zt-m5',
    topic: 'zt-mitose',
    type: 'mc',
    difficulty: 2,
    important: true,
    multi: false,
    prompt: 'In welcher Phase ordnen sich die Chromosomen in der Äquatorialebene an?',
    options: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'],
    source: src(4, 'Kasten „Die Mitose – Kernteilung in 4 Phasen“', 1)
  },
  {
    id: 'zt-m6',
    topic: 'zt-mitose',
    type: 'mc',
    difficulty: 2,
    important: true,
    multi: true,
    prompt: 'Was geschieht in der Prophase? (Mehrere Antworten möglich)',
    options: ['Chromosomen kondensieren', 'Kernhülle löst sich auf', 'Spindelapparat bildet sich', 'Neubildung der Kernhüllen', 'Chromosomen entspiralisieren'],
    source: src(4, 'Kasten „Die Mitose – Kernteilung in 4 Phasen“', 1)
  },
  {
    id: 'zt-m7',
    topic: 'zt-mitose',
    type: 'reihenfolge',
    difficulty: 3,
    important: true,
    prompt: 'Bringen Sie die Vorgänge der Mitose in die richtige zeitliche Reihenfolge.',
    items: [
      'Neubildung der Kernhüllen',
      'Chromosomen kondensieren',
      'Zytokinese → zwei Tochterzellen',
      'Trennung der Schwesterchromatiden',
      'Chromosomen ordnen sich in der Äquatorialebene an',
      'Transport der Chromatiden zu den Zellpolen'
    ],
    source: src(4, 'Kasten „Die Mitose – Kernteilung in 4 Phasen“', 1)
  },
  {
    id: 'zt-m8',
    topic: 'zt-mitose',
    type: 'mc',
    difficulty: 2,
    multi: false,
    prompt: 'Wo heften die Spindelfasern in der Metaphase am Chromosom an?',
    options: ['Am Centromer', 'Am Chromosomenarm', 'An der Kernhülle', 'Am Ribosom'],
    source: src(4, 'Kasten „Die Mitose – Kernteilung in 4 Phasen“', 1)
  },

  /* ---------- Vergleich & Bedeutung ---------- */
  {
    id: 'zt-v1',
    topic: 'zt-vergleich',
    type: 'zuordnen',
    difficulty: 2,
    important: true,
    prompt: 'Zellteilung vs. Apoptose – Ziel und Ergebnis: Ordnen Sie zu.',
    left: ['Ziel der Zellteilung', 'Ziel der Apoptose', 'Ergebnis der Zellteilung', 'Ergebnis der Apoptose'],
    right: ['Abbau der Zelle ohne Entzündung', 'Vermehrung, Erneuerung', 'Zwei identische Tochterzellen', 'Gezielter Zelltod, „Aufräumen“'],
    source: src(4, 'Kasten „Zellteilung vs. Apoptose – Vergleich“', 1)
  },
  {
    id: 'zt-v2',
    topic: 'zt-vergleich',
    type: 'zuordnen',
    difficulty: 2,
    important: true,
    prompt: 'Zellteilung vs. Apoptose – Bedeutung und Ablauf: Ordnen Sie zu.',
    left: ['Bedeutung der Zellteilung', 'Bedeutung der Apoptose', 'Ablauf der Zellteilung', 'Ablauf der Apoptose'],
    right: [
      'Aktivierung von Enzymen (Caspasen), geordneter Abbau',
      'Wachstum, Wundheilung, Gewebeerneuerung',
      'DNA-Verdopplung, Mitose, Zytokinese',
      'Qualitätskontrolle, Gewebshomöostase, Schutz vor Tumorentstehung'
    ],
    source: src(4, 'Kasten „Zellteilung vs. Apoptose – Vergleich“', 1)
  },
  {
    id: 'zt-v3',
    topic: 'zt-vergleich',
    type: 'mc',
    difficulty: 2,
    important: true,
    multi: true,
    prompt: 'Wofür ist die Apoptose im Organismus wichtig? (Mehrere Antworten möglich)',
    options: [
      'Entfernung geschädigter oder fehlerhafter Zellen',
      'Wachstum in der Kindheit',
      'Formbildung in der Entwicklung, z. B. Trennung der Finger',
      'Vermeidung unkontrollierter Zellvermehrung (Tumorschutz)',
      'Wundheilung durch neue Zellen'
    ],
    source: src(4, 'Kasten „Bedeutung im Organismus“', 1)
  },
  {
    id: 'zt-v4',
    topic: 'zt-vergleich',
    type: 'mc',
    difficulty: 2,
    important: true,
    multi: true,
    prompt: 'Wofür ist die Zellteilung im Organismus wichtig? (Mehrere Antworten möglich)',
    options: [
      'Wachstum, z. B. in der Kindheit',
      'Erneuerung von Geweben, z. B. Haut, Darm, Hornhaut',
      'Trennung der Finger in der Entwicklung',
      'Wundheilung',
      'Schutz vor Tumorentstehung'
    ],
    source: src(4, 'Kasten „Bedeutung im Organismus“', 1)
  },
  {
    id: 'zt-v5',
    topic: 'zt-vergleich',
    type: 'freitext',
    difficulty: 3,
    important: true,
    prompt: 'Vergleichen Sie Zellteilung (Mitose) und Apoptose hinsichtlich Ziel, Ergebnis und Bedeutung für den Körper.',
    source: src(4, 'Kasten „Zellteilung vs. Apoptose – Vergleich“', 1)
  },
  {
    id: 'zt-v6',
    topic: 'zt-vergleich',
    type: 'mc',
    difficulty: 2,
    important: true,
    multi: false,
    prompt: 'Welche Aussage über das Ergebnis der Apoptose ist richtig?',
    options: [
      'Die Zelle wird abgebaut, ohne dass eine Entzündung entsteht.',
      'Es entstehen zwei identische Tochterzellen.',
      'Die Zelle platzt und löst eine Entzündung aus.',
      'Die DNA der Zelle wird verdoppelt.'
    ],
    source: src(4, 'Kasten „Zellteilung vs. Apoptose – Vergleich“', 1)
  },

  /* ---------- Augenoptik ---------- */
  {
    id: 'zt-a1',
    topic: 'zt-auge',
    type: 'mc',
    difficulty: 1,
    important: true,
    multi: false,
    prompt: 'Warum heilen kleine Verletzungen des Hornhautepithels (z. B. durch Kontaktlinsen) meist schnell?',
    options: [
      'Weil das Hornhautepithel eine hohe Zellteilungsrate hat und sich ständig erneuert',
      'Weil die Hornhaut viele eigene Blutgefäße hat',
      'Weil Hornhautzellen nie absterben',
      'Weil die Apoptose neue Zellen bildet'
    ],
    source: src(4, 'Kasten „Relevanz in der Augenoptik“', 1)
  },
  {
    id: 'zt-a2',
    topic: 'zt-auge',
    type: 'mc',
    difficulty: 2,
    important: true,
    multi: false,
    prompt: 'Wo im Hornhautepithel befinden sich laut Abbildung die Stammzellen?',
    options: ['In der Basalschicht', 'In der obersten, flachen Zellschicht', 'Im Tränenfilm', 'In der Bindehaut'],
    source: src(4, 'Kasten „Relevanz in der Augenoptik“', 1)
  },
  {
    id: 'zt-a3',
    topic: 'zt-auge',
    type: 'mc',
    difficulty: 2,
    important: true,
    multi: false,
    prompt: 'Welche Rolle spielt die Apoptose an der Hornhaut?',
    options: [
      'Sie entfernt alte oder geschädigte Zellen und erhält so Transparenz und Funktion der Hornhaut.',
      'Sie lässt die Hornhaut wachsen.',
      'Sie bildet Kollagen für die Hornhaut.',
      'Sie spielt an der Hornhaut keine Rolle.'
    ],
    source: src(4, 'Kasten „Relevanz in der Augenoptik“', 1)
  }
];
