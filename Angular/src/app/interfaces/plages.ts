export interface Plage {
  id: number;
  name: string;
  region: string;
  description: string;
  fullDescription: string;
  image: string;
  price: number;
  rating: number;
  waterTemp: number;
  bestSeason: string;
  safety: string;
  activities: string[];
  amenities: string[];
}