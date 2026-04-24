export interface Parc {
  id: number;
  name: string;
  location: string;
  description: string;
  fullDescription: string;
  difficulty: string;
  duration: string;
  price: number;
  maxGroup: number;
  image: string;
  highlights: string[];
  includes: string[];
}