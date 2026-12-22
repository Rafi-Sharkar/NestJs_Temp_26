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
exports.BlockPeerDto = exports.ReportPeerDto = exports.RoomActionDto = exports.TypingDto = exports.SendChatMessageDto = exports.MatchCancelDto = exports.MatchStartDto = void 0;
const _prisma_1 = require("../../../../prisma/generated/client");
const class_validator_1 = require("class-validator");
class MatchStartDto {
    preferredLanguage;
    requestId;
}
exports.MatchStartDto = MatchStartDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(16),
    __metadata("design:type", String)
], MatchStartDto.prototype, "preferredLanguage", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], MatchStartDto.prototype, "requestId", void 0);
class MatchCancelDto {
    requestId;
}
exports.MatchCancelDto = MatchCancelDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], MatchCancelDto.prototype, "requestId", void 0);
class SendChatMessageDto {
    roomId;
    clientMessageId;
    text;
}
exports.SendChatMessageDto = SendChatMessageDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], SendChatMessageDto.prototype, "roomId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], SendChatMessageDto.prototype, "clientMessageId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], SendChatMessageDto.prototype, "text", void 0);
class TypingDto {
    roomId;
    isTyping;
}
exports.TypingDto = TypingDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], TypingDto.prototype, "roomId", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], TypingDto.prototype, "isTyping", void 0);
class RoomActionDto {
    roomId;
    reason;
    requestId;
}
exports.RoomActionDto = RoomActionDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], RoomActionDto.prototype, "roomId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], RoomActionDto.prototype, "reason", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], RoomActionDto.prototype, "requestId", void 0);
class ReportPeerDto {
    roomId;
    reason;
    description;
}
exports.ReportPeerDto = ReportPeerDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], ReportPeerDto.prototype, "roomId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(_prisma_1.AbuseReportReason),
    __metadata("design:type", String)
], ReportPeerDto.prototype, "reason", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], ReportPeerDto.prototype, "description", void 0);
class BlockPeerDto {
    roomId;
}
exports.BlockPeerDto = BlockPeerDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], BlockPeerDto.prototype, "roomId", void 0);
//# sourceMappingURL=socket-events.dto.js.map