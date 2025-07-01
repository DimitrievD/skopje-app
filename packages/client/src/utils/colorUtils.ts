/**
 * Color utility functions for determining contrast and complementary colors
 */

/**
 * Convert hex color to RGB values
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

/**
 * Calculate relative luminance of a color
 * Formula based on WCAG 2.1 guidelines
 */
export function getLuminance(r: number, g: number, b: number): number {
    const [rs, gs, bs] = [r, g, b].map(c => {
        c = c / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

/**
 * Calculate contrast ratio between two colors
 */
export function getContrastRatio(color1: { r: number; g: number; b: number }, color2: { r: number; g: number; b: number }): number {
    const lum1 = getLuminance(color1.r, color1.g, color1.b);
    const lum2 = getLuminance(color2.r, color2.g, color2.b);
    const brightest = Math.max(lum1, lum2);
    const darkest = Math.min(lum1, lum2);
    return (brightest + 0.05) / (darkest + 0.05);
}

/**
 * Determine if a color is dark or light based on luminance
 */
export function isColorDark(hex: string): boolean {
    const rgb = hexToRgb(hex);
    if (!rgb) return false;
    
    const luminance = getLuminance(rgb.r, rgb.g, rgb.b);
    return luminance < 0.5;
}

/**
 * Get optimal text color (white or dark) for a given background color
 */
export function getOptimalTextColor(backgroundColor: string): 'light' | 'dark' {
    return isColorDark(backgroundColor) ? 'light' : 'dark';
}

/**
 * Generate complementary colors for a given background color
 * Returns colors that work well aesthetically and provide good contrast
 */
export function getComplementaryColors(backgroundColor: string): {
    primary: string;
    secondary: string;
    accent: string;
} {
    const rgb = hexToRgb(backgroundColor);
    if (!rgb) {
        return {
            primary: '#FFFFFF',
            secondary: '#F8F9FA',
            accent: '#E9ECEF'
        };
    }

    const isDark = isColorDark(backgroundColor);
    
    if (isDark) {
        // For dark backgrounds, use light colors with subtle tints
        return {
            primary: '#FFFFFF',
            secondary: '#F8F9FA',
            accent: '#E3F2FD'
        };
    } else {
        // For light backgrounds, use dark colors with depth
        return {
            primary: '#1A1A1A',
            secondary: '#2D3748',
            accent: '#4A5568'
        };
    }
}

/**
 * Create a subtle overlay color that enhances readability without overwhelming the design
 */
export function getReadabilityOverlay(backgroundColor: string): {
    color: string;
    opacity: number;
} {
    const isDark = isColorDark(backgroundColor);
    
    return {
        color: isDark ? '#FFFFFF' : '#000000',
        opacity: isDark ? 0.1 : 0.05
    };
}

/**
 * Get CSS custom properties for a hero card based on its background color
 */
export function getHeroCardColorScheme(backgroundColor: string): {
    '--hero-text-primary': string;
    '--hero-text-secondary': string;
    '--hero-text-accent': string;
    '--hero-overlay-color': string;
    '--hero-overlay-opacity': string;
    '--hero-border-color': string;
} {
    const colors = getComplementaryColors(backgroundColor);
    const overlay = getReadabilityOverlay(backgroundColor);
    const isDark = isColorDark(backgroundColor);
    
    return {
        '--hero-text-primary': colors.primary,
        '--hero-text-secondary': colors.secondary,
        '--hero-text-accent': colors.accent,
        '--hero-overlay-color': overlay.color,
        '--hero-overlay-opacity': overlay.opacity.toString(),
        '--hero-border-color': isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)'
    };
}
