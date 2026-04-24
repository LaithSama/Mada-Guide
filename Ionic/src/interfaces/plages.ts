export interface Plage {
  id?: number;
  name: string;
  region: string;
  description: string;
  fullDescription: string;
  rating: number;
  image: string;
  price: number;
  waterTemp: number;
  bestSeason: string;
  safety: string;
  activities: string[];
  amenities: string[];
}
