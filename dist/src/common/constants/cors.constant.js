"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WEBSOCKET_CORS_CONFIG = exports.isOriginAllowed = exports.CORS_HEADERS = exports.CORS_METHODS = exports.ALLOWED_ORIGINS = void 0;
exports.ALLOWED_ORIGINS = [
    'http://localhost:3000',
    'http://localhost:3001',
    'http://localhost:3002',
    'http://localhost:5173',
    'http://localhost:5174',
    'https://smart-solutions-server-sv.saikat.com.bd',
    'https://smart-solutions-sv.saikat.com.bd',
    'http://smart-solutions-server-sv.saikat.com.bd',
    'http://smart-solutions-sv.saikat.com.bd',
];
const ALLOWED_ORIGIN_PATTERNS = [
    /^https?:\/\/localhost(:\d+)?$/,
    /^https?:\/\/.*\.saikat\.com\.bd$/,
    /^https?:\/\/smart-solutions.*\.saikat\.com\.bd$/,
];
exports.CORS_METHODS = [
    'GET',
    'HEAD',
    'PUT',
    'PATCH',
    'POST',
    'DELETE',
    'OPTIONS',
];
exports.CORS_HEADERS = [
    'Authorization',
    'Content-Type',
    'Accept',
    'Origin',
    'X-Requested-With',
    'Access-Control-Allow-Origin',
    'Access-Control-Request-Method',
    'Access-Control-Request-Headers',
];
const isOriginAllowed = (origin) => {
    if (!origin)
        return true;
    if (exports.ALLOWED_ORIGINS.includes(origin))
        return true;
    return ALLOWED_ORIGIN_PATTERNS.some((pattern) => pattern.test(origin));
};
exports.isOriginAllowed = isOriginAllowed;
exports.WEBSOCKET_CORS_CONFIG = {
    origin: (origin, callback) => {
        if (!origin || (0, exports.isOriginAllowed)(origin)) {
            callback(null, origin || true);
        }
        else {
            callback(null, false);
        }
    },
    credentials: true,
    methods: exports.CORS_METHODS,
};
//# sourceMappingURL=cors.constant.js.map