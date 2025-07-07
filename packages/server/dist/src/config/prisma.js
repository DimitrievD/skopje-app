"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = void 0;
const client_1 = require("@prisma/client");
const index_1 = require("./index");
const prisma = globalThis.prisma ??
    new client_1.PrismaClient({
        log: ['query'],
        datasources: {
            db: {
                url: index_1.config.databaseUrl,
            },
        },
    });
exports.prisma = prisma;
if (process.env.NODE_ENV !== 'production')
    globalThis.prisma = prisma;
exports.default = prisma;
