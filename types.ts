export interface Post {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  summary?: string;
  content: string;
  heroImage?: string;
  status: 'draft' | 'published';
  seoTitle?: string;
  seoDescription?: string;
  tags?: string;
  categoryId: string;
  category: Category;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface Trend {
  id: string;
  topic: string;
  keyword: string;
  category: string;
  trendLevel: number;
  suggestedTitle?: string;
  createdAt: string;
}

export interface RSSSource {
  id: string;
  name: string;
  url: string;
  category?: string;
}

export interface RSSItem {
  title: string;
  link: string;
  content: string;
  contentSnippet: string;
  pubDate: string;
}
