import React, { useState, useEffect, useCallback } from 'react';
import { Item, Category, Tag, FilterState, PaginationState } from '../../types/seeAndDo';
import { seeAndDoApi } from '../../services/seeAndDoApi';
import FilterSidebar from '../../components/FilterSidebar/FilterSidebar';
import SearchBar from '../../components/SearchBar/SearchBar';
import ItemGrid from '../../components/ItemGrid/ItemGrid';
import Pagination from '../../components/Pagination/Pagination';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import styles from './SeeAndDoPage.module.css';

const SeeAndDoPage: React.FC = () => {
    const [items, setItems] = useState<Item[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [tags, setTags] = useState<Tag[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    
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
    });    // Fetch initial data
    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                console.log('🚀 SeeAndDoPage: Starting to fetch initial data...');
                setLoading(true);
                
                console.log('📞 SeeAndDoPage: Calling getCategories()...');
                const categoriesData = await seeAndDoApi.getCategories();
                console.log('✅ SeeAndDoPage: Categories received:', categoriesData);
                
                console.log('📞 SeeAndDoPage: Calling getTags()...');
                const tagsData = await seeAndDoApi.getTags(true, 20); // Get popular tags
                console.log('✅ SeeAndDoPage: Tags received:', tagsData);
                
                setCategories(categoriesData);
                setTags(tagsData);
                console.log('✅ SeeAndDoPage: Initial data fetch completed successfully');
            } catch (err) {
                console.error('❌ SeeAndDoPage: Error fetching initial data:', err);
                setError('Failed to load page data. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        console.log('🔄 SeeAndDoPage: useEffect triggered for initial data fetch');
        fetchInitialData();
    }, []);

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

            const response = await seeAndDoApi.getItems(query);
            
            setItems(response.items);
            setPagination(prev => ({
                ...prev,
                totalPages: response.totalPages,
                total: response.total
            }));

        } catch (err) {
            console.error('Error fetching items:', err);
            setError('Failed to load items. Please try again.');
            setItems([]);
        } finally {
            setLoading(false);
        }
    }, [filters, pagination.currentPage, pagination.limit]);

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
        return (
            <div className={styles.container}>
                <div className={styles.loadingContainer}>
                    <LoadingSpinner />
                    <p>Loading See & Do content...</p>
                </div>
            </div>
        );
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
                        <div className={styles.error}>
                            <p>{error}</p>
                            <button 
                                onClick={fetchItems}
                                className={styles.retryButton}
                            >
                                Try Again
                            </button>
                        </div>
                    )}

                    <div className={styles.resultsHeader}>
                        <div className={styles.resultsInfo}>
                            {loading ? (
                                <span>Loading...</span>
                            ) : (
                                <span>
                                    Showing {items.length} of {pagination.total} results
                                    {filters.searchTerm && (
                                        <> for "{filters.searchTerm}"</>
                                    )}
                                </span>
                            )}
                        </div>
                        
                        {(filters.category || filters.tags.length > 0 || filters.searchTerm) && (
                            <button 
                                onClick={handleResetFilters}
                                className={styles.clearFiltersButton}
                            >
                                Clear All Filters
                            </button>
                        )}
                    </div>

                    {loading && items.length === 0 ? (
                        <div className={styles.loadingGrid}>
                            <LoadingSpinner />
                        </div>
                    ) : (
                        <>
                            <ItemGrid 
                                items={items}
                                loading={loading}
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

                    {!loading && items.length === 0 && !error && (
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
