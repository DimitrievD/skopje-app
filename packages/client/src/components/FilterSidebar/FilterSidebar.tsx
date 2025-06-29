import React, { useState } from 'react';
import { Category, Tag, FilterState } from '../../types/seeAndDo';
import styles from './FilterSidebar.module.css';

interface FilterSidebarProps {
    categories: Category[];
    tags: Tag[];
    filters: FilterState;
    onFilterChange: (filters: Partial<FilterState>) => void;
    onResetFilters: () => void;
    loading: boolean;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({
    categories,
    tags,
    filters,
    onFilterChange,
    onResetFilters,
    loading
}) => {
    const [expandedSections, setExpandedSections] = useState({
        categories: true,
        tags: true,
        rating: true,
        price: true,
        features: true
    });

    const toggleSection = (section: keyof typeof expandedSections) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    const handleCategoryChange = (categorySlug: string) => {
        const newCategory = filters.category === categorySlug ? '' : categorySlug;
        onFilterChange({ category: newCategory });
    };

    const handleTagToggle = (tagName: string) => {
        const newTags = filters.tags.includes(tagName)
            ? filters.tags.filter(tag => tag !== tagName)
            : [...filters.tags, tagName];
        onFilterChange({ tags: newTags });
    };

    const handleRatingChange = (rating: number) => {
        onFilterChange({ minRating: rating });
    };

    const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const price = parseFloat(e.target.value) || 0;
        onFilterChange({ maxPrice: price });
    };

    const handleFeatureToggle = (feature: keyof FilterState) => {
        onFilterChange({ [feature]: !filters[feature] });
    };

    const hasActiveFilters = filters.category || filters.tags.length > 0 || 
                            filters.minRating > 0 || filters.maxPrice > 0 || 
                            filters.hasLocation || filters.featured;

