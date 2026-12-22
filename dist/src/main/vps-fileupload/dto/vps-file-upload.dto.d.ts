export declare class DeleteFileDto {
    filename: string;
}
export declare class DeleteMultipleFilesDto {
    filenames: string[];
}
export declare class FileUploadResponseDto {
    filename: string;
    url: string;
    size: number;
}
export declare class MultipleFileUploadResponseDto {
    files: string[];
    total: number;
    success: number;
    failed: number;
    errors?: Array<{
        filename: string;
        error: string;
    }>;
}
