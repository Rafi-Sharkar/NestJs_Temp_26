"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserTypes = exports.USER_TYPES_KEY = void 0;
const common_1 = require("@nestjs/common");
exports.USER_TYPES_KEY = 'userTypes';
const UserTypes = (...userTypes) => (0, common_1.SetMetadata)(exports.USER_TYPES_KEY, userTypes);
exports.UserTypes = UserTypes;
//# sourceMappingURL=user-types.decorator.js.map