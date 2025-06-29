import { Request, Response } from 'express';
import { ArticleService } from '../services/articleService';

export class ArticleController {
    /**
     * Get featured articles for homepage
     */
    static async getFeaturedArticles(req: Request, res: Response) {
        try {
            const limit = parseInt(req.query.limit as string) || 3;
            const articles = await ArticleService.getFeaturedArticles(limit);
            return res.json({ articles });
        } catch (error) {
            console.error('Get featured articles error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Get all articles
     */
    static async getAllArticles(req: Request, res: Response) {
        try {
            const articles = await ArticleService.getAllArticles();
            return res.json(articles);
        } catch (error) {
            console.error('Get articles error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Get article by slug
     */
    static async getArticleBySlug(req: Request, res: Response) {
        try {
            const { slug } = req.params;
            const article = await ArticleService.getArticleBySlug(slug);
            
            if (!article) {
                return res.status(404).json({ message: 'Article not found' });
            }

            return res.json(article);
        } catch (error) {
            console.error('Get article by slug error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Create a new article
     */
    static async createArticle(req: Request, res: Response) {
        try {
            const { title, slug, excerpt, full_content, image_url } = req.body;
            
            if (!title || !slug) {
                return res.status(400).json({ message: 'Title and slug are required' });
            }

            const article = await ArticleService.createArticle(title, slug, excerpt, full_content, image_url);
            return res.status(201).json(article);
        } catch (error) {
            console.error('Create article error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Update an article
     */
    static async updateArticle(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { title, slug, excerpt, full_content, image_url } = req.body;

            const article = await ArticleService.updateArticle(
                parseInt(id),
                title,
                slug,
                excerpt,
                full_content,
                image_url
            );
            
            if (!article) {
                return res.status(404).json({ message: 'Article not found' });
            }

            return res.json(article);
        } catch (error) {
            console.error('Update article error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Delete an article
     */
    static async deleteArticle(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const deleted = await ArticleService.deleteArticle(parseInt(id));
            
            if (!deleted) {
                return res.status(404).json({ message: 'Article not found' });
            }

            return res.json({ message: 'Article deleted successfully' });
        } catch (error) {
            console.error('Delete article error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Get homepage data (hero article, featured grid, latest articles, sidebar)
     */
    static async getHomepageData(req: Request, res: Response) {
        try {
            const homepageData = await ArticleService.getHomepageData();
            return res.json(homepageData);
        } catch (error) {
            console.error('Get homepage data error:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }
}
