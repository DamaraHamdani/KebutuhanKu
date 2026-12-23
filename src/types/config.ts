export interface ProductItem {
  id: number;
  sku: string;
  name: string;
  category: string;
  price: number;
  priceNote: string;
  unit: string;
  shortNote: string;
  description: string;
  highlights: string[];
  image: string;
  fallbackImage: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  fallbackImage: string;
}

export interface PillarItem {
  index: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  label: string;
  quote: string;
  author: string;
  role: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CartItem {
  product: ProductItem;
  quantity: number;
}
