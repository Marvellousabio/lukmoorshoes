
export interface Product {
  id: string;
  name: string;
  price: number;
  currency: string;
  category: string;
  description: string;
  craftsmanship: string;
  images: string[];
  sizes: number[];
  stock: number;
  leatherType: 'Full Grain' | 'Suede' | 'Patent' | 'Calfskin';
  construction: 'Goodyear Welted' | 'Blake Stitch';
}

export interface CartItem extends Product {
  selectedSize: number;
  quantity: number;
  engraving?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  image?: string;
  videoUrl?: string;
  location: string;
}
