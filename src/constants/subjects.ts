// Define Subject type locally to avoid import issues
export type Subject =
  | 'Nederlands'
  | 'Wiskunde'
  | 'Biologie'
  | 'Geschiedenis'
  | 'Aardrijkskunde'
  | 'Engels'
  | 'Scheikunde'
  | 'Natuurkunde'
  | 'Frans'
  | 'Duits'
  | 'Economie'
  | 'Tekenen'
  | 'Muziek'
  | 'Lichamelijke Opvoeding'
  | 'Filosofie';

export interface SubjectInfo {
  name: Subject;
  icon: string;
  color: string;
  bgColor: string;
  description: string;
}

export const SUBJECTS: SubjectInfo[] = [
  {
    name: 'Wiskunde',
    icon: '🔢',
    color: 'math-blue',
    bgColor: 'bg-math-blue',
    description: 'Algebra, Geometrie, Rekenen',
  },
  {
    name: 'Nederlands',
    icon: '📖',
    color: 'dutch-orange',
    bgColor: 'bg-dutch-orange',
    description: 'Taal, Literatuur, Spelling',
  },
  {
    name: 'Engels',
    icon: '🇬🇧',
    color: 'english-indigo',
    bgColor: 'bg-english-indigo',
    description: 'Grammar, Vocabulary, Reading',
  },
  {
    name: 'Biologie',
    icon: '🧬',
    color: 'biology-green',
    bgColor: 'bg-biology-green',
    description: 'Cellen, Ecosystemen, Lichaam',
  },
  {
    name: 'Geschiedenis',
    icon: '🏛️',
    color: 'history-amber',
    bgColor: 'bg-history-amber',
    description: 'Tijdvakken, Gebeurtenissen, Cultuur',
  },
  {
    name: 'Aardrijkskunde',
    icon: '🌍',
    color: 'geography-teal',
    bgColor: 'bg-geography-teal',
    description: 'Landen, Klimaat, Topografie',
  },
  {
    name: 'Scheikunde',
    icon: '⚗️',
    color: 'chemistry-rose',
    bgColor: 'bg-chemistry-rose',
    description: 'Moleculen, Reacties, Atomen',
  },
  {
    name: 'Natuurkunde',
    icon: '⚡',
    color: 'physics-sky',
    bgColor: 'bg-physics-sky',
    description: 'Krachten, Energie, Elektriciteit',
  },
  {
    name: 'Frans',
    icon: '🇫🇷',
    color: 'french-purple',
    bgColor: 'bg-french-purple',
    description: 'Grammaire, Vocabulaire, Culture',
  },
  {
    name: 'Duits',
    icon: '🇩🇪',
    color: 'german-violet',
    bgColor: 'bg-german-violet',
    description: 'Grammatik, Wortschatz, Kultur',
  },
  {
    name: 'Economie',
    icon: '💰',
    color: 'economy-emerald',
    bgColor: 'bg-economy-emerald',
    description: 'Markt, Geld, Handel',
  },
  {
    name: 'Tekenen',
    icon: '🎨',
    color: 'art-pink',
    bgColor: 'bg-art-pink',
    description: 'Kunst, Technieken, Kunstgeschiedenis',
  },
  {
    name: 'Muziek',
    icon: '🎵',
    color: 'music-fuchsia',
    bgColor: 'bg-music-fuchsia',
    description: 'Noten, Ritme, Muziekgeschiedenis',
  },
  {
    name: 'Lichamelijke Opvoeding',
    icon: '⚽',
    color: 'pe-lime',
    bgColor: 'bg-pe-lime',
    description: 'Sport, Gezondheid, Bewegen',
  },
  {
    name: 'Filosofie',
    icon: '🤔',
    color: 'philosophy-slate',
    bgColor: 'bg-philosophy-slate',
    description: 'Denkers, Ethiek, Logica',
  },
];

export const getSubjectInfo = (subject: Subject): SubjectInfo => {
  return SUBJECTS.find((s) => s.name === subject) || SUBJECTS[0];
};
