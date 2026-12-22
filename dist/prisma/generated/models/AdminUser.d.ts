import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
export type AdminUserModel = runtime.Types.Result.DefaultSelection<Prisma.$AdminUserPayload>;
export type AggregateAdminUser = {
    _count: AdminUserCountAggregateOutputType | null;
    _min: AdminUserMinAggregateOutputType | null;
    _max: AdminUserMaxAggregateOutputType | null;
};
export type AdminUserMinAggregateOutputType = {
    id: string | null;
    email: string | null;
    passwordHash: string | null;
    role: $Enums.AdminRole | null;
    mfaEnabled: boolean | null;
    mfaSecretEnc: string | null;
    isActive: boolean | null;
    lastLoginAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AdminUserMaxAggregateOutputType = {
    id: string | null;
    email: string | null;
    passwordHash: string | null;
    role: $Enums.AdminRole | null;
    mfaEnabled: boolean | null;
    mfaSecretEnc: string | null;
    isActive: boolean | null;
    lastLoginAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AdminUserCountAggregateOutputType = {
    id: number;
    email: number;
    passwordHash: number;
    role: number;
    mfaEnabled: number;
    mfaSecretEnc: number;
    isActive: number;
    lastLoginAt: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type AdminUserMinAggregateInputType = {
    id?: true;
    email?: true;
    passwordHash?: true;
    role?: true;
    mfaEnabled?: true;
    mfaSecretEnc?: true;
    isActive?: true;
    lastLoginAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AdminUserMaxAggregateInputType = {
    id?: true;
    email?: true;
    passwordHash?: true;
    role?: true;
    mfaEnabled?: true;
    mfaSecretEnc?: true;
    isActive?: true;
    lastLoginAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AdminUserCountAggregateInputType = {
    id?: true;
    email?: true;
    passwordHash?: true;
    role?: true;
    mfaEnabled?: true;
    mfaSecretEnc?: true;
    isActive?: true;
    lastLoginAt?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type AdminUserAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AdminUserWhereInput;
    orderBy?: Prisma.AdminUserOrderByWithRelationInput | Prisma.AdminUserOrderByWithRelationInput[];
    cursor?: Prisma.AdminUserWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AdminUserCountAggregateInputType;
    _min?: AdminUserMinAggregateInputType;
    _max?: AdminUserMaxAggregateInputType;
};
export type GetAdminUserAggregateType<T extends AdminUserAggregateArgs> = {
    [P in keyof T & keyof AggregateAdminUser]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAdminUser[P]> : Prisma.GetScalarType<T[P], AggregateAdminUser[P]>;
};
export type AdminUserGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AdminUserWhereInput;
    orderBy?: Prisma.AdminUserOrderByWithAggregationInput | Prisma.AdminUserOrderByWithAggregationInput[];
    by: Prisma.AdminUserScalarFieldEnum[] | Prisma.AdminUserScalarFieldEnum;
    having?: Prisma.AdminUserScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AdminUserCountAggregateInputType | true;
    _min?: AdminUserMinAggregateInputType;
    _max?: AdminUserMaxAggregateInputType;
};
export type AdminUserGroupByOutputType = {
    id: string;
    email: string;
    passwordHash: string;
    role: $Enums.AdminRole;
    mfaEnabled: boolean;
    mfaSecretEnc: string | null;
    isActive: boolean;
    lastLoginAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
    _count: AdminUserCountAggregateOutputType | null;
    _min: AdminUserMinAggregateOutputType | null;
    _max: AdminUserMaxAggregateOutputType | null;
};
export type GetAdminUserGroupByPayload<T extends AdminUserGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AdminUserGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AdminUserGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AdminUserGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AdminUserGroupByOutputType[P]>;
}>>;
export type AdminUserWhereInput = {
    AND?: Prisma.AdminUserWhereInput | Prisma.AdminUserWhereInput[];
    OR?: Prisma.AdminUserWhereInput[];
    NOT?: Prisma.AdminUserWhereInput | Prisma.AdminUserWhereInput[];
    id?: Prisma.StringFilter<"AdminUser"> | string;
    email?: Prisma.StringFilter<"AdminUser"> | string;
    passwordHash?: Prisma.StringFilter<"AdminUser"> | string;
    role?: Prisma.EnumAdminRoleFilter<"AdminUser"> | $Enums.AdminRole;
    mfaEnabled?: Prisma.BoolFilter<"AdminUser"> | boolean;
    mfaSecretEnc?: Prisma.StringNullableFilter<"AdminUser"> | string | null;
    isActive?: Prisma.BoolFilter<"AdminUser"> | boolean;
    lastLoginAt?: Prisma.DateTimeNullableFilter<"AdminUser"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"AdminUser"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AdminUser"> | Date | string;
    moderationActions?: Prisma.ModerationActionListRelationFilter;
    auditLogs?: Prisma.AdminAuditLogListRelationFilter;
    reviewedReports?: Prisma.AbuseReportListRelationFilter;
};
export type AdminUserOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    mfaEnabled?: Prisma.SortOrder;
    mfaSecretEnc?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    lastLoginAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    moderationActions?: Prisma.ModerationActionOrderByRelationAggregateInput;
    auditLogs?: Prisma.AdminAuditLogOrderByRelationAggregateInput;
    reviewedReports?: Prisma.AbuseReportOrderByRelationAggregateInput;
};
export type AdminUserWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    email?: string;
    AND?: Prisma.AdminUserWhereInput | Prisma.AdminUserWhereInput[];
    OR?: Prisma.AdminUserWhereInput[];
    NOT?: Prisma.AdminUserWhereInput | Prisma.AdminUserWhereInput[];
    passwordHash?: Prisma.StringFilter<"AdminUser"> | string;
    role?: Prisma.EnumAdminRoleFilter<"AdminUser"> | $Enums.AdminRole;
    mfaEnabled?: Prisma.BoolFilter<"AdminUser"> | boolean;
    mfaSecretEnc?: Prisma.StringNullableFilter<"AdminUser"> | string | null;
    isActive?: Prisma.BoolFilter<"AdminUser"> | boolean;
    lastLoginAt?: Prisma.DateTimeNullableFilter<"AdminUser"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"AdminUser"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AdminUser"> | Date | string;
    moderationActions?: Prisma.ModerationActionListRelationFilter;
    auditLogs?: Prisma.AdminAuditLogListRelationFilter;
    reviewedReports?: Prisma.AbuseReportListRelationFilter;
}, "id" | "email">;
export type AdminUserOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    mfaEnabled?: Prisma.SortOrder;
    mfaSecretEnc?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    lastLoginAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.AdminUserCountOrderByAggregateInput;
    _max?: Prisma.AdminUserMaxOrderByAggregateInput;
    _min?: Prisma.AdminUserMinOrderByAggregateInput;
};
export type AdminUserScalarWhereWithAggregatesInput = {
    AND?: Prisma.AdminUserScalarWhereWithAggregatesInput | Prisma.AdminUserScalarWhereWithAggregatesInput[];
    OR?: Prisma.AdminUserScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AdminUserScalarWhereWithAggregatesInput | Prisma.AdminUserScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"AdminUser"> | string;
    email?: Prisma.StringWithAggregatesFilter<"AdminUser"> | string;
    passwordHash?: Prisma.StringWithAggregatesFilter<"AdminUser"> | string;
    role?: Prisma.EnumAdminRoleWithAggregatesFilter<"AdminUser"> | $Enums.AdminRole;
    mfaEnabled?: Prisma.BoolWithAggregatesFilter<"AdminUser"> | boolean;
    mfaSecretEnc?: Prisma.StringNullableWithAggregatesFilter<"AdminUser"> | string | null;
    isActive?: Prisma.BoolWithAggregatesFilter<"AdminUser"> | boolean;
    lastLoginAt?: Prisma.DateTimeNullableWithAggregatesFilter<"AdminUser"> | Date | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"AdminUser"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"AdminUser"> | Date | string;
};
export type AdminUserCreateInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AdminRole;
    mfaEnabled?: boolean;
    mfaSecretEnc?: string | null;
    isActive?: boolean;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    moderationActions?: Prisma.ModerationActionCreateNestedManyWithoutAdminInput;
    auditLogs?: Prisma.AdminAuditLogCreateNestedManyWithoutAdminInput;
    reviewedReports?: Prisma.AbuseReportCreateNestedManyWithoutReviewedByAdminInput;
};
export type AdminUserUncheckedCreateInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AdminRole;
    mfaEnabled?: boolean;
    mfaSecretEnc?: string | null;
    isActive?: boolean;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    moderationActions?: Prisma.ModerationActionUncheckedCreateNestedManyWithoutAdminInput;
    auditLogs?: Prisma.AdminAuditLogUncheckedCreateNestedManyWithoutAdminInput;
    reviewedReports?: Prisma.AbuseReportUncheckedCreateNestedManyWithoutReviewedByAdminInput;
};
export type AdminUserUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAdminRoleFieldUpdateOperationsInput | $Enums.AdminRole;
    mfaEnabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    mfaSecretEnc?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    moderationActions?: Prisma.ModerationActionUpdateManyWithoutAdminNestedInput;
    auditLogs?: Prisma.AdminAuditLogUpdateManyWithoutAdminNestedInput;
    reviewedReports?: Prisma.AbuseReportUpdateManyWithoutReviewedByAdminNestedInput;
};
export type AdminUserUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAdminRoleFieldUpdateOperationsInput | $Enums.AdminRole;
    mfaEnabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    mfaSecretEnc?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    moderationActions?: Prisma.ModerationActionUncheckedUpdateManyWithoutAdminNestedInput;
    auditLogs?: Prisma.AdminAuditLogUncheckedUpdateManyWithoutAdminNestedInput;
    reviewedReports?: Prisma.AbuseReportUncheckedUpdateManyWithoutReviewedByAdminNestedInput;
};
export type AdminUserCreateManyInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AdminRole;
    mfaEnabled?: boolean;
    mfaSecretEnc?: string | null;
    isActive?: boolean;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AdminUserUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAdminRoleFieldUpdateOperationsInput | $Enums.AdminRole;
    mfaEnabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    mfaSecretEnc?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AdminUserUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAdminRoleFieldUpdateOperationsInput | $Enums.AdminRole;
    mfaEnabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    mfaSecretEnc?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AdminUserCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    mfaEnabled?: Prisma.SortOrder;
    mfaSecretEnc?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    lastLoginAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AdminUserMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    mfaEnabled?: Prisma.SortOrder;
    mfaSecretEnc?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    lastLoginAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AdminUserMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    mfaEnabled?: Prisma.SortOrder;
    mfaSecretEnc?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    lastLoginAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AdminUserNullableScalarRelationFilter = {
    is?: Prisma.AdminUserWhereInput | null;
    isNot?: Prisma.AdminUserWhereInput | null;
};
export type AdminUserScalarRelationFilter = {
    is?: Prisma.AdminUserWhereInput;
    isNot?: Prisma.AdminUserWhereInput;
};
export type EnumAdminRoleFieldUpdateOperationsInput = {
    set?: $Enums.AdminRole;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type AdminUserCreateNestedOneWithoutReviewedReportsInput = {
    create?: Prisma.XOR<Prisma.AdminUserCreateWithoutReviewedReportsInput, Prisma.AdminUserUncheckedCreateWithoutReviewedReportsInput>;
    connectOrCreate?: Prisma.AdminUserCreateOrConnectWithoutReviewedReportsInput;
    connect?: Prisma.AdminUserWhereUniqueInput;
};
export type AdminUserUpdateOneWithoutReviewedReportsNestedInput = {
    create?: Prisma.XOR<Prisma.AdminUserCreateWithoutReviewedReportsInput, Prisma.AdminUserUncheckedCreateWithoutReviewedReportsInput>;
    connectOrCreate?: Prisma.AdminUserCreateOrConnectWithoutReviewedReportsInput;
    upsert?: Prisma.AdminUserUpsertWithoutReviewedReportsInput;
    disconnect?: Prisma.AdminUserWhereInput | boolean;
    delete?: Prisma.AdminUserWhereInput | boolean;
    connect?: Prisma.AdminUserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AdminUserUpdateToOneWithWhereWithoutReviewedReportsInput, Prisma.AdminUserUpdateWithoutReviewedReportsInput>, Prisma.AdminUserUncheckedUpdateWithoutReviewedReportsInput>;
};
export type AdminUserCreateNestedOneWithoutModerationActionsInput = {
    create?: Prisma.XOR<Prisma.AdminUserCreateWithoutModerationActionsInput, Prisma.AdminUserUncheckedCreateWithoutModerationActionsInput>;
    connectOrCreate?: Prisma.AdminUserCreateOrConnectWithoutModerationActionsInput;
    connect?: Prisma.AdminUserWhereUniqueInput;
};
export type AdminUserUpdateOneRequiredWithoutModerationActionsNestedInput = {
    create?: Prisma.XOR<Prisma.AdminUserCreateWithoutModerationActionsInput, Prisma.AdminUserUncheckedCreateWithoutModerationActionsInput>;
    connectOrCreate?: Prisma.AdminUserCreateOrConnectWithoutModerationActionsInput;
    upsert?: Prisma.AdminUserUpsertWithoutModerationActionsInput;
    connect?: Prisma.AdminUserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AdminUserUpdateToOneWithWhereWithoutModerationActionsInput, Prisma.AdminUserUpdateWithoutModerationActionsInput>, Prisma.AdminUserUncheckedUpdateWithoutModerationActionsInput>;
};
export type AdminUserCreateNestedOneWithoutAuditLogsInput = {
    create?: Prisma.XOR<Prisma.AdminUserCreateWithoutAuditLogsInput, Prisma.AdminUserUncheckedCreateWithoutAuditLogsInput>;
    connectOrCreate?: Prisma.AdminUserCreateOrConnectWithoutAuditLogsInput;
    connect?: Prisma.AdminUserWhereUniqueInput;
};
export type AdminUserUpdateOneRequiredWithoutAuditLogsNestedInput = {
    create?: Prisma.XOR<Prisma.AdminUserCreateWithoutAuditLogsInput, Prisma.AdminUserUncheckedCreateWithoutAuditLogsInput>;
    connectOrCreate?: Prisma.AdminUserCreateOrConnectWithoutAuditLogsInput;
    upsert?: Prisma.AdminUserUpsertWithoutAuditLogsInput;
    connect?: Prisma.AdminUserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AdminUserUpdateToOneWithWhereWithoutAuditLogsInput, Prisma.AdminUserUpdateWithoutAuditLogsInput>, Prisma.AdminUserUncheckedUpdateWithoutAuditLogsInput>;
};
export type AdminUserCreateWithoutReviewedReportsInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AdminRole;
    mfaEnabled?: boolean;
    mfaSecretEnc?: string | null;
    isActive?: boolean;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    moderationActions?: Prisma.ModerationActionCreateNestedManyWithoutAdminInput;
    auditLogs?: Prisma.AdminAuditLogCreateNestedManyWithoutAdminInput;
};
export type AdminUserUncheckedCreateWithoutReviewedReportsInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AdminRole;
    mfaEnabled?: boolean;
    mfaSecretEnc?: string | null;
    isActive?: boolean;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    moderationActions?: Prisma.ModerationActionUncheckedCreateNestedManyWithoutAdminInput;
    auditLogs?: Prisma.AdminAuditLogUncheckedCreateNestedManyWithoutAdminInput;
};
export type AdminUserCreateOrConnectWithoutReviewedReportsInput = {
    where: Prisma.AdminUserWhereUniqueInput;
    create: Prisma.XOR<Prisma.AdminUserCreateWithoutReviewedReportsInput, Prisma.AdminUserUncheckedCreateWithoutReviewedReportsInput>;
};
export type AdminUserUpsertWithoutReviewedReportsInput = {
    update: Prisma.XOR<Prisma.AdminUserUpdateWithoutReviewedReportsInput, Prisma.AdminUserUncheckedUpdateWithoutReviewedReportsInput>;
    create: Prisma.XOR<Prisma.AdminUserCreateWithoutReviewedReportsInput, Prisma.AdminUserUncheckedCreateWithoutReviewedReportsInput>;
    where?: Prisma.AdminUserWhereInput;
};
export type AdminUserUpdateToOneWithWhereWithoutReviewedReportsInput = {
    where?: Prisma.AdminUserWhereInput;
    data: Prisma.XOR<Prisma.AdminUserUpdateWithoutReviewedReportsInput, Prisma.AdminUserUncheckedUpdateWithoutReviewedReportsInput>;
};
export type AdminUserUpdateWithoutReviewedReportsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAdminRoleFieldUpdateOperationsInput | $Enums.AdminRole;
    mfaEnabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    mfaSecretEnc?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    moderationActions?: Prisma.ModerationActionUpdateManyWithoutAdminNestedInput;
    auditLogs?: Prisma.AdminAuditLogUpdateManyWithoutAdminNestedInput;
};
export type AdminUserUncheckedUpdateWithoutReviewedReportsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAdminRoleFieldUpdateOperationsInput | $Enums.AdminRole;
    mfaEnabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    mfaSecretEnc?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    moderationActions?: Prisma.ModerationActionUncheckedUpdateManyWithoutAdminNestedInput;
    auditLogs?: Prisma.AdminAuditLogUncheckedUpdateManyWithoutAdminNestedInput;
};
export type AdminUserCreateWithoutModerationActionsInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AdminRole;
    mfaEnabled?: boolean;
    mfaSecretEnc?: string | null;
    isActive?: boolean;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    auditLogs?: Prisma.AdminAuditLogCreateNestedManyWithoutAdminInput;
    reviewedReports?: Prisma.AbuseReportCreateNestedManyWithoutReviewedByAdminInput;
};
export type AdminUserUncheckedCreateWithoutModerationActionsInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AdminRole;
    mfaEnabled?: boolean;
    mfaSecretEnc?: string | null;
    isActive?: boolean;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    auditLogs?: Prisma.AdminAuditLogUncheckedCreateNestedManyWithoutAdminInput;
    reviewedReports?: Prisma.AbuseReportUncheckedCreateNestedManyWithoutReviewedByAdminInput;
};
export type AdminUserCreateOrConnectWithoutModerationActionsInput = {
    where: Prisma.AdminUserWhereUniqueInput;
    create: Prisma.XOR<Prisma.AdminUserCreateWithoutModerationActionsInput, Prisma.AdminUserUncheckedCreateWithoutModerationActionsInput>;
};
export type AdminUserUpsertWithoutModerationActionsInput = {
    update: Prisma.XOR<Prisma.AdminUserUpdateWithoutModerationActionsInput, Prisma.AdminUserUncheckedUpdateWithoutModerationActionsInput>;
    create: Prisma.XOR<Prisma.AdminUserCreateWithoutModerationActionsInput, Prisma.AdminUserUncheckedCreateWithoutModerationActionsInput>;
    where?: Prisma.AdminUserWhereInput;
};
export type AdminUserUpdateToOneWithWhereWithoutModerationActionsInput = {
    where?: Prisma.AdminUserWhereInput;
    data: Prisma.XOR<Prisma.AdminUserUpdateWithoutModerationActionsInput, Prisma.AdminUserUncheckedUpdateWithoutModerationActionsInput>;
};
export type AdminUserUpdateWithoutModerationActionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAdminRoleFieldUpdateOperationsInput | $Enums.AdminRole;
    mfaEnabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    mfaSecretEnc?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    auditLogs?: Prisma.AdminAuditLogUpdateManyWithoutAdminNestedInput;
    reviewedReports?: Prisma.AbuseReportUpdateManyWithoutReviewedByAdminNestedInput;
};
export type AdminUserUncheckedUpdateWithoutModerationActionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAdminRoleFieldUpdateOperationsInput | $Enums.AdminRole;
    mfaEnabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    mfaSecretEnc?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    auditLogs?: Prisma.AdminAuditLogUncheckedUpdateManyWithoutAdminNestedInput;
    reviewedReports?: Prisma.AbuseReportUncheckedUpdateManyWithoutReviewedByAdminNestedInput;
};
export type AdminUserCreateWithoutAuditLogsInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AdminRole;
    mfaEnabled?: boolean;
    mfaSecretEnc?: string | null;
    isActive?: boolean;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    moderationActions?: Prisma.ModerationActionCreateNestedManyWithoutAdminInput;
    reviewedReports?: Prisma.AbuseReportCreateNestedManyWithoutReviewedByAdminInput;
};
export type AdminUserUncheckedCreateWithoutAuditLogsInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AdminRole;
    mfaEnabled?: boolean;
    mfaSecretEnc?: string | null;
    isActive?: boolean;
    lastLoginAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    moderationActions?: Prisma.ModerationActionUncheckedCreateNestedManyWithoutAdminInput;
    reviewedReports?: Prisma.AbuseReportUncheckedCreateNestedManyWithoutReviewedByAdminInput;
};
export type AdminUserCreateOrConnectWithoutAuditLogsInput = {
    where: Prisma.AdminUserWhereUniqueInput;
    create: Prisma.XOR<Prisma.AdminUserCreateWithoutAuditLogsInput, Prisma.AdminUserUncheckedCreateWithoutAuditLogsInput>;
};
export type AdminUserUpsertWithoutAuditLogsInput = {
    update: Prisma.XOR<Prisma.AdminUserUpdateWithoutAuditLogsInput, Prisma.AdminUserUncheckedUpdateWithoutAuditLogsInput>;
    create: Prisma.XOR<Prisma.AdminUserCreateWithoutAuditLogsInput, Prisma.AdminUserUncheckedCreateWithoutAuditLogsInput>;
    where?: Prisma.AdminUserWhereInput;
};
export type AdminUserUpdateToOneWithWhereWithoutAuditLogsInput = {
    where?: Prisma.AdminUserWhereInput;
    data: Prisma.XOR<Prisma.AdminUserUpdateWithoutAuditLogsInput, Prisma.AdminUserUncheckedUpdateWithoutAuditLogsInput>;
};
export type AdminUserUpdateWithoutAuditLogsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAdminRoleFieldUpdateOperationsInput | $Enums.AdminRole;
    mfaEnabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    mfaSecretEnc?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    moderationActions?: Prisma.ModerationActionUpdateManyWithoutAdminNestedInput;
    reviewedReports?: Prisma.AbuseReportUpdateManyWithoutReviewedByAdminNestedInput;
};
export type AdminUserUncheckedUpdateWithoutAuditLogsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAdminRoleFieldUpdateOperationsInput | $Enums.AdminRole;
    mfaEnabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    mfaSecretEnc?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastLoginAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    moderationActions?: Prisma.ModerationActionUncheckedUpdateManyWithoutAdminNestedInput;
    reviewedReports?: Prisma.AbuseReportUncheckedUpdateManyWithoutReviewedByAdminNestedInput;
};
export type AdminUserCountOutputType = {
    moderationActions: number;
    auditLogs: number;
    reviewedReports: number;
};
export type AdminUserCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    moderationActions?: boolean | AdminUserCountOutputTypeCountModerationActionsArgs;
    auditLogs?: boolean | AdminUserCountOutputTypeCountAuditLogsArgs;
    reviewedReports?: boolean | AdminUserCountOutputTypeCountReviewedReportsArgs;
};
export type AdminUserCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserCountOutputTypeSelect<ExtArgs> | null;
};
export type AdminUserCountOutputTypeCountModerationActionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ModerationActionWhereInput;
};
export type AdminUserCountOutputTypeCountAuditLogsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AdminAuditLogWhereInput;
};
export type AdminUserCountOutputTypeCountReviewedReportsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AbuseReportWhereInput;
};
export type AdminUserSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    email?: boolean;
    passwordHash?: boolean;
    role?: boolean;
    mfaEnabled?: boolean;
    mfaSecretEnc?: boolean;
    isActive?: boolean;
    lastLoginAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    moderationActions?: boolean | Prisma.AdminUser$moderationActionsArgs<ExtArgs>;
    auditLogs?: boolean | Prisma.AdminUser$auditLogsArgs<ExtArgs>;
    reviewedReports?: boolean | Prisma.AdminUser$reviewedReportsArgs<ExtArgs>;
    _count?: boolean | Prisma.AdminUserCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["adminUser"]>;
