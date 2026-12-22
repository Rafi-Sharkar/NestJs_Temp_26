"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateModerationActionDto = exports.UpdateReportStatusDto = exports.ListReportsQueryDto = exports.UpdateAdminUserDto = exports.CreateAdminUserDto = exports.AdminLoginDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const _prisma_1 = require("../../../../prisma/generated/client");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class AdminLoginDto {
    email;
    password;
}
exports.AdminLoginDto = AdminLoginDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'superadmin@example.com' }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], AdminLoginDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ minLength: 8 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(8),
    __metadata("design:type", String)
], AdminLoginDto.prototype, "password", void 0);
class CreateAdminUserDto {
    email;
    password;
    role;
}
exports.CreateAdminUserDto = CreateAdminUserDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'ops@example.com' }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], CreateAdminUserDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ minLength: 10 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(10),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", String)
], CreateAdminUserDto.prototype, "password", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: _prisma_1.AdminRole, example: _prisma_1.AdminRole.OPERATIONS_ADMIN }),
    (0, class_validator_1.IsEnum)(_prisma_1.AdminRole),
    __metadata("design:type", String)
], CreateAdminUserDto.prototype, "role", void 0);
class UpdateAdminUserDto {
    role;
    isActive;
}
exports.UpdateAdminUserDto = UpdateAdminUserDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: _prisma_1.AdminRole }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(_prisma_1.AdminRole),
    __metadata("design:type", String)
], UpdateAdminUserDto.prototype, "role", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateAdminUserDto.prototype, "isActive", void 0);
class ListReportsQueryDto {
    status;
    cursor;
    limit = 20;
}
exports.ListReportsQueryDto = ListReportsQueryDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: _prisma_1.AbuseReportStatus }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(_prisma_1.AbuseReportStatus),
    __metadata("design:type", String)
], ListReportsQueryDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], ListReportsQueryDto.prototype, "cursor", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: 20, maximum: 100 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], ListReportsQueryDto.prototype, "limit", void 0);
class UpdateReportStatusDto {
    status;
}
exports.UpdateReportStatusDto = UpdateReportStatusDto;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: _prisma_1.AbuseReportStatus }),
    (0, class_validator_1.IsEnum)(_prisma_1.AbuseReportStatus),
    __metadata("design:type", String)
], UpdateReportStatusDto.prototype, "status", void 0);
class CreateModerationActionDto {
    targetSessionId;
    action;
    reason;
    durationHours;
}
exports.CreateModerationActionDto = CreateModerationActionDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateModerationActionDto.prototype, "targetSessionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: _prisma_1.ModerationActionType }),
    (0, class_validator_1.IsEnum)(_prisma_1.ModerationActionType),
    __metadata("design:type", String)
], CreateModerationActionDto.prototype, "action", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ maxLength: 500 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], CreateModerationActionDto.prototype, "reason", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Duration in hours for TEMP_BAN (default 24h)',
        example: 24,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(8760),
    __metadata("design:type", Number)
], CreateModerationActionDto.prototype, "durationHours", void 0);
//# sourceMappingURL=admin.dto.js.map