"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const currencyConverter_1 = require("../utils/currencyConverter");
const router = (0, express_1.Router)();
/**
 * GET /api/currency/convert
 * Convert between EUR and MKD
 * Query params: amount, from, to
 */
router.get('/convert', (req, res) => {
    try {
        const { amount, from, to } = req.query;
        if (!amount || !from || !to) {
            return res.status(400).json({
                success: false,
                message: 'Missing required parameters: amount, from, to'
            });
        }
        const amountNum = parseFloat(amount);
        const fromCurrency = from.toUpperCase();
        const toCurrency = to.toUpperCase();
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
        const convertedAmount = currencyConverter_1.CurrencyConverter.convertCurrency(amountNum, fromCurrency, toCurrency);
        const formattedAmount = currencyConverter_1.CurrencyConverter.formatCurrency(convertedAmount, toCurrency);
        res.json({
            success: true,
            data: {
                originalAmount: amountNum,
                originalCurrency: fromCurrency,
                convertedAmount,
                convertedCurrency: toCurrency,
                formatted: formattedAmount,
                exchangeRate: currencyConverter_1.CurrencyConverter.getEurToMkdRate()
            }
        });
    }
    catch (error) {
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
router.get('/rate', (req, res) => {
    try {
        const rate = currencyConverter_1.CurrencyConverter.getEurToMkdRate();
        res.json({
            success: true,
            data: {
                rate,
                fromCurrency: 'EUR',
                toCurrency: 'MKD',
                description: `1 EUR = ${rate} MKD`
            }
        });
    }
    catch (error) {
        console.error('Get exchange rate error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get exchange rate'
        });
    }
});
exports.default = router;
