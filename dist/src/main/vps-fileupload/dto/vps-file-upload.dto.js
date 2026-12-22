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
exports.MultipleFileUploadResponseDto = exports.FileUploadResponseDto = exports.DeleteMultipleFilesDto = exports.DeleteFileDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class DeleteFileDto {
    filename;
}
exports.DeleteFileDto = DeleteFileDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Filename to delete',
        example: '1234567890_image.jpg',
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DeleteFileDto.prototype, "filename", void 0);
class DeleteMultipleFilesDto {
    filenames;
}
exports.DeleteMultipleFilesDto = DeleteMultipleFilesDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Array of filenames to delete',
        type: [String],
        example: ['1234567890_file1.jpg', '1234567891_file2.png'],
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], DeleteMultipleFilesDto.prototype, "filenames", void 0);
class FileUploadResponseDto {
    filename;
    url;
    size;
}
exports.FileUploadResponseDto = FileUploadResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '1234567890_image.jpg' }),
    __metadata("design:type", String)
], FileUploadResponseDto.prototype, "filename", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'http://localhost:3000/uploads/1234567890_image.jpg',
    }),
    __metadata("design:type", String)
], FileUploadResponseDto.prototype, "url", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 102400 }),
    __metadata("design:type", Number)
], FileUploadResponseDto.prototype, "size", void 0);
class MultipleFileUploadResponseDto {
    files;
    total;
    success;
    failed;
    errors;
}
exports.MultipleFileUploadResponseDto = MultipleFileUploadResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: ['https://api.naqel.app/uploads/a.jpg'],
        type: [String],
    }),
    __metadata("design:type", Array)
], MultipleFileUploadResponseDto.prototype, "files", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], MultipleFileUploadResponseDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], MultipleFileUploadResponseDto.prototype, "success", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], MultipleFileUploadResponseDto.prototype, "failed", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    __metadata("design:type", Array)
], MultipleFileUploadResponseDto.prototype, "errors", void 0);
//# sourceMappingURL=vps-file-upload.dto.js.map