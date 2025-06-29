import React, { useState, useRef, useEffect } from 'react';
import { seeAndDoApi } from '../../services/seeAndDoApi';
import { SearchSuggestion } from '../../types/seeAndDo';
import styles from './SearchBar.module.css';

interface SearchBarProps {
    value: string;
    onSearch: (searchTerm: string) => void;
    placeholder?: string;
    showSuggestions?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({
    value,
    onSearch,
    placeholder = "Search...",
    showSuggestions = true
}) => {
    const [inputValue, setInputValue] = useState(value);
    const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const [loading, setLoading] = useState(false);
    const searchTimeout = useRef<NodeJS.Timeout>();
    const dropdownRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Update input value when prop changes
    useEffect(() => {
        setInputValue(value);
    }, [value]);

    // Handle search suggestions
    const fetchSuggestions = async (query: string) => {
        if (!showSuggestions || query.trim().length < 2) {
            setSuggestions([]);
            setShowDropdown(false);
            return;
        }

        try {
            setLoading(true);
            const results = await seeAndDoApi.getSearchSuggestions(query, 8);
            setSuggestions(results);
            setShowDropdown(results.length > 0);
        } catch (error) {
            console.error('Error fetching suggestions:', error);
            setSuggestions([]);
            setShowDropdown(false);
        } finally {
            setLoading(false);
        }
    };

    // Handle input change with debounced suggestions
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setInputValue(newValue);

        // Clear existing timeout
        if (searchTimeout.current) {
            clearTimeout(searchTimeout.current);
        }

        // Set new timeout for suggestions
        if (showSuggestions) {
            searchTimeout.current = setTimeout(() => {
                fetchSuggestions(newValue);
            }, 300);
        }
    };

    // Handle form submission
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setShowDropdown(false);
        onSearch(inputValue.trim());
    };

    // Handle suggestion click
    const handleSuggestionClick = (suggestion: SearchSuggestion) => {
        setInputValue(suggestion.title);
        setShowDropdown(false);
        onSearch(suggestion.title);
    };

    // Handle key navigation
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Escape') {
            setShowDropdown(false);
            inputRef.current?.blur();
        }
    };

    // Click outside to close dropdown
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setShowDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Clear button handler
    const handleClear = () => {
        setInputValue('');
        setShowDropdown(false);
        onSearch('');
        inputRef.current?.focus();
    };

    return (
        <div className={styles.container} ref={dropdownRef}>
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.inputContainer}>
                    <input
                        ref={inputRef}
                        type="text"
                        value={inputValue}
                        onChange={handleInputChange}
                        onKeyDown={handleKeyDown}
                        placeholder={placeholder}
                        className={styles.input}
                        autoComplete="off"
                    />
                    
                    {inputValue && (
                        <button
                            type="button"
                            onClick={handleClear}
                            className={styles.clearButton}
                            aria-label="Clear search"
                        >
                            ✕
                        </button>
                    )}
                    
                    <button
                        type="submit"
                        className={styles.searchButton}
                        aria-label="Search"
                    >
                        🔍
                    </button>
                </div>
            </form>

            {/* Suggestions Dropdown */}
            {showDropdown && (
                <div className={styles.dropdown}>
                    {loading ? (
                        <div className={styles.loadingItem}>
                            <span>Searching...</span>
                        </div>
                    ) : suggestions.length > 0 ? (
                        <>
                            {suggestions.map((suggestion) => (
                                <button
                                    key={`${suggestion.type}-${suggestion.id}`}
                                    onClick={() => handleSuggestionClick(suggestion)}
                                    className={styles.suggestionItem}
                                >
                                    <div className={styles.suggestionMain}>
                                        <span className={styles.suggestionTitle}>
                                            {suggestion.title}
                                        </span>
                                        <span className={styles.suggestionCategory}>
                                            {suggestion.category}
                                        </span>
                                    </div>
                                    {suggestion.location && (
                                        <span className={styles.suggestionLocation}>
                                            📍 {suggestion.location}
                                        </span>
                                    )}
                                </button>
                            ))}
                        </>
                    ) : (
                        <div className={styles.noResults}>
                            No suggestions found
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default SearchBar;
