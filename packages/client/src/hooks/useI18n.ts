import { useState, useEffect } from 'react';
import { i18n, SupportedLanguage } from '../i18n';

export const useI18n = () => {
    const [currentLanguage, setCurrentLanguage] = useState<SupportedLanguage>(i18n.getCurrentLanguage());

    useEffect(() => {
        const handleLanguageChange = (event: CustomEvent) => {
            setCurrentLanguage(event.detail);
        };

        window.addEventListener('languageChanged', handleLanguageChange as EventListener);
        
        return () => {
            window.removeEventListener('languageChanged', handleLanguageChange as EventListener);
        };
    }, []);

    const changeLanguage = (language: SupportedLanguage) => {
        i18n.setLanguage(language);
        setCurrentLanguage(language);
    };

    const t = (key: string, params?: Record<string, string>) => {
        return i18n.t(key, params);
    };

    return {
        currentLanguage,
        changeLanguage,
        t,
        supportedLanguages: i18n.getSupportedLanguages()
    };
};
