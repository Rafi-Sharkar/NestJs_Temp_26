"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VpsFileUploadService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const fs = __importStar(require("fs/promises"));
const path = __importStar(require("path"));
const file_compression_util_1 = require("../../common/utils/file-compression.util");
let VpsFileUploadService = class VpsFileUploadService {
    configService;
    uploadsPath;
    baseUrl;
    constructor(configService) {
        this.configService = configService;
        this.uploadsPath =
            this.configService.get('UPLOAD_PATH') ||
                path.join(process.cwd(), 'uploads');
        this.baseUrl =
            this.configService.get('BASE_URL') || 'https://api.naqel.app';
        this.ensureUploadDirectory();
    }
    async ensureUploadDirectory() {
        try {
            await fs.access(this.uploadsPath);
        }
        catch {
            await fs.mkdir(this.uploadsPath, { recursive: true });
        }
    }
    async uploadFile(file) {
        const processedFile = await (0, file_compression_util_1.compressImageIfRequired)(file);
        const filename = `${Date.now()}_${processedFile.originalname.replace(/\s+/g, '_')}`;
        const filepath = path.join(this.uploadsPath, filename);
        try {
            await fs.writeFile(filepath, processedFile.buffer);
            return {
                filename,
                url: `${this.baseUrl}/uploads/${filename}`,
                size: processedFile.size,
            };
        }
        catch (error) {
            throw new common_1.InternalServerErrorException(`Failed to upload file: ${error.message}`);
        }
    }
    async uploadMultiple(files) {
        const results = [];
        const errors = [];
        await Promise.allSettled(files.map((file) => this.uploadFile(file))).then((outcomes) => {
            outcomes.forEach((outcome, index) => {
                if (outcome.status === 'fulfilled') {
                    results.push(outcome.value);
                }
                else {
                    errors.push({
                        filename: files[index].originalname,
                        error: outcome.reason?.message || 'Upload failed',
                    });
                }
            });
        });
        return {
            files: results.map((file) => file.url),
            total: files.length,
            success: results.length,
            failed: errors.length,
            ...(errors.length > 0 && { errors }),
        };
    }
    async deleteFile(filename) {
        const filepath = path.join(this.uploadsPath, filename);
        try {
            await fs.access(filepath);
            await fs.unlink(filepath);
        }
        catch (error) {
            if (error.code !== 'ENOENT') {
                throw new common_1.InternalServerErrorException(`Failed to delete file: ${error.message}`);
            }
        }
    }
    async deleteMultiple(filenames) {
        const errors = [];
        let deleted = 0;
        await Promise.allSettled(filenames.map((filename) => this.deleteFile(filename))).then((outcomes) => {
            outcomes.forEach((outcome, index) => {
                if (outcome.status === 'fulfilled') {
                    deleted++;
                }
                else {
                    errors.push({
                        filename: filenames[index],
                        error: outcome.reason?.message || 'Deletion failed',
                    });
                }
            });
        });
        return {
            deleted,
            failed: errors.length,
            ...(errors.length > 0 && { errors }),
        };
    }
    extractFilename(url) {
        return url.split('/').pop() || '';
    }
};
exports.VpsFileUploadService = VpsFileUploadService;
exports.VpsFileUploadService = VpsFileUploadService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], VpsFileUploadService);
//# sourceMappingURL=vps-fileupload.service.js.map