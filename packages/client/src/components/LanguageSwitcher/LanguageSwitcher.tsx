import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useI18n } from '../../hooks/useI18n';
import styles from './LanguageSwitcher.module.css';

const LanguageSwitcher: React.FC = () => {
    const { currentLanguage, changeLanguage, supportedLanguages } = useI18n();
    const [isOpen, setIsOpen] = useState(false);
    const [dropdownPosition, setDropdownPosition] = useState({ top: 0, right: 0 });
    const buttonRef = useRef<HTMLButtonElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current && 
                !dropdownRef.current.contains(event.target as Node) &&
                buttonRef.current &&
                !buttonRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    // Calculate dropdown position when opened
    useEffect(() => {
        if (isOpen && buttonRef.current) {
            const rect = buttonRef.current.getBoundingClientRect();
            setDropdownPosition({
                top: rect.bottom + 8,
                right: window.innerWidth - rect.right
            });
        }
    }, [isOpen]);

    // Filter to only show EN and MK as requested
    const availableLanguages = supportedLanguages.filter(
        lang => lang.code === 'en' || lang.code === 'mk'
    );

    const currentLang = availableLanguages.find(lang => lang.code === currentLanguage);

    const handleLanguageSelect = (langCode: string) => {
        changeLanguage(langCode as any);
        setIsOpen(false);
    };    return (
        <>
            <div className={styles.languageSwitcher}>
                <button
                    ref={buttonRef}
                    className={styles.currentLanguage}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Select language"
                >
                    <span className={styles.flag}>{currentLang?.flag}</span>
                    <span className={styles.langCode}>{currentLang?.code.toUpperCase()}</span>
                    <span className={`${styles.arrow} ${isOpen ? styles.open : ''}`}>▼</span>
                </button>
            </div>

            {isOpen && createPortal(
                <div 
                    ref={dropdownRef}
                    className={styles.dropdown}
                    style={{
                        position: 'fixed',
                        top: `${dropdownPosition.top}px`,
                        right: `${dropdownPosition.right}px`,
                        zIndex: 999999
                    }}
                >
                    {availableLanguages.map((lang) => (
                        <button
                            key={lang.code}
                            className={`${styles.languageOption} ${
                                lang.code === currentLanguage ? styles.active : ''
                            }`}
                            onClick={() => handleLanguageSelect(lang.code)}
                        >
                            <span className={styles.flag}>{lang.flag}</span>
                            <span className={styles.langName}>{lang.name}</span>
                            <span className={styles.langCode}>({lang.code.toUpperCase()})</span>
                        </button>
                    ))}
                </div>,
                document.body
            )}
        </>
    );
};

export default LanguageSwitcher;
