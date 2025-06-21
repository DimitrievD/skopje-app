"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authController_1 = require("../controllers/authController");
const middleware_1 = require("../middleware");
const validators_1 = require("../validators");
const router = (0, express_1.Router)();
// Traditional auth routes
// router.post('/register', registerValidator, AuthController.register); // Registration disabled
router.post('/login', validators_1.loginValidator, authController_1.AuthController.login);
router.post('/logout', authController_1.AuthController.logout);
router.get('/me', middleware_1.protect, authController_1.AuthController.getProfile);
// OAuth routes
router.post('/google', authController_1.AuthController.googleAuth);
router.get('/google/url', authController_1.AuthController.getGoogleAuthUrl);
router.post('/google/exchange', authController_1.AuthController.exchangeGoogleCode);
router.get('/oauth-accounts', middleware_1.protect, authController_1.AuthController.getOAuthAccounts);
router.delete('/oauth-accounts/:provider', middleware_1.protect, authController_1.AuthController.removeOAuthAccount);
exports.default = router;
//# sourceMappingURL=authRoutes.js.map