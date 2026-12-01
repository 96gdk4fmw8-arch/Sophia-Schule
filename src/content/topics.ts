import type { Topic } from './types';

/** Didaktische Lernstruktur (Modus A). Reihenfolge = empfohlener Lernpfad. */
export const TOPICS: Topic[] = [
  {
    id: 'dna',
    title: 'Erbinformation: DNA & RNA',
    subtitle: 'Bausteine, Basenpaarung, Strukturebenen',
    scripts: [2],
    color: '#2563eb',
    icon: 'dna',
    subtopics: [
      { id: 'dna-grund', title: 'Grundbegriffe & Glossar' },
      { id: 'dna-bau', title: 'Nukleotide & Basen' },
      { id: 'dna-strang', title: 'Doppelstrang, Helix & Strukturebenen' },
      { id: 'dna-regeln', title: 'Komplementäre Stränge & Chargaff-Regel' },
      { id: 'dna-rna', title: 'RNA und ihre Aufgaben' }
    ]
  },
  {
    id: 'pbs',
    title: 'Von der DNA zum Protein',
    subtitle: 'Proteine, Transkription, genetischer Code',
    scripts: [3],
    color: '#7c3aed',
    icon: 'factory',
    subtopics: [
      { id: 'pbs-proteine', title: 'Aufgaben der Proteine' },
      { id: 'pbs-ueberblick', title: 'Proteinbiosynthese im Überblick' },
      { id: 'pbs-transkription', title: 'Transkription & Replikation' },
      { id: 'pbs-code', title: 'Der genetische Code' },
      { id: 'pbs-uebersetzen', title: 'Code-Sonne anwenden' },
      { id: 'pbs-translation', title: 'Translation (grob)' },
      { id: 'pbs-aminos', title: 'Aminosäuren' }
    ]
  },
  {
    id: 'teilung',
    title: 'Zellteilung & Apoptose',
    subtitle: 'Mitose, programmierter Zelltod, Hornhaut',
    scripts: [4],
    color: '#db2777',
    icon: 'split',
    subtopics: [
      { id: 'zt-ueberblick', title: 'Überblick: Mitose & Apoptose' },
      { id: 'zt-mitose', title: 'Die 4 Phasen der Mitose' },
      { id: 'zt-vergleich', title: 'Vergleich & Bedeutung im Körper' },
      { id: 'zt-auge', title: 'Relevanz in der Augenoptik' }
    ]
  },
  {
    id: 'gewebe',
    title: 'Vom Molekül zum Gewebe',
    subtitle: 'Organisationsebenen, Histologie, Grundgewebe',
    scripts: [1],
    color: '#ea580c',
    icon: 'layers',
    subtopics: [
      { id: 'geb-ebenen', title: 'Vom Molekül zum Lebewesen' },
      { id: 'geb-grund', title: 'Histologie & Grundgewebe' }
    ]
  },
  {
    id: 'epithel',
    title: 'Epithelgewebe',
    subtitle: 'Deckepithel, Drüsen, Sinnesepithel',
    scripts: [1],
    color: '#0d9488',
    icon: 'grid',
    subtopics: [
      { id: 'ep-merkmale', title: 'Merkmale & Funktionen' },
      { id: 'ep-klass', title: 'Deckepithel benennen (Klassifikation)' },
      { id: 'ep-oberfl', title: 'Oberflächendifferenzierungen' },
      { id: 'ep-druesen', title: 'Drüsenepithel' },
      { id: 'ep-sinnes', title: 'Sinnesepithel' }
    ]
  },
  {
    id: 'transfer',
    title: 'Zusammenhänge & Praxisfälle',
    subtitle: 'Skriptübergreifend denken – Fälle aus der Augenoptik',
    scripts: [1, 2, 3, 4],
    color: '#ca8a04',
    icon: 'link',
    subtopics: [
      { id: 'tr-zusammen', title: 'Zusammenhänge zwischen den Themen' },
      { id: 'tr-faelle', title: 'Fallbeispiele Augenoptik' }
    ]
  }
];

export const SUBTOPIC_INDEX: Record<string, { topicId: string; title: string }> = Object.fromEntries(
  TOPICS.flatMap((t) => t.subtopics.map((s) => [s.id, { topicId: t.id, title: s.title }]))
);

export function topicOf(subtopicId: string) {
  const entry = SUBTOPIC_INDEX[subtopicId];
  return TOPICS.find((t) => t.id === entry?.topicId);
}
