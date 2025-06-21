export interface Language {
    code: string;
    name: string;
    flag: string; // Emoji or flag URL
}

export const SUPPORTED_LANGUAGES: Language[] = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'mk', name: 'Македонски', flag: '🇲🇰' },
    { code: 'sq', name: 'Shqip', flag: '🇦🇱' },
    { code: 'sr', name: 'Српски', flag: '🇷🇸' },
];

export const DEFAULT_LANGUAGE = 'en';
