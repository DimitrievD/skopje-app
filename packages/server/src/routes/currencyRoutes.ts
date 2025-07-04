import { Router, Request, Response } from 'express';
import { CurrencyConverter } from '../utils/currencyConverter';

const router: Router = Router();

/**
 * GET /api/currency/convert
 * Convert between EUR and MKD
 * Query params: amount, from, to
 */
router.get('/convert', (req: Request, res: Response) => {
  try {
    const { amount, from, to } = req.query;

    if (!amount || !from || !to) {
      return res.status(400).json({
        success: false,
        message: 'Missing required parameters: amount, from, to'
      });
    }

    const amountNum = parseFloat(amount as string);
    const fromCurrency = (from as string).toUpperCase() as 'EUR' | 'MKD';
    const toCurrency = (to as string).toUpperCase() as 'EUR' | 'MKD';

    if (isNaN(amountNum) || amountNum < 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid amount'
      });
    }

    if (!['EUR', 'MKD'].includes(fromCurrency) || !['EUR', 'MKD'].includes(toCurrency)) {
      return res.status(400).json({
        success: false,
        message: 'Supported currencies: EUR, MKD'
      });
    }

    const convertedAmount = CurrencyConverter.convertCurrency(amountNum, fromCurrency, toCurrency);
    const formattedAmount = CurrencyConverter.formatCurrency(convertedAmount, toCurrency);

    res.json({
      success: true,
      data: {
        originalAmount: amountNum,
        originalCurrency: fromCurrency,
        convertedAmount,
        convertedCurrency: toCurrency,
        formatted: formattedAmount,
        exchangeRate: CurrencyConverter.getEurToMkdRate()
      }
    });
  } catch (error) {
    console.error('Currency conversion error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to convert currency'
    });
  }
});

/**
 * GET /api/currency/rate
 * Get current EUR to MKD exchange rate
 */
router.get('/rate', (req: Request, res: Response) => {
  try {
    const rate = CurrencyConverter.getEurToMkdRate();
    
    res.json({
      success: true,
      data: {
        rate,
        fromCurrency: 'EUR',
        toCurrency: 'MKD',
        description: `1 EUR = ${rate} MKD`
      }
    });
  } catch (error) {
    console.error('Get exchange rate error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get exchange rate'
    });
  }
});

export default router;
