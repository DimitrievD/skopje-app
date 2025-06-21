"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authController_1 = require("../controllers/authController");
const middleware_1 = require("../middleware");
const validators_1 = require("../validators");
const router = (0, express_1.Router)();
// Auth routes
router.post('/register', validators_1.registerValidator, authController_1.AuthController.register);
router.post('/login', validators_1.loginValidator, authController_1.AuthController.login);
router.post('/logout', authController_1.AuthController.logout);
router.get('/me', middleware_1.protect, authController_1.AuthController.getProfile);
exports.default = router;
//# sourceMappingURL=authRoutes.js.map