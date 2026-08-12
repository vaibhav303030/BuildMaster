export interface Flat {
  id: number;
  title: string;
  location: string;
  image: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  price: number;
  category: string;
  description: string;
  features: string[];
  imageGallery: string[];
}

export interface Project {
  id: number;
  title: string;
  category: string;
  status: string;
  image: string;
  description: string;
  year: number;
  duration: string;
}
