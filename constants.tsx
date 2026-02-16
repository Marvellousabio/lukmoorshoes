
import { Product, Review, BlogPost } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'The Lagos Loafer',
    price: 185000,
    currency: 'NGN',
    category: 'Loafers',
    description: 'A masterpiece of versatility, the Lagos Loafer blends classic penny loafer architecture with modern Nigerian flair.',
    craftsmanship: 'Hand-burnished Italian calfskin, Goodyear Welted construction for a lifetime of wear.',
    images: [
      'https://picsum.photos/seed/shoe1/800/1000',
      'https://picsum.photos/seed/shoe1side/800/1000',
      'https://picsum.photos/seed/shoe1sole/800/1000',
      'https://picsum.photos/seed/shoe1heel/800/1000'
    ],
    sizes: [40, 41, 42, 43, 44, 45, 46],
    stock: 3,
    leatherType: 'Calfskin',
    construction: 'Goodyear Welted'
  },
  {
    id: '2',
    name: 'The Eko Oxford',
    price: 210000,
    currency: 'NGN',
    category: 'Oxfords',
    description: 'The ultimate wedding and black-tie companion. Sharp, sleek, and uncompromisingly elegant.',
    craftsmanship: 'Premium patent leather with a high-shine finish. Blake Stitch construction for flexibility.',
    images: [
      'https://picsum.photos/seed/shoe2/800/1000',
      'https://picsum.photos/seed/shoe2side/800/1000',
      'https://picsum.photos/seed/shoe2sole/800/1000',
      'https://picsum.photos/seed/shoe2heel/800/1000'
    ],
    sizes: [41, 42, 43, 44],
    stock: 5,
    leatherType: 'Patent',
    construction: 'Blake Stitch'
  },
  {
    id: '3',
    name: 'Suede Monk Strap',
    price: 195000,
    currency: 'NGN',
    category: 'Monk Straps',
    description: 'Double buckle sophistication in buttery soft chocolate suede.',
    craftsmanship: 'Hand-selected suede from local Nigerian tanneries. Soft leather lining for all-day comfort.',
    images: [
      'https://picsum.photos/seed/shoe3/800/1000',
      'https://picsum.photos/seed/shoe3side/800/1000',
      'https://picsum.photos/seed/shoe3sole/800/1000',
      'https://picsum.photos/seed/shoe3heel/800/1000'
    ],
    sizes: [42, 43, 44, 45],
    stock: 2,
    leatherType: 'Suede',
    construction: 'Goodyear Welted'
  },
  {
    id: '4',
    name: 'The Heritage Chelsea',
    price: 240000,
    currency: 'NGN',
    category: 'Boots',
    description: 'A rugged yet refined boot designed for the modern gentleman who demands durability without sacrificing style.',
    craftsmanship: 'Full-grain pull-up leather that develops a unique patina over time.',
    images: [
      'https://picsum.photos/seed/boot4/800/1000',
      'https://picsum.photos/seed/boot4side/800/1000',
      'https://picsum.photos/seed/boot4sole/800/1000',
      'https://picsum.photos/seed/boot4heel/800/1000'
    ],
    sizes: [40, 41, 42, 43, 44, 45],
    stock: 1,
    leatherType: 'Full Grain',
    construction: 'Goodyear Welted'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    userName: 'Chidi Okonkwo',
    rating: 5,
    comment: "The craftsmanship is better than many Italian brands I own. Truly world-class from Lagos.",
    location: "Lagos, Nigeria",
    image: 'https://picsum.photos/seed/user1/100/100'
  },
  {
    id: 'r2',
    userName: 'James Miller',
    rating: 5,
    comment: "Shipping to London was incredibly fast. The bespoke fit is perfect.",
    location: "London, UK",
    videoUrl: '#'
  },
  {
    id: 'r3',
    userName: 'Adeola Johnson',
    rating: 4,
    comment: "Stunning shoes. Only feedback is a wider range of suede colors!",
    location: "Abuja, Nigeria"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'How to Maintain Suede in the Rainy Season',
    excerpt: 'Lagos rains can be unforgiving. Here is how to keep your Lukmoore suedes pristine.',
    content: 'Lorem ipsum dolor sit amet...',
    image: 'https://picsum.photos/seed/blog1/800/400',
    date: 'Oct 12, 2024',
    author: 'Chief Artisan'
  },
  {
    id: 'b2',
    title: 'The Art of the Goodyear Welt',
    excerpt: 'Why this 150-year-old construction method is still the gold standard of luxury.',
    content: 'Lorem ipsum dolor sit amet...',
    image: 'https://picsum.photos/seed/blog2/800/400',
    date: 'Sep 28, 2024',
    author: 'Production Head'
  }
];
