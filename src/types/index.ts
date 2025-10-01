export type Character = {
  id: string;
  slug: string;
  name: string;
  type: 'Hero' | 'Villain' | 'Ally';
  imageUrl: string;
  imageHint: string;
  origin: string;
  powers: string[];
  appearances: string[];
};

export type TimelineEvent = {
  id: number;
  date: string;
  title: string;
  description: string;
  category: 'Comics' | 'Films' | 'TV Shows';
};

export type NewsArticle = {
  id: number;
  title: string;
  summary: string;
  source: string;
  date: string;
  imageUrl: string;
  imageHint: string;
};