    return (
        <div className={styles.sidebar}>
            <div className={styles.header}>
                <h3 className={styles.title}>Filters</h3>
                {hasActiveFilters && (
                    <button 
                        onClick={onResetFilters}
                        className={styles.resetButton}
                        disabled={loading}
                    >
                        Clear All
                    </button>
                )}
            </div>

            {/* Categories Section */}
            <div className={styles.section}>
                <button
                    onClick={() => toggleSection('categories')}
                    className={styles.sectionHeader}
                >
                    <span>Categories</span>
                    <span className={`${styles.arrow} ${expandedSections.categories ? styles.expanded : ''}`}>
                        ▼
                    </span>
                </button>
                
                {expandedSections.categories && (
                    <div className={styles.sectionContent}>
                        {categories.map(category => (
                            <label key={category.id} className={styles.filterOption}>
                                <input
                                    type="radio"
                                    name="category"
                                    checked={filters.category === category.slug}
                                    onChange={() => handleCategoryChange(category.slug)}
                                    disabled={loading}
                                />
                                <span className={styles.checkmark}></span>
                                <span className={styles.label}>{category.name}</span>
                            </label>
                        ))}
                    </div>
                )}
            </div>

            {/* Tags Section */}
            <div className={styles.section}>
                <button
                    onClick={() => toggleSection('tags')}
                    className={styles.sectionHeader}
                >
                    <span>Tags</span>
                    <span className={`${styles.arrow} ${expandedSections.tags ? styles.expanded : ''}`}>
                        ▼
                    </span>
                </button>
                
                {expandedSections.tags && (
                    <div className={styles.sectionContent}>
                        <div className={styles.tagContainer}>
                            {tags.map(tag => (
                                <button
                                    key={tag.id}
                                    onClick={() => handleTagToggle(tag.name)}
                                    className={`${styles.tagButton} ${
                                        filters.tags.includes(tag.name) ? styles.active : ''
                                    }`}
                                    disabled={loading}
                                >
                                    {tag.name}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Rating Section */}
            <div className={styles.section}>
                <button
                    onClick={() => toggleSection('rating')}
                    className={styles.sectionHeader}
                >
                    <span>Minimum Rating</span>
                    <span className={`${styles.arrow} ${expandedSections.rating ? styles.expanded : ''}`}>
                        ▼
                    </span>
                </button>
                
                {expandedSections.rating && (
                    <div className={styles.sectionContent}>
                        {[4, 3, 2, 1].map(rating => (
                            <label key={rating} className={styles.filterOption}>
                                <input
                                    type="radio"
                                    name="rating"
                                    checked={filters.minRating === rating}
                                    onChange={() => handleRatingChange(rating)}
                                    disabled={loading}
                                />
                                <span className={styles.checkmark}></span>
                                <span className={styles.label}>
                                    {'★'.repeat(rating)}{'☆'.repeat(5-rating)} & up
                                </span>
                            </label>
                        ))}
                        <label className={styles.filterOption}>
                            <input
                                type="radio"
                                name="rating"
                                checked={filters.minRating === 0}
                                onChange={() => handleRatingChange(0)}
                                disabled={loading}
                            />
                            <span className={styles.checkmark}></span>
                            <span className={styles.label}>Any rating</span>
                        </label>
                    </div>
                )}
            </div>

            {/* Price Section */}
            <div className={styles.section}>
                <button
                    onClick={() => toggleSection('price')}
                    className={styles.sectionHeader}
                >
                    <span>Maximum Price</span>
                    <span className={`${styles.arrow} ${expandedSections.price ? styles.expanded : ''}`}>
                        ▼
                    </span>
                </button>
                
                {expandedSections.price && (
                    <div className={styles.sectionContent}>
                        <div className={styles.priceInputContainer}>
                            <input
                                type="number"
                                min="0"
                                step="50"
                                value={filters.maxPrice || ''}
                                onChange={handlePriceChange}
                                placeholder="Max price in MKD"
                                className={styles.priceInput}
                                disabled={loading}
                            />
                            {filters.maxPrice > 0 && (
                                <button
                                    onClick={() => onFilterChange({ maxPrice: 0 })}
                                    className={styles.clearPriceButton}
                                    disabled={loading}
                                >
                                    ✕
                                </button>
                            )}
                        </div>
                        <div className={styles.priceQuickFilters}>
                            {[100, 300, 500, 1000].map(price => (
                                <button
                                    key={price}
                                    onClick={() => onFilterChange({ maxPrice: price })}
                                    className={`${styles.priceQuickButton} ${
                                        filters.maxPrice === price ? styles.active : ''
                                    }`}
                                    disabled={loading}
                                >
                                    ≤ {price} MKD
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Features Section */}
            <div className={styles.section}>
                <button
                    onClick={() => toggleSection('features')}
                    className={styles.sectionHeader}
                >
                    <span>Features</span>
                    <span className={`${styles.arrow} ${expandedSections.features ? styles.expanded : ''}`}>
                        ▼
                    </span>
                </button>
                
                {expandedSections.features && (
                    <div className={styles.sectionContent}>
                        <label className={styles.filterOption}>
                            <input
                                type="checkbox"
                                checked={filters.featured}
                                onChange={() => handleFeatureToggle('featured')}
                                disabled={loading}
                            />
                            <span className={styles.checkmark}></span>
                            <span className={styles.label}>Featured items</span>
                        </label>
                        
                        <label className={styles.filterOption}>
                            <input
                                type="checkbox"
                                checked={filters.hasLocation}
                                onChange={() => handleFeatureToggle('hasLocation')}
                                disabled={loading}
                            />
                            <span className={styles.checkmark}></span>
                            <span className={styles.label}>Has location info</span>
                        </label>
                    </div>
                )}
            </div>

            {/* Active Filters Summary */}
            {hasActiveFilters && (
                <div className={styles.activeFilters}>
                    <h4 className={styles.activeFiltersTitle}>Active Filters:</h4>
                    <div className={styles.activeFiltersList}>
                        {filters.category && (
                            <span className={styles.activeFilter}>
                                Category: {categories.find(c => c.slug === filters.category)?.name}
                                <button onClick={() => onFilterChange({ category: '' })}>✕</button>
                            </span>
                        )}
                        {filters.tags.map(tag => (
                            <span key={tag} className={styles.activeFilter}>
                                {tag}
                                <button onClick={() => handleTagToggle(tag)}>✕</button>
                            </span>
                        ))}
                        {filters.minRating > 0 && (
                            <span className={styles.activeFilter}>
                                Rating: {filters.minRating}+ stars
                                <button onClick={() => onFilterChange({ minRating: 0 })}>✕</button>
                            </span>
                        )}
                        {filters.maxPrice > 0 && (
                            <span className={styles.activeFilter}>
                                Price: ≤ {filters.maxPrice} MKD
                                <button onClick={() => onFilterChange({ maxPrice: 0 })}>✕</button>
                            </span>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default FilterSidebar;
