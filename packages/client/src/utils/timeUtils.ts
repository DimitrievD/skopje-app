/**
 * Utility functions for time formatting and manipulation
 */

/**
 * Formats a time string to HH:mm format
 * @param timeString - The time string to format (e.g., "14:30:00" or "14:30")
 * @returns Formatted time string in HH:mm format
 */
export const formatTimeToHHMM = (timeString: string): string => {
    if (!timeString) return '';
    
    // If the time already includes seconds, extract just hours and minutes
    const [hours, minutes] = timeString.split(':');
    
    // Ensure we have valid hours and minutes
    if (!hours || !minutes) return timeString;
    
    // Pad with zeros if needed
    const paddedHours = hours.padStart(2, '0');
    const paddedMinutes = minutes.padStart(2, '0');
    
    return `${paddedHours}:${paddedMinutes}`;
};

/**
 * Formats a date object to HH:mm format
 * @param date - The date object to format
 * @returns Formatted time string in HH:mm format
 */
export const formatDateTimeToHHMM = (date: Date): string => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
};

/**
 * Validates if a time string is in valid HH:mm format
 * @param timeString - The time string to validate
 * @returns True if valid, false otherwise
 */
export const isValidTimeFormat = (timeString: string): boolean => {
    const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
    return timeRegex.test(timeString);
};
