import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { AdminRole } from '@prisma';
import { Request, Response } from 'express';
import { AdminAuditService } from './admin-audit.service';
import { AdminAuthService } from './admin-auth.service';
import { AdminModerationService } from './admin-moderation.service';
import { AdminRoles } from './decorators/admin-roles.decorator';
import {
  AdminLoginDto,
  CreateAdminUserDto,
  CreateModerationActionDto,
  ListReportsQueryDto,
  UpdateAdminUserDto,
  UpdateReportStatusDto,
} from './dto/admin.dto';
import {
  ADMIN_COOKIE_NAME,
  AdminAuthGuard,
  AuthenticatedAdmin,
} from './guards/admin-auth.guard';

type AdminRequest = Request & { admin: AuthenticatedAdmin };

@ApiTags('Admin Operations')
@ApiBearerAuth()
@Controller('api/v1/admin')
export class AdminController {
  constructor(
    private readonly authService: AdminAuthService,
    private readonly moderationService: AdminModerationService,
    private readonly auditService: AdminAuditService,
  ) {}

  @Post('auth/login')
  @HttpCode(HttpStatus.OK)
  @Throttle({ short: { limit: 5, ttl: 60000 } })
  @ApiOperation({ summary: 'Admin login' })
  async login(
    @Body() dto: AdminLoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.authService.login(dto);
    res.cookie(ADMIN_COOKIE_NAME, result.accessToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.COOKIE_SECURE === 'true',
      maxAge: 8 * 3600 * 1000,
      path: '/',
    });
    return result;
  }

  @Post('auth/logout')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AdminAuthGuard)
  @ApiOperation({ summary: 'Admin logout' })
  async logout(
    @Req() req: AdminRequest,
    @Res({ passthrough: true }) res: Response,
  ) {
    await this.auditService.log({
      adminId: req.admin.id,
      action: 'ADMIN_LOGOUT',
      targetType: 'AdminUser',
      targetId: req.admin.id,
    });
    res.clearCookie(ADMIN_COOKIE_NAME, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.COOKIE_SECURE === 'true',
      path: '/',
    });
    return { loggedOut: true };
  }

  @Get('auth/me')
  @UseGuards(AdminAuthGuard)
  @ApiOperation({ summary: 'Get authenticated admin profile' })
  me(@Req() req: AdminRequest) {
    return { admin: req.admin };
  }

  // --- Super Admin User & Role Management ---

  @Get('users')
  @UseGuards(AdminAuthGuard)
  @AdminRoles(AdminRole.SUPER_ADMIN)
  @ApiOperation({ summary: 'List admin accounts (SUPER_ADMIN only)' })
  listAdminUsers() {
    return this.authService.listAdminUsers();
  }

  @Post('users')
  @UseGuards(AdminAuthGuard)
  @AdminRoles(AdminRole.SUPER_ADMIN)
  @ApiOperation({
    summary: 'Create a new admin/operations/moderator user (SUPER_ADMIN only)',
  })
  createAdminUser(@Req() req: AdminRequest, @Body() dto: CreateAdminUserDto) {
    return this.authService.createAdminUser(req.admin.id, dto);
  }

  @Patch('users/:id')
  @UseGuards(AdminAuthGuard)
  @AdminRoles(AdminRole.SUPER_ADMIN)
  @ApiOperation({ summary: 'Update admin role or active status (SUPER_ADMIN only)' })
  updateAdminUser(
    @Req() req: AdminRequest,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAdminUserDto,
  ) {
    return this.authService.updateAdminUser(req.admin.id, id, dto);
  }

  // --- Moderation & Reports ---

  @Get('reports')
  @UseGuards(AdminAuthGuard)
  @AdminRoles(
    AdminRole.SUPER_ADMIN,
    AdminRole.OPERATIONS_ADMIN,
    AdminRole.MODERATOR,
    AdminRole.SUPPORT,
  )
  @ApiOperation({ summary: 'List abuse reports' })
  listReports(@Query() query: ListReportsQueryDto) {
    return this.moderationService.listReports(query);
  }

  @Get('reports/:id')
  @UseGuards(AdminAuthGuard)
  @AdminRoles(
    AdminRole.SUPER_ADMIN,
    AdminRole.OPERATIONS_ADMIN,
    AdminRole.MODERATOR,
    AdminRole.SUPPORT,
  )
  @ApiOperation({ summary: 'Get abuse report details' })
  getReport(@Param('id', ParseUUIDPipe) id: string) {
    return this.moderationService.getReportById(id);
  }

  @Patch('reports/:id')
  @UseGuards(AdminAuthGuard)
  @AdminRoles(AdminRole.SUPER_ADMIN, AdminRole.MODERATOR)
  @ApiOperation({ summary: 'Update abuse report status' })
  updateReport(
    @Req() req: AdminRequest,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateReportStatusDto,
  ) {
    return this.moderationService.updateReportStatus(req.admin.id, id, dto);
  }

  @Get('sessions')
  @UseGuards(AdminAuthGuard)
  @AdminRoles(
    AdminRole.SUPER_ADMIN,
    AdminRole.OPERATIONS_ADMIN,
    AdminRole.MODERATOR,
    AdminRole.SUPPORT,
  )
  @ApiOperation({ summary: 'List guest sessions (non-secret fields only)' })
  listSessions(
    @Query('limit') limit?: string,
    @Query('cursor') cursor?: string,
  ) {
    const parsedLimit = Math.min(Math.max(parseInt(limit ?? '50', 10) || 50, 1), 100);
    return this.moderationService.listGuestSessions(parsedLimit, cursor);
  }

  @Get('moderation/actions')
  @UseGuards(AdminAuthGuard)
  @AdminRoles(AdminRole.SUPER_ADMIN, AdminRole.MODERATOR)
  @ApiOperation({ summary: 'List moderation actions' })
  listModerationActions(
    @Query('limit') limit?: string,
    @Query('cursor') cursor?: string,
  ) {
    const parsedLimit = Math.min(Math.max(parseInt(limit ?? '50', 10) || 50, 1), 100);
    return this.moderationService.listModerationActions(parsedLimit, cursor);
  }

  @Post('moderation/actions')
  @UseGuards(AdminAuthGuard)
  @AdminRoles(AdminRole.SUPER_ADMIN, AdminRole.MODERATOR)
  @ApiOperation({
    summary: 'Apply moderation action (ban immediately disconnects active sockets)',
  })
  applyModerationAction(
    @Req() req: AdminRequest,
    @Body() dto: CreateModerationActionDto,
  ) {
    return this.moderationService.applyModerationAction(req.admin.id, dto);
  }

  // --- Operations Overview & Audit Logs ---

  @Get('audit-logs')
  @UseGuards(AdminAuthGuard)
  @AdminRoles(AdminRole.SUPER_ADMIN, AdminRole.OPERATIONS_ADMIN)
  @ApiOperation({ summary: 'List admin audit logs' })
  listAuditLogs(
    @Query('limit') limit?: string,
    @Query('cursor') cursor?: string,
  ) {
    const parsedLimit = Math.min(Math.max(parseInt(limit ?? '50', 10) || 50, 1), 100);
    return this.auditService.listLogs(parsedLimit, cursor);
  }

  @Get('analytics/overview')
  @UseGuards(AdminAuthGuard)
  @AdminRoles(AdminRole.SUPER_ADMIN, AdminRole.OPERATIONS_ADMIN)
  @ApiOperation({ summary: 'Live platform overview metrics' })
  getOverview() {
    return this.moderationService.getOverviewMetrics();
  }
}
