import React, { useState, useEffect, useCallback } from 'react';
import { Item, Category, Tag, FilterState, PaginationState } from '../../types/seeAndDo';
import { seeAndDoApi } from '../../services/seeAndDoApi';
import FilterSidebar from '../../components/FilterSidebar/FilterSidebar';
import SearchBar from '../../components/SearchBar/SearchBar';
import ItemGrid from '../../components/ItemGrid/ItemGrid';
import Pagination from '../../components/Pagination/Pagination';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

// Import new UX components
import { LoadingPage } from '../../components/ui/Loading';
import { ErrorDisplay } from '../../components/ui/ErrorDisplay';
import { useNotifications } from '../../components/notifications/NotificationSystem';

import styles from './SeeAndDoPage.module.css';

const SeeAndDoPage: React.FC = () => {
    const [items, setItems] = useState<Item[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [tags, setTags] = useState<Tag[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    
    const { addNotification } = useNotifications();
    
    const [filters, setFilters] = useState<FilterState>({
        category: '',
        tags: [],
        searchTerm: '',
        minRating: 0,
        maxPrice: 0,
        hasLocation: false,
        featured: false
    });

    const [pagination, setPagination] = useState<PaginationState>({
        currentPage: 1,
        totalPages: 1,
        total: 0,
        limit: 12
    });

    // Fetch initial data
    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                console.log('🚀 SeeAndDoPage: Starting to fetch initial data...');
                setLoading(true);
                
                console.log('📞 SeeAndDoPage: Calling getCategories()...');
                
                // Try to get categories, with fallback to default categories if API fails
                try {
                    const categoriesData = await seeAndDoApi.getCategories();
                    console.log('✅ SeeAndDoPage: Categories received:', categoriesData);
                    
                    // Ensure we have a valid array of categories
                    const normalizedCategories = Array.isArray(categoriesData) 
                        ? categoriesData 
                        : [];
                    
                    setCategories(normalizedCategories);
                } catch (categoryError) {
                    console.warn('⚠️ SeeAndDoPage: Failed to fetch categories, using fallback:', categoryError);
                    // Set default categories if API fails
                    const defaultCategories = [
                        { id: 1, name: 'Museums', slug: 'museums' },
                        { id: 2, name: 'Parks', slug: 'parks' },
                        { id: 3, name: 'Restaurants', slug: 'restaurants' },
                        { id: 4, name: 'Shopping', slug: 'shopping' },
                        { id: 5, name: 'Entertainment', slug: 'entertainment' },
                    ];
                    setCategories(defaultCategories);
                }
                
                console.log('📞 SeeAndDoPage: Calling getTags()...');
                
                // Try to get tags, with fallback to default tags if API fails
                try {
                    const tagsData = await seeAndDoApi.getTags(true, 20); // Get popular tags
                    console.log('✅ SeeAndDoPage: Tags received:', tagsData);
                    
                    // Ensure we have a valid array of tags
                    const normalizedTags = Array.isArray(tagsData) 
                        ? tagsData 
                        : [];
                    
                    setTags(normalizedTags);
                } catch (tagError) {
                    console.warn('⚠️ SeeAndDoPage: Failed to fetch tags, using fallback:', tagError);
                    // Set default tags if API fails
                    const defaultTags = [
                        { id: 1, name: 'Family Friendly' },
                        { id: 2, name: 'Historical' },
                        { id: 3, name: 'Outdoor' },
                        { id: 4, name: 'Cultural' },
                        { id: 5, name: 'Modern' },
                    ];
                    setTags(defaultTags);
                }
                
                console.log('✅ SeeAndDoPage: Initial data fetch completed successfully');
            } catch (err) {
                console.error('❌ SeeAndDoPage: Error fetching initial data:', err);
                const errorMessage = 'Failed to load page data. Using default data.';
                setError(errorMessage);
                addNotification('warning', errorMessage);
                
                // Set default data even if everything fails
                setCategories([
                    { id: 1, name: 'Museums', slug: 'museums' },
                    { id: 2, name: 'Parks', slug: 'parks' },
                    { id: 3, name: 'Restaurants', slug: 'restaurants' },
                    { id: 4, name: 'Shopping', slug: 'shopping' },
                    { id: 5, name: 'Entertainment', slug: 'entertainment' },
                ]);
                setTags([
                    { id: 1, name: 'Family Friendly' },
                    { id: 2, name: 'Historical' },
                    { id: 3, name: 'Outdoor' },
                    { id: 4, name: 'Cultural' },
                    { id: 5, name: 'Modern' },
                ]);
            } finally {
                setLoading(false);
            }
        };

        console.log('🔄 SeeAndDoPage: useEffect triggered for initial data fetch');
        fetchInitialData();
    }, [addNotification]);

    // Fetch items when filters or pagination change
    const fetchItems = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const query = {
                page: pagination.currentPage,
                limit: pagination.limit,
                ...(filters.category && { category: filters.category }),
                ...(filters.tags.length > 0 && { tags: filters.tags }),
                ...(filters.searchTerm && { q: filters.searchTerm }),
                ...(filters.featured && { featured: filters.featured }),
                ...(filters.minRating > 0 && { minRating: filters.minRating }),
                ...(filters.maxPrice > 0 && { maxPrice: filters.maxPrice }),
                ...(filters.hasLocation && { hasLocation: filters.hasLocation })
            };

            try {
                const response = await seeAndDoApi.getItems(query);
                
                // Ensure we have a valid response object
                if (!response) {
                    throw new Error('No response received from API');
                }
                
                // Ensure items is always an array, even if API returns undefined
                setItems(response.items || []);
                setPagination(prev => ({
                    ...prev,
                    totalPages: response.totalPages || 1,
                    total: response.total || 0
                }));
            } catch (apiError) {
                console.warn('⚠️ SeeAndDoPage: API failed, showing placeholder items:', apiError);
                
                // Show placeholder items if API fails
                const placeholderItems = [
                    {
                        id: 1,
                        title: 'Stone Bridge',
                        description: 'The iconic stone bridge connecting the old and new parts of Skopje.',
                        main_image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96',
                        category_id: 1,
                        category_name: 'Historical',
                        slug: 'stone-bridge',
                        location: 'Skopje Center',
                        address: 'Macedonia Square, Skopje',
                        is_featured: true,
                        rating: 4.5,
                        review_count: 120,
                        created_at: new Date().toISOString(),
                    },
                    {
                        id: 2,
                        title: 'City Park',
                        description: 'Beautiful park in the heart of Skopje perfect for relaxation.',
                        main_image_url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e',
                        category_id: 2,
                        category_name: 'Parks',
                        slug: 'city-park',
                        location: 'Center',
                        address: 'City Park, Skopje',
                        is_featured: false,
                        rating: 4.2,
                        review_count: 85,
                        created_at: new Date().toISOString(),
                    }
                ];
                
                setItems(placeholderItems);
                setPagination(prev => ({
                    ...prev,
                    totalPages: 1,
                    total: placeholderItems.length
                }));
                
                addNotification('warning', 'Could not load latest content. Showing sample items.');
            }

        } catch (err) {
            console.error('Error fetching items:', err);
            const errorMessage = 'Failed to load items. Please try again.';
            setError(errorMessage);
            addNotification('error', errorMessage);
            setItems([]);
        } finally {
            setLoading(false);
        }
    }, [filters, pagination.currentPage, pagination.limit, addNotification]);

    useEffect(() => {
        if (categories.length > 0) {
            fetchItems();
        }
    }, [fetchItems, categories.length]);

    // Handle filter changes
    const handleFilterChange = useCallback((newFilters: Partial<FilterState>) => {
        setFilters(prev => ({ ...prev, ...newFilters }));
        setPagination(prev => ({ ...prev, currentPage: 1 })); // Reset to first page
    }, []);

    // Handle search
    const handleSearch = useCallback((searchTerm: string) => {
        handleFilterChange({ searchTerm });
    }, [handleFilterChange]);

    // Handle pagination
    const handlePageChange = useCallback((page: number) => {
        setPagination(prev => ({ ...prev, currentPage: page }));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    // Reset filters
    const handleResetFilters = useCallback(() => {
        setFilters({
            category: '',
            tags: [],
            searchTerm: '',
            minRating: 0,
            maxPrice: 0,
            hasLocation: false,
            featured: false
        });
        setPagination(prev => ({ ...prev, currentPage: 1 }));
    }, []);

    if (loading && categories.length === 0) {
        return <LoadingPage message="Loading See & Do content..." />;
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>See & Do in Skopje</h1>
                <p className={styles.subtitle}>
                    Discover amazing attractions, activities, and experiences in Skopje
                </p>
            </div>

            <div className={styles.searchSection}>
                <SearchBar
                    value={filters.searchTerm}
                    onSearch={handleSearch}
                    placeholder="Search attractions, activities, or places..."
                />
            </div>

            <div className={styles.content}>
                <aside className={styles.sidebar}>
                    <FilterSidebar
                        categories={categories}
                        tags={tags}
                        filters={filters}
                        onFilterChange={handleFilterChange}
                        onResetFilters={handleResetFilters}
                        loading={loading}
                    />
                </aside>

                <main className={styles.main}>
                    {error && (
                        <ErrorDisplay 
                            message={error}
                            onRetry={fetchItems}
                            showRetry={true}
                        />
                    )}

                    <div className={styles.resultsHeader}>
                        <div className={styles.resultsInfo}>
                            {loading ? (
                                <span>Loading...</span>
                            ) : (
                                <span>
                                    Showing {(items || []).length} of {pagination.total} results
                                    {filters.searchTerm && (
                                        <> for "{filters.searchTerm}"</>
                                    )}
                                </span>
                            )}
                        </div>
                        
                        <div className={styles.headerActions}>
                            {(filters.category || filters.tags.length > 0 || filters.searchTerm) && (
                                <button 
                                    onClick={handleResetFilters}
                                    className={styles.clearFiltersButton}
                                >
                                    Clear All Filters
                                </button>
                            )}
                        </div>
                    </div>

                    {loading && (items || []).length === 0 ? (
                        <div className={styles.loadingGrid}>
                            <LoadingSpinner />
                        </div>
                    ) : (
                        <>
                            <ItemGrid 
                                items={items || []}
                            />
                            
                            {pagination.totalPages > 1 && (
                                <Pagination
                                    currentPage={pagination.currentPage}
                                    totalPages={pagination.totalPages}
                                    onPageChange={handlePageChange}
                                />
                            )}
                        </>
                    )}

                    {!loading && (items || []).length === 0 && !error && (
                        <div className={styles.noResults}>
                            <h3>No results found</h3>
                            <p>
                                Try adjusting your filters or search terms to find what you're looking for.
                            </p>
                            <button 
                                onClick={handleResetFilters}
                                className={styles.resetButton}
                            >
                                Reset Filters
                            </button>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default SeeAndDoPage;
