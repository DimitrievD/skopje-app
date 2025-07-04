"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrencyConverter = void 0;
class CurrencyConverter {
    /**
     * Convert EUR to MKD
     * @param eurAmount Amount in EUR
     * @returns Amount in MKD
     */
    static convertEurToMkd(eurAmount) {
        return Math.round(eurAmount * this.EUR_TO_MKD_RATE);
    }
    /**
     * Convert MKD to EUR
     * @param mkdAmount Amount in MKD
     * @returns Amount in EUR
     */
    static convertMkdToEur(mkdAmount) {
        return Math.round((mkdAmount / this.EUR_TO_MKD_RATE) * 100) / 100; // Round to 2 decimal places
    }
    /**
     * Get the current EUR to MKD exchange rate
     * @returns Current exchange rate
     */
    static getEurToMkdRate() {
        return this.EUR_TO_MKD_RATE;
    }
    /**
     * Format currency amount with proper symbol
     * @param amount Currency amount
     * @param currency Currency code (EUR or MKD)
     * @returns Formatted currency string
     */
    static formatCurrency(amount, currency) {
        if (currency === 'EUR') {
            return `€${amount.toFixed(2)}`;
        }
        else {
            return `${amount} МКД`;
        }
    }
    /**
     * Convert amount between currencies
     * @param amount Amount to convert
     * @param fromCurrency Source currency
     * @param toCurrency Target currency
     * @returns Converted amount
     */
    static convertCurrency(amount, fromCurrency, toCurrency) {
        if (fromCurrency === toCurrency) {
            return amount;
        }
        if (fromCurrency === 'EUR' && toCurrency === 'MKD') {
            return this.convertEurToMkd(amount);
        }
        else if (fromCurrency === 'MKD' && toCurrency === 'EUR') {
            return this.convertMkdToEur(amount);
        }
        throw new Error(`Unsupported currency conversion: ${fromCurrency} to ${toCurrency}`);
    }
}
exports.CurrencyConverter = CurrencyConverter;
CurrencyConverter.EUR_TO_MKD_RATE = parseFloat(process.env.EUR_TO_MKD_RATE || '61.5');
