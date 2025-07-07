import { PrismaClient } from '@prisma/client';
import { ArticleRepository, HomepageData } from './articles.repository';
import { CreateArticleDTO, UpdateArticleDTO, ArticleQueryDTO, ArticleResponseDTO, PaginatedArticlesResponseDTO } from './articles.dto';
import { toArticleResponse, toPaginatedArticlesResponse, toLegacyArticleFormat } from './articles.mapper';

export class ArticleService {
  private articleRepository: ArticleRepository;

  constructor(prisma: PrismaClient) {
    this.articleRepository = new ArticleRepository(prisma);
  }

  /**
   * Create a new article
   */
  async createArticle(data: CreateArticleDTO): Promise<ArticleResponseDTO> {
    const article = await this.articleRepository.create(data);
    return toArticleResponse(article);
  }

  /**
   * Get articles with pagination and filtering
   */
  async getArticles(query: ArticleQueryDTO): Promise<PaginatedArticlesResponseDTO> {
    const result = await this.articleRepository.findMany(query);
    return toPaginatedArticlesResponse(result.articles, result.pagination);
  }

  /**
   * Get a single article by ID
   */
  async getArticleById(id: number): Promise<ArticleResponseDTO | null> {
    const article = await this.articleRepository.findById(id);
    return article ? toArticleResponse(article) : null;
  }

  /**
   * Get a single article by slug
   */
  async getArticleBySlug(slug: string): Promise<ArticleResponseDTO | null> {
    const article = await this.articleRepository.findBySlug(slug);
    return article ? toArticleResponse(article) : null;
  }

  /**
   * Update an article
   */
  async updateArticle(id: number, data: UpdateArticleDTO, userId: number, userRole: string): Promise<ArticleResponseDTO | null> {
    // Check if article exists
    const existingArticle = await this.articleRepository.findById(id);
    if (!existingArticle) {
      throw new Error('Article not found');
    }

    // Check authorization
    if (existingArticle.author.id !== userId && userRole !== 'ADMIN') {
      throw new Error('Not authorized to update this article');
    }

    const article = await this.articleRepository.update(id, data);
    return article ? toArticleResponse(article) : null;
  }

  /**
   * Soft delete an article
   */
  async deleteArticle(id: number, userId: number, userRole: string): Promise<boolean> {
    // Check if article exists
    const existingArticle = await this.articleRepository.findById(id);
    if (!existingArticle) {
      throw new Error('Article not found');
    }

    // Check authorization
    if (existingArticle.author.id !== userId && userRole !== 'ADMIN') {
      throw new Error('Not authorized to delete this article');
    }

    return this.articleRepository.softDelete(id);
  }

  /**
   * Get published articles only
   */
  async getPublishedArticles(query: Omit<ArticleQueryDTO, 'status'>): Promise<PaginatedArticlesResponseDTO> {
    const result = await this.articleRepository.findPublished(query);
    return toPaginatedArticlesResponse(result.articles, result.pagination);
  }

  /**
   * Get articles by author
   */
  async getArticlesByAuthor(authorId: number, query: ArticleQueryDTO): Promise<PaginatedArticlesResponseDTO> {
    const result = await this.articleRepository.findByAuthor(authorId, query);
    return toPaginatedArticlesResponse(result.articles, result.pagination);
  }

  /**
   * Get homepage data for magazine-style layout
   */
  async getHomepageData(): Promise<HomepageData> {
    return this.articleRepository.getHomepageData();
  }

  // Legacy compatibility methods for existing SQL-based implementation

  /**
   * Get featured articles (legacy compatibility)
   */
  async getFeaturedArticles(limit: number = 3): Promise<any[]> {
    const result = await this.articleRepository.findPublished({
      page: 1,
      limit
    });
    
    return result.articles.map(article => ({
      id: article.id,
      title: article.title,
      slug: article.slug,
      excerpt: article.content.substring(0, 200) + '...',
      imageUrl: article.mainImageUrl || 'https://placehold.co/400x300/667eea/ffffff?text=Article'
    }));
  }

  /**
   * Get articles with pagination and optional category filter (legacy compatibility)
   */
  async getArticlesPaginated(
    page: number = 1,
    limit: number = 12,
    categorySlug?: string
  ): Promise<{ articles: any[]; pagination: any }> {
    // Note: Category filtering not implemented in current schema
    // Would need to add category relations to Article model
    
    const result = await this.articleRepository.findPublished({
      page,
      limit
    });

    return {
      articles: result.articles.map(toLegacyArticleFormat),
      pagination: result.pagination
    };
  }

  /**
   * Get all articles (legacy compatibility)
   */
  async getAllArticles(): Promise<any[]> {
    const result = await this.articleRepository.findMany({
      page: 1,
      limit: 1000 // Large limit to get "all"
    });
    
    return result.articles.map(toLegacyArticleFormat);
  }

  /**
   * Legacy create method
   */
  async createLegacyArticle(
    title: string,
    slug: string,
    excerpt?: string,
    full_content?: string,
    image_url?: string
  ): Promise<any> {
    // This would need an authorId - for now, use a default or throw error
    throw new Error('Legacy create method requires migration to new DTO-based approach');
  }

  /**
   * Legacy update method
   */
  async updateLegacyArticle(
    id: number,
    title?: string,
    slug?: string,
    excerpt?: string,
    full_content?: string,
    image_url?: string
  ): Promise<any> {
    const updateData: UpdateArticleDTO = {};
    
    if (title !== undefined) updateData.title = title;
    if (full_content !== undefined) updateData.content = full_content;
    if (image_url !== undefined) updateData.mainImageUrl = image_url;
    
    const article = await this.articleRepository.update(id, updateData);
    return article ? toLegacyArticleFormat(article) : null;
  }
}
