import React, { useState, useEffect } from 'react';
import CurrencyService from '../../services/currencyService';

interface CurrencyDisplayProps {
  amount: number;
  currency: 'EUR' | 'MKD';
  showConversion?: boolean;
  className?: string;
}

const CurrencyDisplay: React.FC<CurrencyDisplayProps> = ({
  amount,
  currency,
  showConversion = true,
  className = ''
}) => {
  const [convertedAmount, setConvertedAmount] = useState<number | null>(null);
  const [exchangeRate, setExchangeRate] = useState<number>(61.5);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const convertCurrency = async () => {
      if (!showConversion || amount <= 0) return;

      setLoading(true);
      try {
        const targetCurrency = currency === 'EUR' ? 'MKD' : 'EUR';
        const response = await CurrencyService.convertCurrency(amount, currency, targetCurrency);
        
        if (response.success && response.data) {
          setConvertedAmount(response.data.convertedAmount);
          setExchangeRate(response.data.exchangeRate);
        } else {
          // Fallback to offline conversion
          if (currency === 'EUR') {
            setConvertedAmount(CurrencyService.convertEurToMkdOffline(amount, exchangeRate));
          } else {
            setConvertedAmount(CurrencyService.convertMkdToEurOffline(amount, exchangeRate));
          }
        }
      } catch (error) {
        console.error('Currency conversion failed:', error);
        // Fallback to offline conversion
        if (currency === 'EUR') {
          setConvertedAmount(CurrencyService.convertEurToMkdOffline(amount, exchangeRate));
        } else {
          setConvertedAmount(CurrencyService.convertMkdToEurOffline(amount, exchangeRate));
        }
      } finally {
        setLoading(false);
      }
    };

    const getExchangeRate = async () => {
      try {
        const response = await CurrencyService.getExchangeRate();
        if (response.success && response.data) {
          setExchangeRate(response.data.rate);
        }
      } catch (error) {
        console.error('Failed to get exchange rate:', error);
      }
    };

    if (showConversion && amount > 0) {
      convertCurrency();
      getExchangeRate();
    }
  }, [amount, currency, showConversion, exchangeRate]);

  const formatAmount = (amt: number, curr: 'EUR' | 'MKD'): string => {
    return CurrencyService.formatCurrency(amt, curr);
  };

  const getConvertedCurrency = (): 'EUR' | 'MKD' => {
    return currency === 'EUR' ? 'MKD' : 'EUR';
  };

  if (amount <= 0) {
    return <span className={`text-green-600 font-medium ${className}`}>Free</span>;
  }

  return (
    <div className={`flex flex-col ${className}`}>
      <span className="font-semibold text-gray-900">
        {formatAmount(amount, currency)}
      </span>
      
      {showConversion && convertedAmount !== null && (
        <span className="text-sm text-gray-600">
          {loading ? (
            '↻ Converting...'
          ) : (
            `≈ ${formatAmount(convertedAmount, getConvertedCurrency())}`
          )}
        </span>
      )}
      
      {showConversion && currency === 'EUR' && (
        <span className="text-xs text-gray-500">
          Rate: 1 EUR = {exchangeRate} MKD
        </span>
      )}
    </div>
  );
};

export default CurrencyDisplay;
