export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'approach'
  | 'news'
  | 'contact';

export interface ArticleItem {
  id: string;
  category: string;
  title: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface WeeklyHourItem {
  day: string;
  hours: string;
  open: boolean;
}
