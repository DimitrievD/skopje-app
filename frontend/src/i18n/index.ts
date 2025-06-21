import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES } from './languages';
import { en } from './translations/en';
import { mk } from './translations/mk';

const translations = {
    en,
    mk,
};

export type SupportedLanguage = keyof typeof translations;

export class I18nService {
    private currentLanguage: SupportedLanguage = DEFAULT_LANGUAGE as SupportedLanguage;
    
    constructor() {
        // Load saved language from localStorage
        const savedLanguage = localStorage.getItem('yourskopje-language');
        if (savedLanguage && this.isValidLanguage(savedLanguage)) {
            this.currentLanguage = savedLanguage as SupportedLanguage;
        }
    }
    
    private isValidLanguage(lang: string): boolean {
        return SUPPORTED_LANGUAGES.some(supported => supported.code === lang);
    }
    
    getCurrentLanguage(): SupportedLanguage {
        return this.currentLanguage;
    }
    
    setLanguage(language: SupportedLanguage): void {
        this.currentLanguage = language;
        localStorage.setItem('yourskopje-language', language);
        // In a real implementation, you might want to trigger a re-render
        window.dispatchEvent(new CustomEvent('languageChanged', { detail: language }));
    }
    
    getSupportedLanguages() {
        return SUPPORTED_LANGUAGES;
    }
    
    t(key: string, params?: Record<string, string>): string {
        const keys = key.split('.');
        let value: any = translations[this.currentLanguage];
        
        for (const k of keys) {
            if (value && typeof value === 'object' && k in value) {
                value = value[k];
            } else {
                // Fallback to English if key not found
                value = translations.en;
                for (const fallbackKey of keys) {
                    if (value && typeof value === 'object' && fallbackKey in value) {
                        value = value[fallbackKey];
                    } else {
                        return key; // Return key if not found in fallback
                    }
                }
                break;
            }
        }
        
        if (typeof value !== 'string') {
            return key;
        }
        
        // Replace parameters
        if (params) {
            Object.entries(params).forEach(([param, replacement]) => {
                value = value.replace(`{${param}}`, replacement);
            });
        }
        
        return value;
    }
}

// Export singleton instance
export const i18n = new I18nService();
