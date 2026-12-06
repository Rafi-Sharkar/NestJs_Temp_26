import { ENVEnum } from '@/common/enum/env.enum';
import { compressImageIfRequired } from '@/common/utils/file-compression.util';
import { AppError } from '@/core/error/handle-error.app';
import { PrismaService } from '@/lib/prisma/prisma.service';
import {
  DeleteObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { FileType } from '@prisma';
import * as fs from 'fs';
import path from 'node:path';
import { v4 as uuid } from 'uuid';

@Injectable()
export class S3Service {
  private s3: S3Client;
  private S3_BUCKET: string;
  private S3_REGION: string;
  private S3_ENDPOINT?: string;

  constructor(
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
  ) {
    this.S3_REGION = this.configService.getOrThrow(ENVEnum.S3_REGION);
    this.S3_BUCKET = this.configService.getOrThrow(ENVEnum.S3_BUCKET);
    this.S3_ENDPOINT = this.configService
      .get<string>(ENVEnum.S3_ENDPOINT)
      ?.replace(/\/+$/, '');

    this.s3 = new S3Client({
      region: this.S3_REGION,
      ...(this.S3_ENDPOINT && {
        endpoint: this.S3_ENDPOINT,
        forcePathStyle: true,
      }),
      credentials: {
        accessKeyId: this.configService.getOrThrow(ENVEnum.S3_ACCESS_KEY),
        secretAccessKey: this.configService.getOrThrow(ENVEnum.S3_SECRET_KEY),
      },
    });
  }

  private buildFileUrl(key: string): string {
    if (this.S3_ENDPOINT) {
      return `${this.S3_ENDPOINT}/${this.S3_BUCKET}/${key}`;
    }
    return `https://${this.S3_BUCKET}.s3.${this.S3_REGION}.amazonaws.com/${key}`;
  }

  private async uploadBuffer(
    key: string,
    buffer: Buffer,
    mimeType: string,
  ): Promise<string> {
    await this.s3.send(
      new PutObjectCommand({
        Bucket: this.S3_BUCKET,
        Key: key,
        Body: buffer,
        ContentType: mimeType,
      }),
    );

    return this.buildFileUrl(key);
  }

  private async deleteObject(key: string) {
    await this.s3.send(
      new DeleteObjectCommand({
        Bucket: this.S3_BUCKET,
        Key: key,
      }),
    );
  }

  async uploadFile(file: Express.Multer.File) {
    const processedFile = await compressImageIfRequired(file);
    const fileExt = processedFile.originalname.split('.').pop();
    const folder = this.getFolderByMimeType(processedFile.mimetype);
    const uniqueFileName = `${uuid()}.${fileExt}`;
    const s3Key = `${folder}/${uniqueFileName}`;

    // Upload to S3
    const fileUrl = await this.uploadBuffer(
      s3Key,
      processedFile.buffer,
      processedFile.mimetype,
    );

    // Save record in database
    const fileRecord = await this.prisma.client.fileInstance.create({
      data: {
        filename: uniqueFileName,
        originalFilename: processedFile.originalname,
        path: s3Key,
        url: fileUrl,
        fileType: this.getFileType(processedFile.mimetype),
        mimeType: processedFile.mimetype,
        size: processedFile.size,
      },
    });

    return fileRecord;
  }

  async deleteFile(id: string) {
    const file = await this.prisma.client.fileInstance.findUnique({
      where: { id },
    });

    if (!file) {
      throw new AppError(404, 'File not found');
    }

    await this.deleteObject(file.path);

    await this.prisma.client.fileInstance.delete({
      where: { id },
    });
  }

  async uploadFileByPath(filePath: string, originalName?: string) {
    if (!fs.existsSync(filePath)) {
      throw new AppError(404, `File not found at path: ${filePath}`);
    }

    const fileBuffer = fs.readFileSync(filePath);
    const fileExt = path.extname(originalName || filePath).slice(1); // remove dot
    const mimeType = this.getMimeTypeFromExtension(fileExt);
    const folder = this.getFolderByMimeType(mimeType);
    const uniqueFileName = `${uuid()}.${fileExt}`;
    const s3Key = `${folder}/${uniqueFileName}`;

    // Upload to S3
    const command = new PutObjectCommand({
      Bucket: this.S3_BUCKET,
      Key: s3Key,
      Body: fileBuffer,
      ContentType: mimeType,
    });

    await this.s3.send(command);

    // Construct file URL
    const fileUrl = this.buildFileUrl(s3Key);

    // Save record in DB
    const fileRecord = await this.prisma.client.fileInstance.create({
      data: {
        filename: uniqueFileName,
        originalFilename: originalName || path.basename(filePath),
        path: s3Key,
        url: fileUrl,
        fileType: this.getFileType(mimeType),
        mimeType,
        size: fileBuffer.length,
      },
    });

    // Delete file from disk
    fs.unlinkSync(filePath);

    return fileRecord;
  }

  getFolderByMimeType(mimeType: string): string {
    if (mimeType.startsWith('image/')) return 'images';
    if (mimeType.startsWith('audio/')) return 'audio';
    if (mimeType.startsWith('video/')) return 'videos';
    return 'documents';
  }

  getFileType(mimeType: string): FileType {
    if (mimeType.startsWith('image/')) return 'image';
    if (mimeType.startsWith('audio/')) return 'audio';
    if (mimeType.startsWith('video/')) return 'video';
    if (mimeType === 'application/pdf') return 'document';
    return 'any';
  }

  getMimeTypeFromExtension(ext: string): string {
    ext = ext.toLowerCase();
    switch (ext) {
      case 'jpg':
      case 'jpeg':
        return 'image/jpeg';
      case 'png':
        return 'image/png';
      case 'webp':
        return 'image/webp';
      case 'gif':
        return 'image/gif';
      case 'svg':
        return 'image/svg+xml';
      case 'mp4':
        return 'video/mp4';
      case 'webm':
        return 'video/webm';
      case 'ogg':
        return 'video/ogg';
      case 'mp3':
        return 'audio/mpeg';
      case 'wav':
        return 'audio/wav';
      case 'aac':
        return 'audio/aac';
      case 'pdf':
        return 'application/pdf';
      default:
        return 'application/octet-stream';
    }
  }
}
