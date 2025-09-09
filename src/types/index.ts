export interface Product {
  id: string;
  name: string;
  algorithm: string;
  price: number;
  image: string;
  description?: string;
  hashRate?: string;
  powerConsumption?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface Benefit {
  title: string;
  description: string;
  icon: string;
}
