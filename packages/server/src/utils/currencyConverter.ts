export class CurrencyConverter {
  private static EUR_TO_MKD_RATE = parseFloat(process.env.EUR_TO_MKD_RATE || '61.5');

  /**
   * Convert EUR to MKD
   * @param eurAmount Amount in EUR
   * @returns Amount in MKD
   */
  static convertEurToMkd(eurAmount: number): number {
    return Math.round(eurAmount * this.EUR_TO_MKD_RATE);
  }

  /**
   * Convert MKD to EUR
   * @param mkdAmount Amount in MKD
   * @returns Amount in EUR
   */
  static convertMkdToEur(mkdAmount: number): number {
    return Math.round((mkdAmount / this.EUR_TO_MKD_RATE) * 100) / 100; // Round to 2 decimal places
  }

  /**
   * Get the current EUR to MKD exchange rate
   * @returns Current exchange rate
   */
  static getEurToMkdRate(): number {
    return this.EUR_TO_MKD_RATE;
  }

  /**
   * Format currency amount with proper symbol
   * @param amount Currency amount
   * @param currency Currency code (EUR or MKD)
   * @returns Formatted currency string
   */
  static formatCurrency(amount: number, currency: 'EUR' | 'MKD'): string {
    if (currency === 'EUR') {
      return `€${amount.toFixed(2)}`;
    } else {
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
  static convertCurrency(amount: number, fromCurrency: 'EUR' | 'MKD', toCurrency: 'EUR' | 'MKD'): number {
    if (fromCurrency === toCurrency) {
      return amount;
    }

    if (fromCurrency === 'EUR' && toCurrency === 'MKD') {
      return this.convertEurToMkd(amount);
    } else if (fromCurrency === 'MKD' && toCurrency === 'EUR') {
      return this.convertMkdToEur(amount);
    }

    throw new Error(`Unsupported currency conversion: ${fromCurrency} to ${toCurrency}`);
  }
}
