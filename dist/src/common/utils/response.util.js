"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResponseHelper = exports.errorResponse = exports.successPaginatedResponse = exports.noContentResponse = exports.createdResponse = exports.successResponse = void 0;
const successResponse = (data, message = 'Request Success') => ({
    success: true,
    message,
    data,
});
exports.successResponse = successResponse;
const createdResponse = (data, message = 'Resource Created Successfully') => ({
    success: true,
    message,
    data,
});
exports.createdResponse = createdResponse;
const noContentResponse = (message = 'Request Processed Successfully') => ({
    success: true,
    message,
    data: null,
});
exports.noContentResponse = noContentResponse;
const successPaginatedResponse = (data, metaData, message = 'Request Success') => ({
    success: true,
    message,
    data,
    metadata: {
        page: metaData.page,
        limit: metaData.limit,
        total: metaData.total,
        totalPage: Math.ceil(metaData.total / metaData.limit),
    },
});
exports.successPaginatedResponse = successPaginatedResponse;
const errorResponse = (data, message = 'Request Failed') => ({
    success: false,
    message,
    data,
});
exports.errorResponse = errorResponse;
exports.ResponseHelper = {
    success: exports.successResponse,
    created: exports.createdResponse,
    noContent: exports.noContentResponse,
    error: exports.errorResponse,
    paginated: exports.successPaginatedResponse,
};
//# sourceMappingURL=response.util.js.map