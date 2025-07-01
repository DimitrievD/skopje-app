import React from 'react';
import styles from './Pagination.module.css';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    showPageNumbers?: boolean;
    maxVisiblePages?: number;
}

const Pagination: React.FC<PaginationProps> = ({
    currentPage,
    totalPages,
    onPageChange,
    showPageNumbers = true,
    maxVisiblePages = 5
}) => {
    // Don't render pagination if there's only one page
    if (totalPages <= 1) {
        return null;
    }

    const getVisiblePages = () => {
        const pages: number[] = [];
        const halfVisible = Math.floor(maxVisiblePages / 2);
        
        let startPage = Math.max(1, currentPage - halfVisible);
        let endPage = Math.min(totalPages, currentPage + halfVisible);
        
        // Adjust if we're near the beginning or end
        if (endPage - startPage + 1 < maxVisiblePages) {
            if (startPage === 1) {
                endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
            } else {
                startPage = Math.max(1, endPage - maxVisiblePages + 1);
            }
        }
        
        // Add ellipsis and edge pages
        if (startPage > 1) {
            pages.push(1);
            if (startPage > 2) {
                pages.push(-1); // Represents ellipsis
            }
        }
        
        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }
        
        if (endPage < totalPages) {
            if (endPage < totalPages - 1) {
                pages.push(-2); // Represents ellipsis
            }
            pages.push(totalPages);
        }
        
        return pages;
    };

    const handlePageClick = (page: number) => {
        if (page >= 1 && page <= totalPages && page !== currentPage) {
            onPageChange(page);
        }
    };

    const handlePrevious = () => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    };

    const handleNext = () => {
        if (currentPage < totalPages) {
            onPageChange(currentPage + 1);
        }
    };

    const visiblePages = getVisiblePages();

    return (
        <div className={styles.pagination}>
            <div className={styles.info}>
                Page {currentPage} of {totalPages}
            </div>
            
            <div className={styles.controls}>
                {/* Previous Button */}
                <button
                    onClick={handlePrevious}
                    disabled={currentPage === 1}
                    className={`${styles.button} ${styles.navButton}`}
                    aria-label="Previous page"
                >
                    <span className={styles.navIcon}>‹</span>
                    <span className={styles.navText}>Previous</span>
                </button>

                {/* Page Numbers */}
                {showPageNumbers && (
                    <div className={styles.pageNumbers}>
                        {visiblePages.map((page, index) => {
                            if (page === -1 || page === -2) {
                                return (
                                    <span key={`ellipsis-${index}`} className={styles.ellipsis}>
                                        ...
                                    </span>
                                );
                            }
                            
                            return (
                                <button
                                    key={page}
                                    onClick={() => handlePageClick(page)}
                                    className={`${styles.button} ${styles.pageButton} ${
                                        page === currentPage ? styles.active : ''
                                    }`}
                                    aria-label={`Go to page ${page}`}
                                    aria-current={page === currentPage ? 'page' : undefined}
                                >
                                    {page}
                                </button>
                            );
                        })}
                    </div>
                )}

                {/* Next Button */}
                <button
                    onClick={handleNext}
                    disabled={currentPage === totalPages}
                    className={`${styles.button} ${styles.navButton}`}
                    aria-label="Next page"
                >
                    <span className={styles.navText}>Next</span>
                    <span className={styles.navIcon}>›</span>
                </button>
            </div>

            {/* Jump to Page (for large datasets) */}
            {totalPages > 10 && (
                <div className={styles.jumpTo}>
                    <label htmlFor="page-jump" className={styles.jumpLabel}>
                        Jump to:
                    </label>
                    <input
                        id="page-jump"
                        type="number"
                        min={1}
                        max={totalPages}
                        defaultValue={currentPage}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                const target = e.target as HTMLInputElement;
                                const page = parseInt(target.value);
                                if (page >= 1 && page <= totalPages) {
                                    handlePageClick(page);
                                } else {
                                    target.value = currentPage.toString();
                                }
                            }
                        }}
                        className={styles.jumpInput}
                    />
                </div>
            )}
        </div>
    );
};

export default Pagination;
