import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import MarkdownRenderer from '../../components/MarkdownRenderer/MarkdownRenderer';
import styles from './ArticlePage.module.css';

interface Article {
    id: number;
    title: string;
    slug: string;
    excerpt?: string;
    full_content?: string;
    image_url?: string;
    created_at: string;
}

const ArticlePage: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const [article, setArticle] = useState<Article | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (slug) {
            fetchArticle(slug);
        }
    }, [slug]);

    const fetchArticle = async (articleSlug: string) => {
        try {
            setLoading(true);
            const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/articles/${articleSlug}`);
            
            if (!response.ok) {
                throw new Error('Article not found');
            }
            
            const articleData = await response.json();
            setArticle(articleData);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className={styles.loading}>
                <div className="skeleton" style={{ height: '300px', marginBottom: '2rem' }} />
                <div className="skeleton" style={{ height: '60px', marginBottom: '1rem' }} />
                <div className="skeleton" style={{ height: '200px' }} />
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.error}>
                <h1>Article Not Found</h1>
                <p>{error}</p>
                <Link to="/articles" className={styles.backLink}>
                    ← Back to Articles
                </Link>
            </div>
        );
    }

    if (!article) {
        return (
            <div className={styles.error}>
                <h1>Article Not Found</h1>
                <Link to="/articles" className={styles.backLink}>
                    ← Back to Articles
                </Link>
            </div>
        );
    }

    return (
        <div className={styles.articlePage}>
            <header className={styles.articleHeader}>
                <nav className={styles.breadcrumb}>
                    <Link to="/">Home</Link>
                    <span>→</span>
                    <Link to="/articles">Articles</Link>
                    <span>→</span>
                    <span>{article.title}</span>
                </nav>
            </header>

            <article className={styles.article}>
                {article.image_url && (
                    <div className={styles.articleImageContainer}>
                        <img 
                            src={article.image_url} 
                            alt={article.title}
                            className={styles.articleImage}
                            onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.style.display = 'none';
                            }}
                        />
                    </div>
                )}

                <div className={styles.articleContent}>
                    <h1 className={styles.articleTitle}>{article.title}</h1>
                    
                    <div className={styles.articleMeta}>
                        <span className={styles.publishDate}>
                            Published on {formatDate(article.created_at)}
                        </span>
                    </div>

                    {article.excerpt && (
                        <div className={styles.articleExcerpt}>
                            {article.excerpt}
                        </div>
                    )}

                    <div className={styles.articleBody}>
                        {article.full_content ? (
                            <MarkdownRenderer>{article.full_content}</MarkdownRenderer>
                        ) : (
                            <p>This article content is being prepared. Please check back soon!</p>
                        )}
                    </div>
                </div>
            </article>

            <footer className={styles.articleFooter}>
                <Link to="/articles" className={styles.backLink}>
                    ← Back to Articles
                </Link>
            </footer>
        </div>
    );
};

export default ArticlePage;
