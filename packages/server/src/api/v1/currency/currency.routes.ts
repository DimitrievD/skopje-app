import { Router, Request, Response } from 'express';
import { CurrencyConverter } from '../../../utils/currencyConverter';

const router: Router = Router();

/**
 * GET /api/v1/currency/convert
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
        message: 'Unsupported currency. Only EUR and MKD are supported.'
      });
    }

    const convertedAmount = CurrencyConverter.convertCurrency(amountNum, fromCurrency, toCurrency);

    res.json({
      success: true,
      data: {
        originalAmount: amountNum,
        fromCurrency,
        toCurrency,
        convertedAmount,
        exchangeRate: fromCurrency === 'EUR' ? CurrencyConverter.getEurToMkdRate() : 1 / CurrencyConverter.getEurToMkdRate(),
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Currency conversion error:', error);
    res.status(500).json({
      success: false,
      message: 'Currency conversion failed'
    });
  }
});

/**
 * GET /api/v1/currency/rates
 * Get current exchange rates
 */
router.get('/rates', (req: Request, res: Response) => {
  try {
    res.json({
      success: true,
      data: {
        rates: {
          'EUR_TO_MKD': CurrencyConverter.getEurToMkdRate(),
          'MKD_TO_EUR': 1 / CurrencyConverter.getEurToMkdRate()
        },
        base: 'EUR',
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Exchange rates error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch exchange rates'
    });
  }
});

export default router;