export type AdminUserSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    email?: boolean;
    passwordHash?: boolean;
    role?: boolean;
    mfaEnabled?: boolean;
    mfaSecretEnc?: boolean;
    isActive?: boolean;
    lastLoginAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["adminUser"]>;
export type AdminUserSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    email?: boolean;
    passwordHash?: boolean;
    role?: boolean;
    mfaEnabled?: boolean;
    mfaSecretEnc?: boolean;
    isActive?: boolean;
    lastLoginAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["adminUser"]>;
export type AdminUserSelectScalar = {
    id?: boolean;
    email?: boolean;
    passwordHash?: boolean;
    role?: boolean;
    mfaEnabled?: boolean;
    mfaSecretEnc?: boolean;
    isActive?: boolean;
    lastLoginAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type AdminUserOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "email" | "passwordHash" | "role" | "mfaEnabled" | "mfaSecretEnc" | "isActive" | "lastLoginAt" | "createdAt" | "updatedAt", ExtArgs["result"]["adminUser"]>;
export type AdminUserInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    moderationActions?: boolean | Prisma.AdminUser$moderationActionsArgs<ExtArgs>;
    auditLogs?: boolean | Prisma.AdminUser$auditLogsArgs<ExtArgs>;
    reviewedReports?: boolean | Prisma.AdminUser$reviewedReportsArgs<ExtArgs>;
    _count?: boolean | Prisma.AdminUserCountOutputTypeDefaultArgs<ExtArgs>;
};
export type AdminUserIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type AdminUserIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $AdminUserPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AdminUser";
    objects: {
        moderationActions: Prisma.$ModerationActionPayload<ExtArgs>[];
        auditLogs: Prisma.$AdminAuditLogPayload<ExtArgs>[];
        reviewedReports: Prisma.$AbuseReportPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        email: string;
        passwordHash: string;
        role: $Enums.AdminRole;
        mfaEnabled: boolean;
        mfaSecretEnc: string | null;
        isActive: boolean;
        lastLoginAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["adminUser"]>;
    composites: {};
};
export type AdminUserGetPayload<S extends boolean | null | undefined | AdminUserDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AdminUserPayload, S>;
export type AdminUserCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AdminUserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AdminUserCountAggregateInputType | true;
};
export interface AdminUserDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AdminUser'];
        meta: {
            name: 'AdminUser';
        };
    };
    findUnique<T extends AdminUserFindUniqueArgs>(args: Prisma.SelectSubset<T, AdminUserFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AdminUserClient<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AdminUserFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AdminUserFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AdminUserClient<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AdminUserFindFirstArgs>(args?: Prisma.SelectSubset<T, AdminUserFindFirstArgs<ExtArgs>>): Prisma.Prisma__AdminUserClient<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AdminUserFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AdminUserFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AdminUserClient<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AdminUserFindManyArgs>(args?: Prisma.SelectSubset<T, AdminUserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AdminUserCreateArgs>(args: Prisma.SelectSubset<T, AdminUserCreateArgs<ExtArgs>>): Prisma.Prisma__AdminUserClient<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AdminUserCreateManyArgs>(args?: Prisma.SelectSubset<T, AdminUserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AdminUserCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AdminUserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AdminUserDeleteArgs>(args: Prisma.SelectSubset<T, AdminUserDeleteArgs<ExtArgs>>): Prisma.Prisma__AdminUserClient<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AdminUserUpdateArgs>(args: Prisma.SelectSubset<T, AdminUserUpdateArgs<ExtArgs>>): Prisma.Prisma__AdminUserClient<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AdminUserDeleteManyArgs>(args?: Prisma.SelectSubset<T, AdminUserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AdminUserUpdateManyArgs>(args: Prisma.SelectSubset<T, AdminUserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AdminUserUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AdminUserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AdminUserUpsertArgs>(args: Prisma.SelectSubset<T, AdminUserUpsertArgs<ExtArgs>>): Prisma.Prisma__AdminUserClient<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AdminUserCountArgs>(args?: Prisma.Subset<T, AdminUserCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AdminUserCountAggregateOutputType> : number>;
    aggregate<T extends AdminUserAggregateArgs>(args: Prisma.Subset<T, AdminUserAggregateArgs>): Prisma.PrismaPromise<GetAdminUserAggregateType<T>>;
    groupBy<T extends AdminUserGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AdminUserGroupByArgs['orderBy'];
    } : {
        orderBy?: AdminUserGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AdminUserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdminUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AdminUserFieldRefs;
}
export interface Prisma__AdminUserClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    moderationActions<T extends Prisma.AdminUser$moderationActionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AdminUser$moderationActionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ModerationActionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    auditLogs<T extends Prisma.AdminUser$auditLogsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AdminUser$auditLogsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdminAuditLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    reviewedReports<T extends Prisma.AdminUser$reviewedReportsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AdminUser$reviewedReportsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AbuseReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AdminUserFieldRefs {
    readonly id: Prisma.FieldRef<"AdminUser", 'String'>;
    readonly email: Prisma.FieldRef<"AdminUser", 'String'>;
    readonly passwordHash: Prisma.FieldRef<"AdminUser", 'String'>;
    readonly role: Prisma.FieldRef<"AdminUser", 'AdminRole'>;
    readonly mfaEnabled: Prisma.FieldRef<"AdminUser", 'Boolean'>;
    readonly mfaSecretEnc: Prisma.FieldRef<"AdminUser", 'String'>;
    readonly isActive: Prisma.FieldRef<"AdminUser", 'Boolean'>;
    readonly lastLoginAt: Prisma.FieldRef<"AdminUser", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"AdminUser", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"AdminUser", 'DateTime'>;
}
export type AdminUserFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
    where: Prisma.AdminUserWhereUniqueInput;
};
export type AdminUserFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
    where: Prisma.AdminUserWhereUniqueInput;
};
export type AdminUserFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
    where?: Prisma.AdminUserWhereInput;
    orderBy?: Prisma.AdminUserOrderByWithRelationInput | Prisma.AdminUserOrderByWithRelationInput[];
    cursor?: Prisma.AdminUserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AdminUserScalarFieldEnum | Prisma.AdminUserScalarFieldEnum[];
};
export type AdminUserFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
    where?: Prisma.AdminUserWhereInput;
    orderBy?: Prisma.AdminUserOrderByWithRelationInput | Prisma.AdminUserOrderByWithRelationInput[];
    cursor?: Prisma.AdminUserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AdminUserScalarFieldEnum | Prisma.AdminUserScalarFieldEnum[];
};
export type AdminUserFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
    where?: Prisma.AdminUserWhereInput;
    orderBy?: Prisma.AdminUserOrderByWithRelationInput | Prisma.AdminUserOrderByWithRelationInput[];
    cursor?: Prisma.AdminUserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AdminUserScalarFieldEnum | Prisma.AdminUserScalarFieldEnum[];
};
export type AdminUserCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AdminUserCreateInput, Prisma.AdminUserUncheckedCreateInput>;
};
export type AdminUserCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AdminUserCreateManyInput | Prisma.AdminUserCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AdminUserCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    data: Prisma.AdminUserCreateManyInput | Prisma.AdminUserCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AdminUserUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AdminUserUpdateInput, Prisma.AdminUserUncheckedUpdateInput>;
    where: Prisma.AdminUserWhereUniqueInput;
};
export type AdminUserUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AdminUserUpdateManyMutationInput, Prisma.AdminUserUncheckedUpdateManyInput>;
    where?: Prisma.AdminUserWhereInput;
    limit?: number;
};
export type AdminUserUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AdminUserUpdateManyMutationInput, Prisma.AdminUserUncheckedUpdateManyInput>;
    where?: Prisma.AdminUserWhereInput;
    limit?: number;
};
export type AdminUserUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
    where: Prisma.AdminUserWhereUniqueInput;
    create: Prisma.XOR<Prisma.AdminUserCreateInput, Prisma.AdminUserUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AdminUserUpdateInput, Prisma.AdminUserUncheckedUpdateInput>;
};
export type AdminUserDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
    where: Prisma.AdminUserWhereUniqueInput;
};
export type AdminUserDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AdminUserWhereInput;
    limit?: number;
};
export type AdminUser$moderationActionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ModerationActionSelect<ExtArgs> | null;
    omit?: Prisma.ModerationActionOmit<ExtArgs> | null;
    include?: Prisma.ModerationActionInclude<ExtArgs> | null;
    where?: Prisma.ModerationActionWhereInput;
    orderBy?: Prisma.ModerationActionOrderByWithRelationInput | Prisma.ModerationActionOrderByWithRelationInput[];
    cursor?: Prisma.ModerationActionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ModerationActionScalarFieldEnum | Prisma.ModerationActionScalarFieldEnum[];
};
export type AdminUser$auditLogsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminAuditLogSelect<ExtArgs> | null;
    omit?: Prisma.AdminAuditLogOmit<ExtArgs> | null;
    include?: Prisma.AdminAuditLogInclude<ExtArgs> | null;
    where?: Prisma.AdminAuditLogWhereInput;
    orderBy?: Prisma.AdminAuditLogOrderByWithRelationInput | Prisma.AdminAuditLogOrderByWithRelationInput[];
    cursor?: Prisma.AdminAuditLogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AdminAuditLogScalarFieldEnum | Prisma.AdminAuditLogScalarFieldEnum[];
};
export type AdminUser$reviewedReportsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AbuseReportSelect<ExtArgs> | null;
    omit?: Prisma.AbuseReportOmit<ExtArgs> | null;
    include?: Prisma.AbuseReportInclude<ExtArgs> | null;
    where?: Prisma.AbuseReportWhereInput;
    orderBy?: Prisma.AbuseReportOrderByWithRelationInput | Prisma.AbuseReportOrderByWithRelationInput[];
    cursor?: Prisma.AbuseReportWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AbuseReportScalarFieldEnum | Prisma.AbuseReportScalarFieldEnum[];
};
export type AdminUserDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
};
