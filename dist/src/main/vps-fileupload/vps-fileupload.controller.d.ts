import { DeleteFileDto, DeleteMultipleFilesDto, FileUploadResponseDto } from './dto/vps-file-upload.dto';
import { VpsFileUploadService } from './vps-fileupload.service';
export declare class VpsFileUploadController {
    private readonly uploadService;
    constructor(uploadService: VpsFileUploadService);
    uploadSingle(file: Express.Multer.File): Promise<FileUploadResponseDto>;
    uploadMultiple(files: Express.Multer.File[]): Promise<import("./vps-fileupload.service").MultipleUploadResult>;
    deleteSingle(dto: DeleteFileDto): Promise<{
        message: string;
        filename: string;
    }>;
    deleteMultiple(dto: DeleteMultipleFilesDto): Promise<{
        deleted: number;
        failed: number;
        errors?: Array<{
            filename: string;
            error: string;
        }>;
        message: string;
    }>;
}
