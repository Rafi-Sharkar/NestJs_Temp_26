import { ENVEnum } from '@/common/enum/env.enum';
import { PrismaService } from '@/lib/prisma/prisma.service';
import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
  OnModuleInit,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { AdminRole } from '@prisma';
import * as bcrypt from 'bcrypt';
import { AdminAuditService } from './admin-audit.service';
import {
  AdminLoginDto,
  CreateAdminUserDto,
  UpdateAdminUserDto,
} from './dto/admin.dto';
import { AdminJwtPayload } from './guards/admin-auth.guard';

const BCRYPT_ROUNDS = 12;

@Injectable()
export class AdminAuthService implements OnModuleInit {
  private readonly logger = new Logger(AdminAuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly auditService: AdminAuditService,
  ) {}

  async onModuleInit(): Promise<void> {
    await this.seedInitialSuperAdmin();
  }

  private async seedInitialSuperAdmin(): Promise<void> {
    const email = this.configService.get<string>(ENVEnum.SUPER_ADMIN_EMAIL);
    const password = this.configService.get<string>(ENVEnum.SUPER_ADMIN_PASS);

    if (!email || !password) {
      return;
    }

    const existingSuperAdmin = await this.prisma.client.adminUser.findFirst({
      where: { role: AdminRole.SUPER_ADMIN },
      select: { id: true },
    });

    if (existingSuperAdmin) {
      return;
    }

    const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
    await this.prisma.client.adminUser.create({
      data: {
        email: email.trim().toLowerCase(),
        passwordHash,
        role: AdminRole.SUPER_ADMIN,
        isActive: true,
      },
    });
    this.logger.log(`Seeded initial SUPER_ADMIN account: ${email}`);
  }

  async login(dto: AdminLoginDto) {
    const normalizedEmail = dto.email.trim().toLowerCase();
    const admin = await this.prisma.client.adminUser.findUnique({
      where: { email: normalizedEmail },
    });

    if (!admin || !admin.isActive) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const passwordValid = await bcrypt.compare(dto.password, admin.passwordHash);
    if (!passwordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    await this.prisma.client.adminUser.update({
      where: { id: admin.id },
      data: { lastLoginAt: new Date() },
    });

    const secret =
      this.configService.get<string>('ADMIN_SESSION_SECRET') ??
      this.configService.getOrThrow<string>(ENVEnum.JWT_SECRET);

    const payload: AdminJwtPayload = {
      sub: admin.id,
      email: admin.email,
      role: admin.role,
      type: 'admin',
    };

    const accessToken = await this.jwtService.signAsync(payload, {
      secret,
      expiresIn: '8h',
    });

    await this.auditService.log({
      adminId: admin.id,
      action: 'ADMIN_LOGIN',
      targetType: 'AdminUser',
      targetId: admin.id,
    });

    return {
      accessToken,
      admin: {
        id: admin.id,
        email: admin.email,
        role: admin.role,
        mfaEnabled: admin.mfaEnabled,
      },
    };
  }

  async listAdminUsers() {
    return this.prisma.client.adminUser.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        email: true,
        role: true,
        mfaEnabled: true,
        isActive: true,
        lastLoginAt: true,
        createdAt: true,
      },
    });
  }

  async createAdminUser(actorAdminId: string, dto: CreateAdminUserDto) {
    const email = dto.email.trim().toLowerCase();
    const existing = await this.prisma.client.adminUser.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existing) {
      throw new ConflictException('Admin with this email already exists');
    }

    const passwordHash = await bcrypt.hash(dto.password, BCRYPT_ROUNDS);
    const created = await this.prisma.client.adminUser.create({
      data: {
        email,
        passwordHash,
        role: dto.role,
        isActive: true,
      },
      select: {
        id: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });

    await this.auditService.log({
      adminId: actorAdminId,
      action: 'ADMIN_USER_CREATED',
      targetType: 'AdminUser',
      targetId: created.id,
      metadata: { email: created.email, role: created.role },
    });

    return created;
  }

  async updateAdminUser(
    actorAdminId: string,
    targetAdminId: string,
    dto: UpdateAdminUserDto,
  ) {
    const existing = await this.prisma.client.adminUser.findUnique({
      where: { id: targetAdminId },
      select: { id: true, role: true, isActive: true },
    });

    if (!existing) {
      throw new NotFoundException('Admin user not found');
    }

    const updated = await this.prisma.client.adminUser.update({
      where: { id: targetAdminId },
      data: {
        ...(dto.role !== undefined ? { role: dto.role } : {}),
        ...(dto.isActive !== undefined ? { isActive: dto.isActive } : {}),
      },
      select: {
        id: true,
        email: true,
        role: true,
        isActive: true,
        updatedAt: true,
      },
    });

    await this.auditService.log({
      adminId: actorAdminId,
      action: 'ADMIN_USER_UPDATED',
      targetType: 'AdminUser',
      targetId: targetAdminId,
      metadata: { role: updated.role, isActive: updated.isActive },
    });

    return updated;
  }
}
