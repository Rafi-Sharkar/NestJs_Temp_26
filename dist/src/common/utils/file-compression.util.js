"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.compressImageIfRequired = compressImageIfRequired;
const sharp_1 = __importDefault(require("sharp"));
async function compressImageIfRequired(file) {
    if (!file.mimetype.startsWith('image/') ||
        file.mimetype === 'image/svg+xml') {
        return file;
    }
    try {
        const webpBuffer = await (0, sharp_1.default)(file.buffer)
            .webp({ quality: 80 })
            .toBuffer();
        const lastDotIndex = file.originalname.lastIndexOf('.');
        const originalNameWithoutExt = lastDotIndex !== -1
            ? file.originalname.substring(0, lastDotIndex)
            : file.originalname;
        const webpOriginalName = `${originalNameWithoutExt}.webp`;
        return {
            ...file,
            buffer: webpBuffer,
            originalname: webpOriginalName,
            mimetype: 'image/webp',
            size: webpBuffer.length,
        };
    }
    catch (error) {
        console.error('Failed to compress image, uploading original file. Error:', error);
        return file;
    }
}
//# sourceMappingURL=file-compression.util.js.map