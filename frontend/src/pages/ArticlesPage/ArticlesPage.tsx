import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ArticleCard from '../../components/cards/ArticleCard';
import Hero from '../../components/ui/Hero';
import styles from './ArticlesPage.module.css';

interface Article {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    image_url: string;
    created_at: string;
}

const ArticlesPage: React.FC = () => {
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchArticles();
    }, []);

    const fetchArticles = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/articles`);
            
            if (!response.ok) {
                throw new Error('Failed to fetch articles');
            }
            
            const articlesData = await response.json();
            setArticles(articlesData);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    };

    const transformArticleForCard = (article: Article) => ({
        id: article.id,
        title: article.title,
        slug: article.slug,
        excerpt: article.excerpt || 'Discover more about this topic...',
        imageUrl: article.image_url || 'https://placehold.co/400x300/764ba2/ffffff?text=Article'
    });

    if (loading) {
        return (
            <div className={styles.articlesPage}>
                <Hero 
                    title="Discover Our Stories"
                    subtitle="Explore articles about Skopje's culture, history, and lifestyle"
                    imageUrl="https://placehold.co/1200x400/764ba2/ffffff?text=Stories+and+Articles"
                />
                <div className={styles.loadingGrid}>
                    {[...Array(6)].map((_, index) => (
                        <div key={index} className="skeleton" style={{ height: '400px', borderRadius: '12px' }} />
                    ))}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.articlesPage}>
                <Hero 
                    title="Discover Our Stories"
                    subtitle="Explore articles about Skopje's culture, history, and lifestyle"
                    imageUrl="https://placehold.co/1200x400/764ba2/ffffff?text=Stories+and+Articles"
                />
                <div className={styles.error}>
                    <h2>Error Loading Articles</h2>
                    <p>{error}</p>
                    <button onClick={fetchArticles} className={styles.retryButton}>
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.articlesPage}>
            <Hero 
                title="Discover Our Stories"
                subtitle="Explore articles about Skopje's culture, history, and lifestyle"
                imageUrl="https://placehold.co/1200x400/764ba2/ffffff?text=Stories+and+Articles"
            />

            <div className={styles.container}>
                <header className={styles.pageHeader}>
                    <nav className={styles.breadcrumb}>
                        <Link to="/">Home</Link>
                        <span>→</span>
                        <span>Articles</span>
                    </nav>
                    <h1 className={styles.pageTitle}>All Articles</h1>
                    <p className={styles.pageDescription}>
                        Explore our collection of stories, guides, and insights about Skopje
                    </p>
                </header>

                {articles.length === 0 ? (
                    <div className={styles.emptyState}>
                        <h2>No Articles Yet</h2>
                        <p>Check back soon for new stories and articles!</p>
                        <Link to="/" className={styles.homeLink}>
                            ← Back to Home
                        </Link>
                    </div>
                ) : (
                    <div className={styles.articlesGrid}>
                        {articles.map((article) => (
                            <ArticleCard 
                                key={article.id} 
                                article={transformArticleForCard(article)} 
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ArticlesPage;
