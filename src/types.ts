export type Language = 'en' | 'ur' | 'sd';

export interface NewsItem {
  id: string;
  title: { en: string; ur: string; sd: string };
  category: { en: string; ur: string; sd: string };
  date: string;
  summary: { en: string; ur: string; sd: string };
  content: { en: string; ur: string; sd: string };
  featured?: boolean;
}

export interface ProjectItem {
  id: string;
  title: { en: string; ur: string; sd: string };
  category: 'veterans' | 'martyrs' | 'community' | 'medical' | 'humanitarian';
  categoryLabel: { en: string; ur: string; sd: string };
  image: string;
  description: { en: string; ur: string; sd: string };
  date: string;
  status: { en: string; ur: string; sd: string };
}

export interface GalleryImage {
  id: string;
  title: { en: string; ur: string; sd: string };
  category: 'events' | 'meetings' | 'welfare' | 'historical';
  categoryLabel: { en: string; ur: string; sd: string };
  url: string;
  caption: { en: string; ur: string; sd: string };
}
