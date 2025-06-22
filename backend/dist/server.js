"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const config_1 = require("./config");
const routes_1 = __importDefault(require("./routes"));
const portManager_1 = require("./utils/portManager");
const emailService_1 = require("./services/emailService");
const app = (0, express_1.default)();
// Initialize email service
emailService_1.EmailService.initialize();
// --- MIDDLEWARE SETUP ---
app.use((0, cors_1.default)({
    origin: config_1.config.corsOrigin,
    credentials: true
}));
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
// --- ROUTES ---
app.use('/api', routes_1.default);
// --- ERROR HANDLING ---
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({ message: 'Internal server error' });
});
// --- SERVER START WITH AUTO PORT CLEANUP ---
const portNumber = typeof config_1.config.port === 'string' ? parseInt(config_1.config.port, 10) : config_1.config.port;
(0, portManager_1.startServerWithPortCleanup)(app, portNumber, () => {
    console.log(`Backend server is running on http://localhost:${portNumber}`);
    if (config_1.config.disableAuth) {
        console.warn('**************************************');
        console.warn('**  Authentication is DISABLED!     **');
        console.warn('**  Running in insecure test mode.  **');
        console.warn('**************************************');
    }
});
//# sourceMappingURL=server.js.map