
export interface Message {
  role: 'user' | 'model';
  text: string;
  groundingLinks?: Array<{ uri: string; title: string }>;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface AcademicStage {
  title: string;
  age: string;
  description: string;
  image: string;
}
