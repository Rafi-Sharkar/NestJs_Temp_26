import { AdminRole } from "../../../../prisma/generated/client";
export declare const ADMIN_ROLES_KEY = "admin_roles";
export declare const AdminRoles: (...roles: AdminRole[]) => import("@nestjs/common").CustomDecorator<string>;
