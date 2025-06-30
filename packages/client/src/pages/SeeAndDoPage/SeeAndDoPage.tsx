import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Item, Category, Tag, FilterState, PaginationState } from '../../types/seeAndDo';
import { seeAndDoApi } from '../../services/seeAndDoApi';
import FilterSidebar from '../../components/FilterSidebar/FilterSidebar';
import SearchBar from '../../components/SearchBar/SearchBar';
import ItemGrid from '../../components/ItemGrid/ItemGrid';
import Pagination from '../../components/Pagination/Pagination';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import InteractiveMap from '../../components/Map/InteractiveMap';

// Import new UX components
import { LoadingPage } from '../../components/ui/Loading';
import { ErrorDisplay } from '../../components/ui/ErrorDisplay';
import { useNotifications } from '../../components/notifications/NotificationSystem';

import styles from './SeeAndDoPage.module.css';

const SeeAndDoPage: React.FC = () => {
    const navigate = useNavigate();
    const [items, setItems] = useState<Item[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [tags, setTags] = useState<Tag[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
    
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

    // Handle event click from map
    const handleEventClick = (eventId: number) => {
        navigate(`/events/${eventId}`);
    };

    // Fetch initial data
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
                const errorMessage = 'Failed to load page data. Please try again.';
                setError(errorMessage);
                addNotification('error', errorMessage);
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
                            {/* View Toggle */}
                            <div className={styles.viewToggle}>
                                <button 
                                    onClick={() => setViewMode('grid')}
                                    className={`${styles.viewButton} ${viewMode === 'grid' ? styles.active : ''}`}
                                >
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                                        <path d="M1 2.5A1.5 1.5 0 0 1 2.5 1h3A1.5 1.5 0 0 1 7 2.5v3A1.5 1.5 0 0 1 5.5 7h-3A1.5 1.5 0 0 1 1 5.5v-3zM2.5 2a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5h-3zm6.5.5A1.5 1.5 0 0 1 10.5 1h3A1.5 1.5 0 0 1 15 2.5v3A1.5 1.5 0 0 1 13.5 7h-3A1.5 1.5 0 0 1 9 5.5v-3zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5h-3zM1 10.5A1.5 1.5 0 0 1 2.5 9h3A1.5 1.5 0 0 1 7 10.5v3A1.5 1.5 0 0 1 5.5 15h-3A1.5 1.5 0 0 1 1 13.5v-3zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5h-3zm6.5.5A1.5 1.5 0 0 1 10.5 9h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 13.5v-3zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5h-3z"/>
                                    </svg>
                                    Grid
                                </button>
                                <button 
                                    onClick={() => setViewMode('map')}
                                    className={`${styles.viewButton} ${viewMode === 'map' ? styles.active : ''}`}
                                >
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                                        <path fillRule="evenodd" d="M15.817.113A.5.5 0 0 1 16 .5v14a.5.5 0 0 1-.402.49l-5 1a.502.502 0 0 1-.196 0L5.5 15.01l-4.902.98A.5.5 0 0 1 0 15.5v-14a.5.5 0 0 1 .402-.49l5-1a.5.5 0 0 1 .196 0L10.5.99l4.902-.98a.5.5 0 0 1 .415.103zM10 1.91l-4-.8v12.98l4 .8V1.91zm1 12.98 4-.8V1.11l-4 .8v12.98zm-6-.8V1.11l-4 .8v12.98l4-.8z"/>
                                    </svg>
                                    Map
                                </button>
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
                    </div>

                    {loading && (items || []).length === 0 ? (
                        <div className={styles.loadingGrid}>
                            <LoadingSpinner />
                        </div>
                    ) : (
                        <>
                            {viewMode === 'grid' ? (
                                <>
                                    <ItemGrid 
                                        items={items || []}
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
                            ) : (
                                <div className={styles.mapContainer}>
                                    <InteractiveMap 
                                        onEventClick={handleEventClick}
                                        center={{ lat: 41.9973, lng: 21.4280 }}
                                        zoom={13}
                                    />
                                </div>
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
