export declare class CurrencyConverter {
    private static EUR_TO_MKD_RATE;
    /**
     * Convert EUR to MKD
     * @param eurAmount Amount in EUR
     * @returns Amount in MKD
     */
    static convertEurToMkd(eurAmount: number): number;
    /**
     * Convert MKD to EUR
     * @param mkdAmount Amount in MKD
     * @returns Amount in EUR
     */
    static convertMkdToEur(mkdAmount: number): number;
    /**
     * Get the current EUR to MKD exchange rate
     * @returns Current exchange rate
     */
    static getEurToMkdRate(): number;
    /**
     * Format currency amount with proper symbol
     * @param amount Currency amount
     * @param currency Currency code (EUR or MKD)
     * @returns Formatted currency string
     */
    static formatCurrency(amount: number, currency: 'EUR' | 'MKD'): string;
    /**
     * Convert amount between currencies
     * @param amount Amount to convert
     * @param fromCurrency Source currency
     * @param toCurrency Target currency
     * @returns Converted amount
     */
    static convertCurrency(amount: number, fromCurrency: 'EUR' | 'MKD', toCurrency: 'EUR' | 'MKD'): number;
}
//# sourceMappingURL=currencyConverter.d.ts.map