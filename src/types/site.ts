export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'approach'
  | 'news'
  | 'calm-space'
  | 'contact';

export type AmbientLayerId = 'none' | 'rain' | 'breeze' | 'harmony';

export interface SanctuaryAudioState {
  isPlaying: boolean;
  volume: number;
  ambientVolume: number;
  currentTime: number;
  duration: number;
  loop: boolean;
  ambientLayer: AmbientLayerId;
  timerMinutes: number | null;
  timerRemainingSec: number | null;
}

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
