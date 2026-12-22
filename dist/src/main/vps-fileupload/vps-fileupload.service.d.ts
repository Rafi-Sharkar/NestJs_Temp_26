import { ConfigService } from '@nestjs/config';
export interface FileUploadResult {
    filename: string;
    url: string;
    size: number;
}
export interface MultipleUploadResult {
    files: string[];
    total: number;
    success: number;
    failed: number;
    errors?: Array<{
        filename: string;
        error: string;
    }>;
}
export declare class VpsFileUploadService {
    private configService;
    private readonly uploadsPath;
    private readonly baseUrl;
    constructor(configService: ConfigService);
    private ensureUploadDirectory;
    uploadFile(file: Express.Multer.File): Promise<FileUploadResult>;
    uploadMultiple(files: Express.Multer.File[]): Promise<MultipleUploadResult>;
    deleteFile(filename: string): Promise<void>;
    deleteMultiple(filenames: string[]): Promise<{
        deleted: number;
        failed: number;
        errors?: Array<{
            filename: string;
            error: string;
        }>;
    }>;
    extractFilename(url: string): string;
}
