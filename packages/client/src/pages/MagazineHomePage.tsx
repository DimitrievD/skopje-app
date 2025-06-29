import React, { useState, useEffect } from 'react';
import { Article, Category, HomepageData } from '../types/magazine';
import HeroSection from '../components/ui/HeroSection';
import FeaturedArticlesGrid from '../components/ui/FeaturedArticlesGrid';
import ArticleList from '../components/ui/ArticleList';
import Sidebar from '../components/ui/Sidebar';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';

interface MagazineHomePageProps {
  className?: string;
}

const MagazineHomePage: React.FC<MagazineHomePageProps> = ({ className = '' }) => {
  const [homepageData, setHomepageData] = useState<HomepageData | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch homepage data and categories in parallel
        const [homepageResponse, categoriesResponse] = await Promise.all([
          fetch('/api/articles/homepage'),
          fetch('/api/categories')
        ]);

        if (!homepageResponse.ok) {
          throw new Error('Failed to fetch homepage data');
        }
        if (!categoriesResponse.ok) {
          throw new Error('Failed to fetch categories');
        }        const homepageData = await homepageResponse.json();
        const categoriesData = await categoriesResponse.json();

        setHomepageData(homepageData);
        setCategories(categoriesData.data || []);
      } catch (err) {
        console.error('Error fetching magazine homepage data:', err);
        setError(err instanceof Error ? err.message : 'Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <strong className="font-bold">Error:</strong>
          <span className="block sm:inline"> {error}</span>
        </div>
      </div>
    );
  }

  if (!homepageData) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-gray-600">
          No content available at the moment.
        </div>
      </div>
    );
  }

  return (
    <div className={`magazine-homepage ${className}`}>
      {/* Header with site logo and navigation */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900">
                YourSkopje
              </h1>
            </div>            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              {Array.isArray(categories) && categories.map((category) => (
                <a
                  key={category.id}
                  href={`/articles?category=${category.slug}`}
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                >
                  {category.name}
                </a>
              ))}
            </nav>

            {/* Search */}
            <div className="flex items-center">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <svg
                  className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      {homepageData.heroArticle && (
        <HeroSection article={homepageData.heroArticle} />
      )}      {/* Featured Articles Grid */}
      {homepageData.featuredGridArticles && homepageData.featuredGridArticles.length > 0 && (
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-8">Featured Stories</h2>
            <FeaturedArticlesGrid articles={homepageData.featuredGridArticles} />
          </div>
        </section>
      )}

      {/* Main Content Area */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">            {/* Main Articles List */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold mb-6">Latest Articles</h2>
              {homepageData.latestArticles && (
                <ArticleList articles={homepageData.latestArticles} />
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {homepageData.sidebarArticles && (
                <Sidebar articles={homepageData.sidebarArticles} />
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MagazineHomePage;
