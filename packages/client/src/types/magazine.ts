// Shared TypeScript interfaces for the magazine-style homepage

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image_url: string;
  category?: Category;
  authorName?: string;
  createdAt: string;
  is_featured_main?: boolean;
  is_featured_grid?: boolean;
  status: 'draft' | 'published' | 'archived';
}

export interface HomepageData {
  heroArticle: Article | null;
  featuredGridArticles: Article[];
  latestArticles: Article[];
  sidebarArticles: Article[];
}

export interface ArticlesResponse {
  articles: Article[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface HeroProps {
  article: Article;
}

export interface ArticleCardProps {
  article: Article;
  layout?: 'vertical' | 'horizontal';
}

export interface FeaturedArticlesGridProps {
  articles: Article[];
}

export interface ArticleListProps {
  articles: Article[];
}

export interface SidebarProps {
  articles: Article[];
}
