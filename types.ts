
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'Development' | 'Video' | 'Marketing' | 'Management';
  priceRange: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  skills: string[];
  salary: string;
  postedAt: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface AIConcept {
  name: string;
  description: string;
  features: string[];
  techStack: string[];
  visualVibe: string;
}

export interface DemoProject {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  link: string;
}
