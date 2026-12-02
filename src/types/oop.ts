export type LanguageChoice = 'cpp' | 'java';
export type ViewMode = 'visualizer' | 'revision' | 'compare' | 'quiz';

export type ConceptId =
  | 'class'
  | 'object'
  | 'encapsulation'
  | 'abstraction'
  | 'inheritance'
  | 'polymorphism'
  | 'data-binding'
  | 'message-passing';

export interface SimpleCodeExample {
  label: string;
  lines: string[];
}

export interface ConceptQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ConceptDefinition {
  id: ConceptId;
  number: string;
  title: string;
  shortTitle: string;
  keyMeaning: string;
  groupLabel: 'Core OOP Concepts' | 'Runtime & Design';
  bullets: string[];
  exampleSummary: string;
  code: {
    cpp?: SimpleCodeExample;
    java: SimpleCodeExample;
  };
  quiz: ConceptQuiz;
}
