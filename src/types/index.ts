// Types for Zupra Landing Page

export interface PriceItem {
  type: 'Hatchback' | 'Sedán' | 'SUV' | 'Oversize';
  price: number;
  originalPrice: number;
  featured?: boolean;
}

export interface Review {
  id: string;
  name: string;
  initials: string;
  avatarColor: 'cl' | 'rc' | 'sb';
  date: string;
  rating: number;
  text: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}
