interface CurrencyConversionResponse {
  success: boolean;
  data?: {
    originalAmount: number;
    originalCurrency: string;
    convertedAmount: number;
    convertedCurrency: string;
    formatted: string;
    exchangeRate: number;
  };
  message?: string;
}

interface ExchangeRateResponse {
  success: boolean;
  data?: {
    rate: number;
    fromCurrency: string;
    toCurrency: string;
    description: string;
  };
  message?: string;
}

class CurrencyService {
  private static baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

  /**
   * Convert currency amount from one currency to another
   */
  static async convertCurrency(amount: number, from: 'EUR' | 'MKD', to: 'EUR' | 'MKD'): Promise<CurrencyConversionResponse> {
    try {
      const response = await fetch(
        `${this.baseUrl}/currency/convert?amount=${amount}&from=${from}&to=${to}`
      );
      
      if (!response.ok) {
        throw new Error('Failed to convert currency');
      }

      return await response.json();
    } catch (error) {
      console.error('Currency conversion error:', error);
      return {
        success: false,
        message: 'Failed to convert currency'
      };
    }
  }

  /**
   * Get current EUR to MKD exchange rate
   */
  static async getExchangeRate(): Promise<ExchangeRateResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/currency/rate`);
      
      if (!response.ok) {
        throw new Error('Failed to get exchange rate');
      }

      return await response.json();
    } catch (error) {
      console.error('Get exchange rate error:', error);
      return {
        success: false,
        message: 'Failed to get exchange rate'
      };
    }
  }

  /**
   * Format currency amount with proper symbol
   */
  static formatCurrency(amount: number, currency: 'EUR' | 'MKD'): string {
    if (currency === 'EUR') {
      return `€${amount.toFixed(2)}`;
    } else {
      return `${amount} МКД`;
    }
  }

  /**
   * Quick EUR to MKD conversion with default rate (offline fallback)
   */
  static convertEurToMkdOffline(eurAmount: number, rate: number = 61.5): number {
    return Math.round(eurAmount * rate);
  }

  /**
   * Quick MKD to EUR conversion with default rate (offline fallback)
   */
  static convertMkdToEurOffline(mkdAmount: number, rate: number = 61.5): number {
    return Math.round((mkdAmount / rate) * 100) / 100;
  }
}

export default CurrencyService;
export type { CurrencyConversionResponse, ExchangeRateResponse };
