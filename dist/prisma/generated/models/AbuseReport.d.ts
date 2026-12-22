import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
export type AbuseReportModel = runtime.Types.Result.DefaultSelection<Prisma.$AbuseReportPayload>;
export type AggregateAbuseReport = {
    _count: AbuseReportCountAggregateOutputType | null;
    _min: AbuseReportMinAggregateOutputType | null;
    _max: AbuseReportMaxAggregateOutputType | null;
};
export type AbuseReportMinAggregateOutputType = {
    id: string | null;
    reporterSessionId: string | null;
    reportedSessionId: string | null;
    roomId: string | null;
    reviewedByAdminId: string | null;
    reason: $Enums.AbuseReportReason | null;
    description: string | null;
    status: $Enums.AbuseReportStatus | null;
    createdAt: Date | null;
    reviewedAt: Date | null;
};
export type AbuseReportMaxAggregateOutputType = {
    id: string | null;
    reporterSessionId: string | null;
    reportedSessionId: string | null;
    roomId: string | null;
    reviewedByAdminId: string | null;
    reason: $Enums.AbuseReportReason | null;
    description: string | null;
    status: $Enums.AbuseReportStatus | null;
    createdAt: Date | null;
    reviewedAt: Date | null;
};
export type AbuseReportCountAggregateOutputType = {
    id: number;
    reporterSessionId: number;
    reportedSessionId: number;
    roomId: number;
    reviewedByAdminId: number;
    reason: number;
    description: number;
    status: number;
    createdAt: number;
    reviewedAt: number;
    _all: number;
};
export type AbuseReportMinAggregateInputType = {
    id?: true;
    reporterSessionId?: true;
    reportedSessionId?: true;
    roomId?: true;
    reviewedByAdminId?: true;
    reason?: true;
    description?: true;
    status?: true;
    createdAt?: true;
    reviewedAt?: true;
};
export type AbuseReportMaxAggregateInputType = {
    id?: true;
    reporterSessionId?: true;
    reportedSessionId?: true;
    roomId?: true;
    reviewedByAdminId?: true;
    reason?: true;
    description?: true;
    status?: true;
    createdAt?: true;
    reviewedAt?: true;
};
export type AbuseReportCountAggregateInputType = {
    id?: true;
    reporterSessionId?: true;
    reportedSessionId?: true;
    roomId?: true;
    reviewedByAdminId?: true;
    reason?: true;
    description?: true;
    status?: true;
    createdAt?: true;
    reviewedAt?: true;
    _all?: true;
};
export type AbuseReportAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AbuseReportWhereInput;
    orderBy?: Prisma.AbuseReportOrderByWithRelationInput | Prisma.AbuseReportOrderByWithRelationInput[];
    cursor?: Prisma.AbuseReportWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AbuseReportCountAggregateInputType;
    _min?: AbuseReportMinAggregateInputType;
    _max?: AbuseReportMaxAggregateInputType;
};
export type GetAbuseReportAggregateType<T extends AbuseReportAggregateArgs> = {
    [P in keyof T & keyof AggregateAbuseReport]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAbuseReport[P]> : Prisma.GetScalarType<T[P], AggregateAbuseReport[P]>;
};
export type AbuseReportGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AbuseReportWhereInput;
    orderBy?: Prisma.AbuseReportOrderByWithAggregationInput | Prisma.AbuseReportOrderByWithAggregationInput[];
    by: Prisma.AbuseReportScalarFieldEnum[] | Prisma.AbuseReportScalarFieldEnum;
    having?: Prisma.AbuseReportScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AbuseReportCountAggregateInputType | true;
    _min?: AbuseReportMinAggregateInputType;
    _max?: AbuseReportMaxAggregateInputType;
};
export type AbuseReportGroupByOutputType = {
    id: string;
    reporterSessionId: string | null;
    reportedSessionId: string | null;
    roomId: string | null;
    reviewedByAdminId: string | null;
    reason: $Enums.AbuseReportReason;
    description: string | null;
    status: $Enums.AbuseReportStatus;
    createdAt: Date;
    reviewedAt: Date | null;
    _count: AbuseReportCountAggregateOutputType | null;
    _min: AbuseReportMinAggregateOutputType | null;
    _max: AbuseReportMaxAggregateOutputType | null;
};
export type GetAbuseReportGroupByPayload<T extends AbuseReportGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AbuseReportGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AbuseReportGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AbuseReportGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AbuseReportGroupByOutputType[P]>;
}>>;
export type AbuseReportWhereInput = {
    AND?: Prisma.AbuseReportWhereInput | Prisma.AbuseReportWhereInput[];
    OR?: Prisma.AbuseReportWhereInput[];
    NOT?: Prisma.AbuseReportWhereInput | Prisma.AbuseReportWhereInput[];
    id?: Prisma.StringFilter<"AbuseReport"> | string;
    reporterSessionId?: Prisma.StringNullableFilter<"AbuseReport"> | string | null;
    reportedSessionId?: Prisma.StringNullableFilter<"AbuseReport"> | string | null;
    roomId?: Prisma.StringNullableFilter<"AbuseReport"> | string | null;
    reviewedByAdminId?: Prisma.StringNullableFilter<"AbuseReport"> | string | null;
    reason?: Prisma.EnumAbuseReportReasonFilter<"AbuseReport"> | $Enums.AbuseReportReason;
    description?: Prisma.StringNullableFilter<"AbuseReport"> | string | null;
    status?: Prisma.EnumAbuseReportStatusFilter<"AbuseReport"> | $Enums.AbuseReportStatus;
    createdAt?: Prisma.DateTimeFilter<"AbuseReport"> | Date | string;
    reviewedAt?: Prisma.DateTimeNullableFilter<"AbuseReport"> | Date | string | null;
    reporterSession?: Prisma.XOR<Prisma.GuestSessionNullableScalarRelationFilter, Prisma.GuestSessionWhereInput> | null;
    reportedSession?: Prisma.XOR<Prisma.GuestSessionNullableScalarRelationFilter, Prisma.GuestSessionWhereInput> | null;
    room?: Prisma.XOR<Prisma.ChatRoomNullableScalarRelationFilter, Prisma.ChatRoomWhereInput> | null;
    reviewedByAdmin?: Prisma.XOR<Prisma.AdminUserNullableScalarRelationFilter, Prisma.AdminUserWhereInput> | null;
};
export type AbuseReportOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    reporterSessionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    reportedSessionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    roomId?: Prisma.SortOrderInput | Prisma.SortOrder;
    reviewedByAdminId?: Prisma.SortOrderInput | Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    reviewedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    reporterSession?: Prisma.GuestSessionOrderByWithRelationInput;
    reportedSession?: Prisma.GuestSessionOrderByWithRelationInput;
    room?: Prisma.ChatRoomOrderByWithRelationInput;
    reviewedByAdmin?: Prisma.AdminUserOrderByWithRelationInput;
};
export type AbuseReportWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.AbuseReportWhereInput | Prisma.AbuseReportWhereInput[];
    OR?: Prisma.AbuseReportWhereInput[];
    NOT?: Prisma.AbuseReportWhereInput | Prisma.AbuseReportWhereInput[];
    reporterSessionId?: Prisma.StringNullableFilter<"AbuseReport"> | string | null;
    reportedSessionId?: Prisma.StringNullableFilter<"AbuseReport"> | string | null;
    roomId?: Prisma.StringNullableFilter<"AbuseReport"> | string | null;
    reviewedByAdminId?: Prisma.StringNullableFilter<"AbuseReport"> | string | null;
    reason?: Prisma.EnumAbuseReportReasonFilter<"AbuseReport"> | $Enums.AbuseReportReason;
    description?: Prisma.StringNullableFilter<"AbuseReport"> | string | null;
    status?: Prisma.EnumAbuseReportStatusFilter<"AbuseReport"> | $Enums.AbuseReportStatus;
    createdAt?: Prisma.DateTimeFilter<"AbuseReport"> | Date | string;
    reviewedAt?: Prisma.DateTimeNullableFilter<"AbuseReport"> | Date | string | null;
    reporterSession?: Prisma.XOR<Prisma.GuestSessionNullableScalarRelationFilter, Prisma.GuestSessionWhereInput> | null;
    reportedSession?: Prisma.XOR<Prisma.GuestSessionNullableScalarRelationFilter, Prisma.GuestSessionWhereInput> | null;
    room?: Prisma.XOR<Prisma.ChatRoomNullableScalarRelationFilter, Prisma.ChatRoomWhereInput> | null;
    reviewedByAdmin?: Prisma.XOR<Prisma.AdminUserNullableScalarRelationFilter, Prisma.AdminUserWhereInput> | null;
}, "id">;
export type AbuseReportOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    reporterSessionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    reportedSessionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    roomId?: Prisma.SortOrderInput | Prisma.SortOrder;
    reviewedByAdminId?: Prisma.SortOrderInput | Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    reviewedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.AbuseReportCountOrderByAggregateInput;
    _max?: Prisma.AbuseReportMaxOrderByAggregateInput;
    _min?: Prisma.AbuseReportMinOrderByAggregateInput;
};
export type AbuseReportScalarWhereWithAggregatesInput = {
    AND?: Prisma.AbuseReportScalarWhereWithAggregatesInput | Prisma.AbuseReportScalarWhereWithAggregatesInput[];
    OR?: Prisma.AbuseReportScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AbuseReportScalarWhereWithAggregatesInput | Prisma.AbuseReportScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"AbuseReport"> | string;
    reporterSessionId?: Prisma.StringNullableWithAggregatesFilter<"AbuseReport"> | string | null;
    reportedSessionId?: Prisma.StringNullableWithAggregatesFilter<"AbuseReport"> | string | null;
    roomId?: Prisma.StringNullableWithAggregatesFilter<"AbuseReport"> | string | null;
    reviewedByAdminId?: Prisma.StringNullableWithAggregatesFilter<"AbuseReport"> | string | null;
    reason?: Prisma.EnumAbuseReportReasonWithAggregatesFilter<"AbuseReport"> | $Enums.AbuseReportReason;
    description?: Prisma.StringNullableWithAggregatesFilter<"AbuseReport"> | string | null;
    status?: Prisma.EnumAbuseReportStatusWithAggregatesFilter<"AbuseReport"> | $Enums.AbuseReportStatus;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"AbuseReport"> | Date | string;
    reviewedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"AbuseReport"> | Date | string | null;
};
export type AbuseReportCreateInput = {
    id?: string;
    reason: $Enums.AbuseReportReason;
    description?: string | null;
    status?: $Enums.AbuseReportStatus;
    createdAt?: Date | string;
    reviewedAt?: Date | string | null;
    reporterSession?: Prisma.GuestSessionCreateNestedOneWithoutReportsSubmittedInput;
    reportedSession?: Prisma.GuestSessionCreateNestedOneWithoutReportsReceivedInput;
    room?: Prisma.ChatRoomCreateNestedOneWithoutReportsInput;
    reviewedByAdmin?: Prisma.AdminUserCreateNestedOneWithoutReviewedReportsInput;
};
export type AbuseReportUncheckedCreateInput = {
    id?: string;
    reporterSessionId?: string | null;
    reportedSessionId?: string | null;
    roomId?: string | null;
    reviewedByAdminId?: string | null;
    reason: $Enums.AbuseReportReason;
    description?: string | null;
    status?: $Enums.AbuseReportStatus;
    createdAt?: Date | string;
    reviewedAt?: Date | string | null;
};
export type AbuseReportUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reason?: Prisma.EnumAbuseReportReasonFieldUpdateOperationsInput | $Enums.AbuseReportReason;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAbuseReportStatusFieldUpdateOperationsInput | $Enums.AbuseReportStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reporterSession?: Prisma.GuestSessionUpdateOneWithoutReportsSubmittedNestedInput;
    reportedSession?: Prisma.GuestSessionUpdateOneWithoutReportsReceivedNestedInput;
    room?: Prisma.ChatRoomUpdateOneWithoutReportsNestedInput;
    reviewedByAdmin?: Prisma.AdminUserUpdateOneWithoutReviewedReportsNestedInput;
};
export type AbuseReportUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reporterSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportedSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    roomId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewedByAdminId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.EnumAbuseReportReasonFieldUpdateOperationsInput | $Enums.AbuseReportReason;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAbuseReportStatusFieldUpdateOperationsInput | $Enums.AbuseReportStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AbuseReportCreateManyInput = {
    id?: string;
    reporterSessionId?: string | null;
    reportedSessionId?: string | null;
    roomId?: string | null;
    reviewedByAdminId?: string | null;
    reason: $Enums.AbuseReportReason;
    description?: string | null;
    status?: $Enums.AbuseReportStatus;
    createdAt?: Date | string;
    reviewedAt?: Date | string | null;
};
export type AbuseReportUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reason?: Prisma.EnumAbuseReportReasonFieldUpdateOperationsInput | $Enums.AbuseReportReason;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAbuseReportStatusFieldUpdateOperationsInput | $Enums.AbuseReportStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AbuseReportUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reporterSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportedSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    roomId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewedByAdminId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.EnumAbuseReportReasonFieldUpdateOperationsInput | $Enums.AbuseReportReason;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAbuseReportStatusFieldUpdateOperationsInput | $Enums.AbuseReportStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AbuseReportListRelationFilter = {
    every?: Prisma.AbuseReportWhereInput;
    some?: Prisma.AbuseReportWhereInput;
    none?: Prisma.AbuseReportWhereInput;
};
export type AbuseReportOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AbuseReportCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    reporterSessionId?: Prisma.SortOrder;
    reportedSessionId?: Prisma.SortOrder;
    roomId?: Prisma.SortOrder;
    reviewedByAdminId?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    reviewedAt?: Prisma.SortOrder;
};
export type AbuseReportMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    reporterSessionId?: Prisma.SortOrder;
    reportedSessionId?: Prisma.SortOrder;
    roomId?: Prisma.SortOrder;
    reviewedByAdminId?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    reviewedAt?: Prisma.SortOrder;
};
export type AbuseReportMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    reporterSessionId?: Prisma.SortOrder;
    reportedSessionId?: Prisma.SortOrder;
    roomId?: Prisma.SortOrder;
    reviewedByAdminId?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    reviewedAt?: Prisma.SortOrder;
};
export type AbuseReportCreateNestedManyWithoutRoomInput = {
    create?: Prisma.XOR<Prisma.AbuseReportCreateWithoutRoomInput, Prisma.AbuseReportUncheckedCreateWithoutRoomInput> | Prisma.AbuseReportCreateWithoutRoomInput[] | Prisma.AbuseReportUncheckedCreateWithoutRoomInput[];
    connectOrCreate?: Prisma.AbuseReportCreateOrConnectWithoutRoomInput | Prisma.AbuseReportCreateOrConnectWithoutRoomInput[];
    createMany?: Prisma.AbuseReportCreateManyRoomInputEnvelope;
    connect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
};
export type AbuseReportUncheckedCreateNestedManyWithoutRoomInput = {
    create?: Prisma.XOR<Prisma.AbuseReportCreateWithoutRoomInput, Prisma.AbuseReportUncheckedCreateWithoutRoomInput> | Prisma.AbuseReportCreateWithoutRoomInput[] | Prisma.AbuseReportUncheckedCreateWithoutRoomInput[];
    connectOrCreate?: Prisma.AbuseReportCreateOrConnectWithoutRoomInput | Prisma.AbuseReportCreateOrConnectWithoutRoomInput[];
    createMany?: Prisma.AbuseReportCreateManyRoomInputEnvelope;
    connect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
};
export type AbuseReportUpdateManyWithoutRoomNestedInput = {
    create?: Prisma.XOR<Prisma.AbuseReportCreateWithoutRoomInput, Prisma.AbuseReportUncheckedCreateWithoutRoomInput> | Prisma.AbuseReportCreateWithoutRoomInput[] | Prisma.AbuseReportUncheckedCreateWithoutRoomInput[];
    connectOrCreate?: Prisma.AbuseReportCreateOrConnectWithoutRoomInput | Prisma.AbuseReportCreateOrConnectWithoutRoomInput[];
    upsert?: Prisma.AbuseReportUpsertWithWhereUniqueWithoutRoomInput | Prisma.AbuseReportUpsertWithWhereUniqueWithoutRoomInput[];
    createMany?: Prisma.AbuseReportCreateManyRoomInputEnvelope;
    set?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    disconnect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    delete?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    connect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    update?: Prisma.AbuseReportUpdateWithWhereUniqueWithoutRoomInput | Prisma.AbuseReportUpdateWithWhereUniqueWithoutRoomInput[];
    updateMany?: Prisma.AbuseReportUpdateManyWithWhereWithoutRoomInput | Prisma.AbuseReportUpdateManyWithWhereWithoutRoomInput[];
    deleteMany?: Prisma.AbuseReportScalarWhereInput | Prisma.AbuseReportScalarWhereInput[];
};
export type AbuseReportUncheckedUpdateManyWithoutRoomNestedInput = {
    create?: Prisma.XOR<Prisma.AbuseReportCreateWithoutRoomInput, Prisma.AbuseReportUncheckedCreateWithoutRoomInput> | Prisma.AbuseReportCreateWithoutRoomInput[] | Prisma.AbuseReportUncheckedCreateWithoutRoomInput[];
    connectOrCreate?: Prisma.AbuseReportCreateOrConnectWithoutRoomInput | Prisma.AbuseReportCreateOrConnectWithoutRoomInput[];
    upsert?: Prisma.AbuseReportUpsertWithWhereUniqueWithoutRoomInput | Prisma.AbuseReportUpsertWithWhereUniqueWithoutRoomInput[];
    createMany?: Prisma.AbuseReportCreateManyRoomInputEnvelope;
    set?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    disconnect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    delete?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    connect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    update?: Prisma.AbuseReportUpdateWithWhereUniqueWithoutRoomInput | Prisma.AbuseReportUpdateWithWhereUniqueWithoutRoomInput[];
    updateMany?: Prisma.AbuseReportUpdateManyWithWhereWithoutRoomInput | Prisma.AbuseReportUpdateManyWithWhereWithoutRoomInput[];
    deleteMany?: Prisma.AbuseReportScalarWhereInput | Prisma.AbuseReportScalarWhereInput[];
};
export type AbuseReportCreateNestedManyWithoutReviewedByAdminInput = {
    create?: Prisma.XOR<Prisma.AbuseReportCreateWithoutReviewedByAdminInput, Prisma.AbuseReportUncheckedCreateWithoutReviewedByAdminInput> | Prisma.AbuseReportCreateWithoutReviewedByAdminInput[] | Prisma.AbuseReportUncheckedCreateWithoutReviewedByAdminInput[];
    connectOrCreate?: Prisma.AbuseReportCreateOrConnectWithoutReviewedByAdminInput | Prisma.AbuseReportCreateOrConnectWithoutReviewedByAdminInput[];
    createMany?: Prisma.AbuseReportCreateManyReviewedByAdminInputEnvelope;
    connect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
};
export type AbuseReportUncheckedCreateNestedManyWithoutReviewedByAdminInput = {
    create?: Prisma.XOR<Prisma.AbuseReportCreateWithoutReviewedByAdminInput, Prisma.AbuseReportUncheckedCreateWithoutReviewedByAdminInput> | Prisma.AbuseReportCreateWithoutReviewedByAdminInput[] | Prisma.AbuseReportUncheckedCreateWithoutReviewedByAdminInput[];
    connectOrCreate?: Prisma.AbuseReportCreateOrConnectWithoutReviewedByAdminInput | Prisma.AbuseReportCreateOrConnectWithoutReviewedByAdminInput[];
    createMany?: Prisma.AbuseReportCreateManyReviewedByAdminInputEnvelope;
    connect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
};
export type AbuseReportUpdateManyWithoutReviewedByAdminNestedInput = {
    create?: Prisma.XOR<Prisma.AbuseReportCreateWithoutReviewedByAdminInput, Prisma.AbuseReportUncheckedCreateWithoutReviewedByAdminInput> | Prisma.AbuseReportCreateWithoutReviewedByAdminInput[] | Prisma.AbuseReportUncheckedCreateWithoutReviewedByAdminInput[];
    connectOrCreate?: Prisma.AbuseReportCreateOrConnectWithoutReviewedByAdminInput | Prisma.AbuseReportCreateOrConnectWithoutReviewedByAdminInput[];
    upsert?: Prisma.AbuseReportUpsertWithWhereUniqueWithoutReviewedByAdminInput | Prisma.AbuseReportUpsertWithWhereUniqueWithoutReviewedByAdminInput[];
    createMany?: Prisma.AbuseReportCreateManyReviewedByAdminInputEnvelope;
    set?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    disconnect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    delete?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    connect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    update?: Prisma.AbuseReportUpdateWithWhereUniqueWithoutReviewedByAdminInput | Prisma.AbuseReportUpdateWithWhereUniqueWithoutReviewedByAdminInput[];
    updateMany?: Prisma.AbuseReportUpdateManyWithWhereWithoutReviewedByAdminInput | Prisma.AbuseReportUpdateManyWithWhereWithoutReviewedByAdminInput[];
    deleteMany?: Prisma.AbuseReportScalarWhereInput | Prisma.AbuseReportScalarWhereInput[];
};
export type AbuseReportUncheckedUpdateManyWithoutReviewedByAdminNestedInput = {
    create?: Prisma.XOR<Prisma.AbuseReportCreateWithoutReviewedByAdminInput, Prisma.AbuseReportUncheckedCreateWithoutReviewedByAdminInput> | Prisma.AbuseReportCreateWithoutReviewedByAdminInput[] | Prisma.AbuseReportUncheckedCreateWithoutReviewedByAdminInput[];
    connectOrCreate?: Prisma.AbuseReportCreateOrConnectWithoutReviewedByAdminInput | Prisma.AbuseReportCreateOrConnectWithoutReviewedByAdminInput[];
    upsert?: Prisma.AbuseReportUpsertWithWhereUniqueWithoutReviewedByAdminInput | Prisma.AbuseReportUpsertWithWhereUniqueWithoutReviewedByAdminInput[];
    createMany?: Prisma.AbuseReportCreateManyReviewedByAdminInputEnvelope;
    set?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    disconnect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    delete?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    connect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    update?: Prisma.AbuseReportUpdateWithWhereUniqueWithoutReviewedByAdminInput | Prisma.AbuseReportUpdateWithWhereUniqueWithoutReviewedByAdminInput[];
    updateMany?: Prisma.AbuseReportUpdateManyWithWhereWithoutReviewedByAdminInput | Prisma.AbuseReportUpdateManyWithWhereWithoutReviewedByAdminInput[];
    deleteMany?: Prisma.AbuseReportScalarWhereInput | Prisma.AbuseReportScalarWhereInput[];
};
export type EnumAbuseReportReasonFieldUpdateOperationsInput = {
    set?: $Enums.AbuseReportReason;
};
export type EnumAbuseReportStatusFieldUpdateOperationsInput = {
    set?: $Enums.AbuseReportStatus;
};
export type AbuseReportCreateNestedManyWithoutReporterSessionInput = {
    create?: Prisma.XOR<Prisma.AbuseReportCreateWithoutReporterSessionInput, Prisma.AbuseReportUncheckedCreateWithoutReporterSessionInput> | Prisma.AbuseReportCreateWithoutReporterSessionInput[] | Prisma.AbuseReportUncheckedCreateWithoutReporterSessionInput[];
    connectOrCreate?: Prisma.AbuseReportCreateOrConnectWithoutReporterSessionInput | Prisma.AbuseReportCreateOrConnectWithoutReporterSessionInput[];
    createMany?: Prisma.AbuseReportCreateManyReporterSessionInputEnvelope;
    connect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
};
export type AbuseReportCreateNestedManyWithoutReportedSessionInput = {
    create?: Prisma.XOR<Prisma.AbuseReportCreateWithoutReportedSessionInput, Prisma.AbuseReportUncheckedCreateWithoutReportedSessionInput> | Prisma.AbuseReportCreateWithoutReportedSessionInput[] | Prisma.AbuseReportUncheckedCreateWithoutReportedSessionInput[];
    connectOrCreate?: Prisma.AbuseReportCreateOrConnectWithoutReportedSessionInput | Prisma.AbuseReportCreateOrConnectWithoutReportedSessionInput[];
    createMany?: Prisma.AbuseReportCreateManyReportedSessionInputEnvelope;
    connect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
};
export type AbuseReportUncheckedCreateNestedManyWithoutReporterSessionInput = {
    create?: Prisma.XOR<Prisma.AbuseReportCreateWithoutReporterSessionInput, Prisma.AbuseReportUncheckedCreateWithoutReporterSessionInput> | Prisma.AbuseReportCreateWithoutReporterSessionInput[] | Prisma.AbuseReportUncheckedCreateWithoutReporterSessionInput[];
    connectOrCreate?: Prisma.AbuseReportCreateOrConnectWithoutReporterSessionInput | Prisma.AbuseReportCreateOrConnectWithoutReporterSessionInput[];
    createMany?: Prisma.AbuseReportCreateManyReporterSessionInputEnvelope;
    connect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
};
export type AbuseReportUncheckedCreateNestedManyWithoutReportedSessionInput = {
    create?: Prisma.XOR<Prisma.AbuseReportCreateWithoutReportedSessionInput, Prisma.AbuseReportUncheckedCreateWithoutReportedSessionInput> | Prisma.AbuseReportCreateWithoutReportedSessionInput[] | Prisma.AbuseReportUncheckedCreateWithoutReportedSessionInput[];
    connectOrCreate?: Prisma.AbuseReportCreateOrConnectWithoutReportedSessionInput | Prisma.AbuseReportCreateOrConnectWithoutReportedSessionInput[];
    createMany?: Prisma.AbuseReportCreateManyReportedSessionInputEnvelope;
    connect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
};
export type AbuseReportUpdateManyWithoutReporterSessionNestedInput = {
    create?: Prisma.XOR<Prisma.AbuseReportCreateWithoutReporterSessionInput, Prisma.AbuseReportUncheckedCreateWithoutReporterSessionInput> | Prisma.AbuseReportCreateWithoutReporterSessionInput[] | Prisma.AbuseReportUncheckedCreateWithoutReporterSessionInput[];
    connectOrCreate?: Prisma.AbuseReportCreateOrConnectWithoutReporterSessionInput | Prisma.AbuseReportCreateOrConnectWithoutReporterSessionInput[];
    upsert?: Prisma.AbuseReportUpsertWithWhereUniqueWithoutReporterSessionInput | Prisma.AbuseReportUpsertWithWhereUniqueWithoutReporterSessionInput[];
    createMany?: Prisma.AbuseReportCreateManyReporterSessionInputEnvelope;
    set?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    disconnect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    delete?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    connect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    update?: Prisma.AbuseReportUpdateWithWhereUniqueWithoutReporterSessionInput | Prisma.AbuseReportUpdateWithWhereUniqueWithoutReporterSessionInput[];
    updateMany?: Prisma.AbuseReportUpdateManyWithWhereWithoutReporterSessionInput | Prisma.AbuseReportUpdateManyWithWhereWithoutReporterSessionInput[];
    deleteMany?: Prisma.AbuseReportScalarWhereInput | Prisma.AbuseReportScalarWhereInput[];
};
export type AbuseReportUpdateManyWithoutReportedSessionNestedInput = {
    create?: Prisma.XOR<Prisma.AbuseReportCreateWithoutReportedSessionInput, Prisma.AbuseReportUncheckedCreateWithoutReportedSessionInput> | Prisma.AbuseReportCreateWithoutReportedSessionInput[] | Prisma.AbuseReportUncheckedCreateWithoutReportedSessionInput[];
    connectOrCreate?: Prisma.AbuseReportCreateOrConnectWithoutReportedSessionInput | Prisma.AbuseReportCreateOrConnectWithoutReportedSessionInput[];
    upsert?: Prisma.AbuseReportUpsertWithWhereUniqueWithoutReportedSessionInput | Prisma.AbuseReportUpsertWithWhereUniqueWithoutReportedSessionInput[];
    createMany?: Prisma.AbuseReportCreateManyReportedSessionInputEnvelope;
    set?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    disconnect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    delete?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    connect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    update?: Prisma.AbuseReportUpdateWithWhereUniqueWithoutReportedSessionInput | Prisma.AbuseReportUpdateWithWhereUniqueWithoutReportedSessionInput[];
    updateMany?: Prisma.AbuseReportUpdateManyWithWhereWithoutReportedSessionInput | Prisma.AbuseReportUpdateManyWithWhereWithoutReportedSessionInput[];
    deleteMany?: Prisma.AbuseReportScalarWhereInput | Prisma.AbuseReportScalarWhereInput[];
};
export type AbuseReportUncheckedUpdateManyWithoutReporterSessionNestedInput = {
    create?: Prisma.XOR<Prisma.AbuseReportCreateWithoutReporterSessionInput, Prisma.AbuseReportUncheckedCreateWithoutReporterSessionInput> | Prisma.AbuseReportCreateWithoutReporterSessionInput[] | Prisma.AbuseReportUncheckedCreateWithoutReporterSessionInput[];
    connectOrCreate?: Prisma.AbuseReportCreateOrConnectWithoutReporterSessionInput | Prisma.AbuseReportCreateOrConnectWithoutReporterSessionInput[];
    upsert?: Prisma.AbuseReportUpsertWithWhereUniqueWithoutReporterSessionInput | Prisma.AbuseReportUpsertWithWhereUniqueWithoutReporterSessionInput[];
    createMany?: Prisma.AbuseReportCreateManyReporterSessionInputEnvelope;
    set?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    disconnect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    delete?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    connect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    update?: Prisma.AbuseReportUpdateWithWhereUniqueWithoutReporterSessionInput | Prisma.AbuseReportUpdateWithWhereUniqueWithoutReporterSessionInput[];
    updateMany?: Prisma.AbuseReportUpdateManyWithWhereWithoutReporterSessionInput | Prisma.AbuseReportUpdateManyWithWhereWithoutReporterSessionInput[];
    deleteMany?: Prisma.AbuseReportScalarWhereInput | Prisma.AbuseReportScalarWhereInput[];
};
export type AbuseReportUncheckedUpdateManyWithoutReportedSessionNestedInput = {
    create?: Prisma.XOR<Prisma.AbuseReportCreateWithoutReportedSessionInput, Prisma.AbuseReportUncheckedCreateWithoutReportedSessionInput> | Prisma.AbuseReportCreateWithoutReportedSessionInput[] | Prisma.AbuseReportUncheckedCreateWithoutReportedSessionInput[];
    connectOrCreate?: Prisma.AbuseReportCreateOrConnectWithoutReportedSessionInput | Prisma.AbuseReportCreateOrConnectWithoutReportedSessionInput[];
    upsert?: Prisma.AbuseReportUpsertWithWhereUniqueWithoutReportedSessionInput | Prisma.AbuseReportUpsertWithWhereUniqueWithoutReportedSessionInput[];
    createMany?: Prisma.AbuseReportCreateManyReportedSessionInputEnvelope;
    set?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    disconnect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    delete?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    connect?: Prisma.AbuseReportWhereUniqueInput | Prisma.AbuseReportWhereUniqueInput[];
    update?: Prisma.AbuseReportUpdateWithWhereUniqueWithoutReportedSessionInput | Prisma.AbuseReportUpdateWithWhereUniqueWithoutReportedSessionInput[];
    updateMany?: Prisma.AbuseReportUpdateManyWithWhereWithoutReportedSessionInput | Prisma.AbuseReportUpdateManyWithWhereWithoutReportedSessionInput[];
    deleteMany?: Prisma.AbuseReportScalarWhereInput | Prisma.AbuseReportScalarWhereInput[];
};
export type AbuseReportCreateWithoutRoomInput = {
    id?: string;
    reason: $Enums.AbuseReportReason;
    description?: string | null;
    status?: $Enums.AbuseReportStatus;
    createdAt?: Date | string;
    reviewedAt?: Date | string | null;
    reporterSession?: Prisma.GuestSessionCreateNestedOneWithoutReportsSubmittedInput;
    reportedSession?: Prisma.GuestSessionCreateNestedOneWithoutReportsReceivedInput;
    reviewedByAdmin?: Prisma.AdminUserCreateNestedOneWithoutReviewedReportsInput;
};
export type AbuseReportUncheckedCreateWithoutRoomInput = {
    id?: string;
    reporterSessionId?: string | null;
    reportedSessionId?: string | null;
    reviewedByAdminId?: string | null;
    reason: $Enums.AbuseReportReason;
    description?: string | null;
    status?: $Enums.AbuseReportStatus;
    createdAt?: Date | string;
    reviewedAt?: Date | string | null;
};
export type AbuseReportCreateOrConnectWithoutRoomInput = {
    where: Prisma.AbuseReportWhereUniqueInput;
    create: Prisma.XOR<Prisma.AbuseReportCreateWithoutRoomInput, Prisma.AbuseReportUncheckedCreateWithoutRoomInput>;
};
export type AbuseReportCreateManyRoomInputEnvelope = {
    data: Prisma.AbuseReportCreateManyRoomInput | Prisma.AbuseReportCreateManyRoomInput[];
    skipDuplicates?: boolean;
};
export type AbuseReportUpsertWithWhereUniqueWithoutRoomInput = {
    where: Prisma.AbuseReportWhereUniqueInput;
    update: Prisma.XOR<Prisma.AbuseReportUpdateWithoutRoomInput, Prisma.AbuseReportUncheckedUpdateWithoutRoomInput>;
    create: Prisma.XOR<Prisma.AbuseReportCreateWithoutRoomInput, Prisma.AbuseReportUncheckedCreateWithoutRoomInput>;
};
export type AbuseReportUpdateWithWhereUniqueWithoutRoomInput = {
    where: Prisma.AbuseReportWhereUniqueInput;
    data: Prisma.XOR<Prisma.AbuseReportUpdateWithoutRoomInput, Prisma.AbuseReportUncheckedUpdateWithoutRoomInput>;
};
export type AbuseReportUpdateManyWithWhereWithoutRoomInput = {
    where: Prisma.AbuseReportScalarWhereInput;
    data: Prisma.XOR<Prisma.AbuseReportUpdateManyMutationInput, Prisma.AbuseReportUncheckedUpdateManyWithoutRoomInput>;
};
export type AbuseReportScalarWhereInput = {
    AND?: Prisma.AbuseReportScalarWhereInput | Prisma.AbuseReportScalarWhereInput[];
    OR?: Prisma.AbuseReportScalarWhereInput[];
    NOT?: Prisma.AbuseReportScalarWhereInput | Prisma.AbuseReportScalarWhereInput[];
    id?: Prisma.StringFilter<"AbuseReport"> | string;
    reporterSessionId?: Prisma.StringNullableFilter<"AbuseReport"> | string | null;
    reportedSessionId?: Prisma.StringNullableFilter<"AbuseReport"> | string | null;
    roomId?: Prisma.StringNullableFilter<"AbuseReport"> | string | null;
    reviewedByAdminId?: Prisma.StringNullableFilter<"AbuseReport"> | string | null;
    reason?: Prisma.EnumAbuseReportReasonFilter<"AbuseReport"> | $Enums.AbuseReportReason;
    description?: Prisma.StringNullableFilter<"AbuseReport"> | string | null;
    status?: Prisma.EnumAbuseReportStatusFilter<"AbuseReport"> | $Enums.AbuseReportStatus;
    createdAt?: Prisma.DateTimeFilter<"AbuseReport"> | Date | string;
    reviewedAt?: Prisma.DateTimeNullableFilter<"AbuseReport"> | Date | string | null;
};
export type AbuseReportCreateWithoutReviewedByAdminInput = {
    id?: string;
    reason: $Enums.AbuseReportReason;
    description?: string | null;
    status?: $Enums.AbuseReportStatus;
    createdAt?: Date | string;
    reviewedAt?: Date | string | null;
    reporterSession?: Prisma.GuestSessionCreateNestedOneWithoutReportsSubmittedInput;
    reportedSession?: Prisma.GuestSessionCreateNestedOneWithoutReportsReceivedInput;
    room?: Prisma.ChatRoomCreateNestedOneWithoutReportsInput;
};
export type AbuseReportUncheckedCreateWithoutReviewedByAdminInput = {
    id?: string;
    reporterSessionId?: string | null;
    reportedSessionId?: string | null;
    roomId?: string | null;
    reason: $Enums.AbuseReportReason;
    description?: string | null;
    status?: $Enums.AbuseReportStatus;
    createdAt?: Date | string;
    reviewedAt?: Date | string | null;
};
export type AbuseReportCreateOrConnectWithoutReviewedByAdminInput = {
    where: Prisma.AbuseReportWhereUniqueInput;
    create: Prisma.XOR<Prisma.AbuseReportCreateWithoutReviewedByAdminInput, Prisma.AbuseReportUncheckedCreateWithoutReviewedByAdminInput>;
};
export type AbuseReportCreateManyReviewedByAdminInputEnvelope = {
    data: Prisma.AbuseReportCreateManyReviewedByAdminInput | Prisma.AbuseReportCreateManyReviewedByAdminInput[];
    skipDuplicates?: boolean;
};
export type AbuseReportUpsertWithWhereUniqueWithoutReviewedByAdminInput = {
    where: Prisma.AbuseReportWhereUniqueInput;
    update: Prisma.XOR<Prisma.AbuseReportUpdateWithoutReviewedByAdminInput, Prisma.AbuseReportUncheckedUpdateWithoutReviewedByAdminInput>;
    create: Prisma.XOR<Prisma.AbuseReportCreateWithoutReviewedByAdminInput, Prisma.AbuseReportUncheckedCreateWithoutReviewedByAdminInput>;
};
export type AbuseReportUpdateWithWhereUniqueWithoutReviewedByAdminInput = {
    where: Prisma.AbuseReportWhereUniqueInput;
    data: Prisma.XOR<Prisma.AbuseReportUpdateWithoutReviewedByAdminInput, Prisma.AbuseReportUncheckedUpdateWithoutReviewedByAdminInput>;
};
export type AbuseReportUpdateManyWithWhereWithoutReviewedByAdminInput = {
    where: Prisma.AbuseReportScalarWhereInput;
    data: Prisma.XOR<Prisma.AbuseReportUpdateManyMutationInput, Prisma.AbuseReportUncheckedUpdateManyWithoutReviewedByAdminInput>;
};
export type AbuseReportCreateWithoutReporterSessionInput = {
    id?: string;
    reason: $Enums.AbuseReportReason;
    description?: string | null;
    status?: $Enums.AbuseReportStatus;
    createdAt?: Date | string;
    reviewedAt?: Date | string | null;
    reportedSession?: Prisma.GuestSessionCreateNestedOneWithoutReportsReceivedInput;
    room?: Prisma.ChatRoomCreateNestedOneWithoutReportsInput;
    reviewedByAdmin?: Prisma.AdminUserCreateNestedOneWithoutReviewedReportsInput;
};
export type AbuseReportUncheckedCreateWithoutReporterSessionInput = {
    id?: string;
    reportedSessionId?: string | null;
    roomId?: string | null;
    reviewedByAdminId?: string | null;
    reason: $Enums.AbuseReportReason;
    description?: string | null;
    status?: $Enums.AbuseReportStatus;
    createdAt?: Date | string;
    reviewedAt?: Date | string | null;
};
export type AbuseReportCreateOrConnectWithoutReporterSessionInput = {
    where: Prisma.AbuseReportWhereUniqueInput;
    create: Prisma.XOR<Prisma.AbuseReportCreateWithoutReporterSessionInput, Prisma.AbuseReportUncheckedCreateWithoutReporterSessionInput>;
};
export type AbuseReportCreateManyReporterSessionInputEnvelope = {
    data: Prisma.AbuseReportCreateManyReporterSessionInput | Prisma.AbuseReportCreateManyReporterSessionInput[];
    skipDuplicates?: boolean;
};
export type AbuseReportCreateWithoutReportedSessionInput = {
    id?: string;
    reason: $Enums.AbuseReportReason;
    description?: string | null;
    status?: $Enums.AbuseReportStatus;
    createdAt?: Date | string;
    reviewedAt?: Date | string | null;
    reporterSession?: Prisma.GuestSessionCreateNestedOneWithoutReportsSubmittedInput;
    room?: Prisma.ChatRoomCreateNestedOneWithoutReportsInput;
    reviewedByAdmin?: Prisma.AdminUserCreateNestedOneWithoutReviewedReportsInput;
};
export type AbuseReportUncheckedCreateWithoutReportedSessionInput = {
    id?: string;
    reporterSessionId?: string | null;
    roomId?: string | null;
    reviewedByAdminId?: string | null;
    reason: $Enums.AbuseReportReason;
    description?: string | null;
    status?: $Enums.AbuseReportStatus;
    createdAt?: Date | string;
    reviewedAt?: Date | string | null;
};
export type AbuseReportCreateOrConnectWithoutReportedSessionInput = {
    where: Prisma.AbuseReportWhereUniqueInput;
    create: Prisma.XOR<Prisma.AbuseReportCreateWithoutReportedSessionInput, Prisma.AbuseReportUncheckedCreateWithoutReportedSessionInput>;
};
export type AbuseReportCreateManyReportedSessionInputEnvelope = {
    data: Prisma.AbuseReportCreateManyReportedSessionInput | Prisma.AbuseReportCreateManyReportedSessionInput[];
    skipDuplicates?: boolean;
};
export type AbuseReportUpsertWithWhereUniqueWithoutReporterSessionInput = {
    where: Prisma.AbuseReportWhereUniqueInput;
    update: Prisma.XOR<Prisma.AbuseReportUpdateWithoutReporterSessionInput, Prisma.AbuseReportUncheckedUpdateWithoutReporterSessionInput>;
    create: Prisma.XOR<Prisma.AbuseReportCreateWithoutReporterSessionInput, Prisma.AbuseReportUncheckedCreateWithoutReporterSessionInput>;
};
export type AbuseReportUpdateWithWhereUniqueWithoutReporterSessionInput = {
    where: Prisma.AbuseReportWhereUniqueInput;
    data: Prisma.XOR<Prisma.AbuseReportUpdateWithoutReporterSessionInput, Prisma.AbuseReportUncheckedUpdateWithoutReporterSessionInput>;
};
export type AbuseReportUpdateManyWithWhereWithoutReporterSessionInput = {
    where: Prisma.AbuseReportScalarWhereInput;
    data: Prisma.XOR<Prisma.AbuseReportUpdateManyMutationInput, Prisma.AbuseReportUncheckedUpdateManyWithoutReporterSessionInput>;
};
export type AbuseReportUpsertWithWhereUniqueWithoutReportedSessionInput = {
    where: Prisma.AbuseReportWhereUniqueInput;
    update: Prisma.XOR<Prisma.AbuseReportUpdateWithoutReportedSessionInput, Prisma.AbuseReportUncheckedUpdateWithoutReportedSessionInput>;
    create: Prisma.XOR<Prisma.AbuseReportCreateWithoutReportedSessionInput, Prisma.AbuseReportUncheckedCreateWithoutReportedSessionInput>;
};
export type AbuseReportUpdateWithWhereUniqueWithoutReportedSessionInput = {
    where: Prisma.AbuseReportWhereUniqueInput;
    data: Prisma.XOR<Prisma.AbuseReportUpdateWithoutReportedSessionInput, Prisma.AbuseReportUncheckedUpdateWithoutReportedSessionInput>;
};
export type AbuseReportUpdateManyWithWhereWithoutReportedSessionInput = {
    where: Prisma.AbuseReportScalarWhereInput;
    data: Prisma.XOR<Prisma.AbuseReportUpdateManyMutationInput, Prisma.AbuseReportUncheckedUpdateManyWithoutReportedSessionInput>;
};
export type AbuseReportCreateManyRoomInput = {
    id?: string;
    reporterSessionId?: string | null;
    reportedSessionId?: string | null;
    reviewedByAdminId?: string | null;
    reason: $Enums.AbuseReportReason;
    description?: string | null;
    status?: $Enums.AbuseReportStatus;
    createdAt?: Date | string;
    reviewedAt?: Date | string | null;
};
export type AbuseReportUpdateWithoutRoomInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reason?: Prisma.EnumAbuseReportReasonFieldUpdateOperationsInput | $Enums.AbuseReportReason;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAbuseReportStatusFieldUpdateOperationsInput | $Enums.AbuseReportStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reporterSession?: Prisma.GuestSessionUpdateOneWithoutReportsSubmittedNestedInput;
    reportedSession?: Prisma.GuestSessionUpdateOneWithoutReportsReceivedNestedInput;
    reviewedByAdmin?: Prisma.AdminUserUpdateOneWithoutReviewedReportsNestedInput;
};
export type AbuseReportUncheckedUpdateWithoutRoomInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reporterSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportedSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewedByAdminId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.EnumAbuseReportReasonFieldUpdateOperationsInput | $Enums.AbuseReportReason;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAbuseReportStatusFieldUpdateOperationsInput | $Enums.AbuseReportStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AbuseReportUncheckedUpdateManyWithoutRoomInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reporterSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportedSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewedByAdminId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.EnumAbuseReportReasonFieldUpdateOperationsInput | $Enums.AbuseReportReason;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAbuseReportStatusFieldUpdateOperationsInput | $Enums.AbuseReportStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AbuseReportCreateManyReviewedByAdminInput = {
    id?: string;
    reporterSessionId?: string | null;
    reportedSessionId?: string | null;
    roomId?: string | null;
    reason: $Enums.AbuseReportReason;
    description?: string | null;
    status?: $Enums.AbuseReportStatus;
    createdAt?: Date | string;
    reviewedAt?: Date | string | null;
};
export type AbuseReportUpdateWithoutReviewedByAdminInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reason?: Prisma.EnumAbuseReportReasonFieldUpdateOperationsInput | $Enums.AbuseReportReason;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAbuseReportStatusFieldUpdateOperationsInput | $Enums.AbuseReportStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reporterSession?: Prisma.GuestSessionUpdateOneWithoutReportsSubmittedNestedInput;
    reportedSession?: Prisma.GuestSessionUpdateOneWithoutReportsReceivedNestedInput;
    room?: Prisma.ChatRoomUpdateOneWithoutReportsNestedInput;
};
export type AbuseReportUncheckedUpdateWithoutReviewedByAdminInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reporterSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportedSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    roomId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.EnumAbuseReportReasonFieldUpdateOperationsInput | $Enums.AbuseReportReason;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAbuseReportStatusFieldUpdateOperationsInput | $Enums.AbuseReportStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AbuseReportUncheckedUpdateManyWithoutReviewedByAdminInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reporterSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportedSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    roomId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.EnumAbuseReportReasonFieldUpdateOperationsInput | $Enums.AbuseReportReason;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAbuseReportStatusFieldUpdateOperationsInput | $Enums.AbuseReportStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AbuseReportCreateManyReporterSessionInput = {
    id?: string;
    reportedSessionId?: string | null;
    roomId?: string | null;
    reviewedByAdminId?: string | null;
    reason: $Enums.AbuseReportReason;
    description?: string | null;
    status?: $Enums.AbuseReportStatus;
    createdAt?: Date | string;
    reviewedAt?: Date | string | null;
};
export type AbuseReportCreateManyReportedSessionInput = {
    id?: string;
    reporterSessionId?: string | null;
    roomId?: string | null;
    reviewedByAdminId?: string | null;
    reason: $Enums.AbuseReportReason;
    description?: string | null;
    status?: $Enums.AbuseReportStatus;
    createdAt?: Date | string;
    reviewedAt?: Date | string | null;
};
export type AbuseReportUpdateWithoutReporterSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reason?: Prisma.EnumAbuseReportReasonFieldUpdateOperationsInput | $Enums.AbuseReportReason;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAbuseReportStatusFieldUpdateOperationsInput | $Enums.AbuseReportStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reportedSession?: Prisma.GuestSessionUpdateOneWithoutReportsReceivedNestedInput;
    room?: Prisma.ChatRoomUpdateOneWithoutReportsNestedInput;
    reviewedByAdmin?: Prisma.AdminUserUpdateOneWithoutReviewedReportsNestedInput;
};
export type AbuseReportUncheckedUpdateWithoutReporterSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    roomId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewedByAdminId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.EnumAbuseReportReasonFieldUpdateOperationsInput | $Enums.AbuseReportReason;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAbuseReportStatusFieldUpdateOperationsInput | $Enums.AbuseReportStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AbuseReportUncheckedUpdateManyWithoutReporterSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    roomId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewedByAdminId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.EnumAbuseReportReasonFieldUpdateOperationsInput | $Enums.AbuseReportReason;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAbuseReportStatusFieldUpdateOperationsInput | $Enums.AbuseReportStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AbuseReportUpdateWithoutReportedSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reason?: Prisma.EnumAbuseReportReasonFieldUpdateOperationsInput | $Enums.AbuseReportReason;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAbuseReportStatusFieldUpdateOperationsInput | $Enums.AbuseReportStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reporterSession?: Prisma.GuestSessionUpdateOneWithoutReportsSubmittedNestedInput;
    room?: Prisma.ChatRoomUpdateOneWithoutReportsNestedInput;
    reviewedByAdmin?: Prisma.AdminUserUpdateOneWithoutReviewedReportsNestedInput;
};
export type AbuseReportUncheckedUpdateWithoutReportedSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reporterSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    roomId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewedByAdminId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.EnumAbuseReportReasonFieldUpdateOperationsInput | $Enums.AbuseReportReason;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAbuseReportStatusFieldUpdateOperationsInput | $Enums.AbuseReportStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AbuseReportUncheckedUpdateManyWithoutReportedSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    reporterSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    roomId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewedByAdminId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.EnumAbuseReportReasonFieldUpdateOperationsInput | $Enums.AbuseReportReason;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumAbuseReportStatusFieldUpdateOperationsInput | $Enums.AbuseReportStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type AbuseReportSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    reporterSessionId?: boolean;
    reportedSessionId?: boolean;
    roomId?: boolean;
    reviewedByAdminId?: boolean;
    reason?: boolean;
    description?: boolean;
    status?: boolean;
    createdAt?: boolean;
    reviewedAt?: boolean;
    reporterSession?: boolean | Prisma.AbuseReport$reporterSessionArgs<ExtArgs>;
    reportedSession?: boolean | Prisma.AbuseReport$reportedSessionArgs<ExtArgs>;
    room?: boolean | Prisma.AbuseReport$roomArgs<ExtArgs>;
    reviewedByAdmin?: boolean | Prisma.AbuseReport$reviewedByAdminArgs<ExtArgs>;
}, ExtArgs["result"]["abuseReport"]>;
export type AbuseReportSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    reporterSessionId?: boolean;
    reportedSessionId?: boolean;
    roomId?: boolean;
    reviewedByAdminId?: boolean;
    reason?: boolean;
    description?: boolean;
    status?: boolean;
    createdAt?: boolean;
    reviewedAt?: boolean;
    reporterSession?: boolean | Prisma.AbuseReport$reporterSessionArgs<ExtArgs>;
    reportedSession?: boolean | Prisma.AbuseReport$reportedSessionArgs<ExtArgs>;
    room?: boolean | Prisma.AbuseReport$roomArgs<ExtArgs>;
    reviewedByAdmin?: boolean | Prisma.AbuseReport$reviewedByAdminArgs<ExtArgs>;
}, ExtArgs["result"]["abuseReport"]>;
export type AbuseReportSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    reporterSessionId?: boolean;
    reportedSessionId?: boolean;
    roomId?: boolean;
    reviewedByAdminId?: boolean;
    reason?: boolean;
    description?: boolean;
    status?: boolean;
    createdAt?: boolean;
    reviewedAt?: boolean;
    reporterSession?: boolean | Prisma.AbuseReport$reporterSessionArgs<ExtArgs>;
    reportedSession?: boolean | Prisma.AbuseReport$reportedSessionArgs<ExtArgs>;
    room?: boolean | Prisma.AbuseReport$roomArgs<ExtArgs>;
    reviewedByAdmin?: boolean | Prisma.AbuseReport$reviewedByAdminArgs<ExtArgs>;
}, ExtArgs["result"]["abuseReport"]>;
export type AbuseReportSelectScalar = {
    id?: boolean;
    reporterSessionId?: boolean;
    reportedSessionId?: boolean;
    roomId?: boolean;
    reviewedByAdminId?: boolean;
    reason?: boolean;
    description?: boolean;
    status?: boolean;
    createdAt?: boolean;
    reviewedAt?: boolean;
};
export type AbuseReportOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "reporterSessionId" | "reportedSessionId" | "roomId" | "reviewedByAdminId" | "reason" | "description" | "status" | "createdAt" | "reviewedAt", ExtArgs["result"]["abuseReport"]>;
export type AbuseReportInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    reporterSession?: boolean | Prisma.AbuseReport$reporterSessionArgs<ExtArgs>;
    reportedSession?: boolean | Prisma.AbuseReport$reportedSessionArgs<ExtArgs>;
    room?: boolean | Prisma.AbuseReport$roomArgs<ExtArgs>;
    reviewedByAdmin?: boolean | Prisma.AbuseReport$reviewedByAdminArgs<ExtArgs>;
};
export type AbuseReportIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    reporterSession?: boolean | Prisma.AbuseReport$reporterSessionArgs<ExtArgs>;
    reportedSession?: boolean | Prisma.AbuseReport$reportedSessionArgs<ExtArgs>;
    room?: boolean | Prisma.AbuseReport$roomArgs<ExtArgs>;
    reviewedByAdmin?: boolean | Prisma.AbuseReport$reviewedByAdminArgs<ExtArgs>;
};
export type AbuseReportIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    reporterSession?: boolean | Prisma.AbuseReport$reporterSessionArgs<ExtArgs>;
    reportedSession?: boolean | Prisma.AbuseReport$reportedSessionArgs<ExtArgs>;
    room?: boolean | Prisma.AbuseReport$roomArgs<ExtArgs>;
    reviewedByAdmin?: boolean | Prisma.AbuseReport$reviewedByAdminArgs<ExtArgs>;
};
export type $AbuseReportPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AbuseReport";
    objects: {
        reporterSession: Prisma.$GuestSessionPayload<ExtArgs> | null;
        reportedSession: Prisma.$GuestSessionPayload<ExtArgs> | null;
        room: Prisma.$ChatRoomPayload<ExtArgs> | null;
        reviewedByAdmin: Prisma.$AdminUserPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        reporterSessionId: string | null;
        reportedSessionId: string | null;
        roomId: string | null;
        reviewedByAdminId: string | null;
        reason: $Enums.AbuseReportReason;
        description: string | null;
        status: $Enums.AbuseReportStatus;
        createdAt: Date;
        reviewedAt: Date | null;
    }, ExtArgs["result"]["abuseReport"]>;
    composites: {};
};
export type AbuseReportGetPayload<S extends boolean | null | undefined | AbuseReportDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AbuseReportPayload, S>;
export type AbuseReportCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AbuseReportFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AbuseReportCountAggregateInputType | true;
};
export interface AbuseReportDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AbuseReport'];
        meta: {
            name: 'AbuseReport';
        };
    };
    findUnique<T extends AbuseReportFindUniqueArgs>(args: Prisma.SelectSubset<T, AbuseReportFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AbuseReportClient<runtime.Types.Result.GetResult<Prisma.$AbuseReportPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AbuseReportFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AbuseReportFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AbuseReportClient<runtime.Types.Result.GetResult<Prisma.$AbuseReportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AbuseReportFindFirstArgs>(args?: Prisma.SelectSubset<T, AbuseReportFindFirstArgs<ExtArgs>>): Prisma.Prisma__AbuseReportClient<runtime.Types.Result.GetResult<Prisma.$AbuseReportPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AbuseReportFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AbuseReportFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AbuseReportClient<runtime.Types.Result.GetResult<Prisma.$AbuseReportPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AbuseReportFindManyArgs>(args?: Prisma.SelectSubset<T, AbuseReportFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AbuseReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AbuseReportCreateArgs>(args: Prisma.SelectSubset<T, AbuseReportCreateArgs<ExtArgs>>): Prisma.Prisma__AbuseReportClient<runtime.Types.Result.GetResult<Prisma.$AbuseReportPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AbuseReportCreateManyArgs>(args?: Prisma.SelectSubset<T, AbuseReportCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AbuseReportCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AbuseReportCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AbuseReportPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AbuseReportDeleteArgs>(args: Prisma.SelectSubset<T, AbuseReportDeleteArgs<ExtArgs>>): Prisma.Prisma__AbuseReportClient<runtime.Types.Result.GetResult<Prisma.$AbuseReportPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AbuseReportUpdateArgs>(args: Prisma.SelectSubset<T, AbuseReportUpdateArgs<ExtArgs>>): Prisma.Prisma__AbuseReportClient<runtime.Types.Result.GetResult<Prisma.$AbuseReportPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AbuseReportDeleteManyArgs>(args?: Prisma.SelectSubset<T, AbuseReportDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AbuseReportUpdateManyArgs>(args: Prisma.SelectSubset<T, AbuseReportUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AbuseReportUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AbuseReportUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AbuseReportPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AbuseReportUpsertArgs>(args: Prisma.SelectSubset<T, AbuseReportUpsertArgs<ExtArgs>>): Prisma.Prisma__AbuseReportClient<runtime.Types.Result.GetResult<Prisma.$AbuseReportPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AbuseReportCountArgs>(args?: Prisma.Subset<T, AbuseReportCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AbuseReportCountAggregateOutputType> : number>;
    aggregate<T extends AbuseReportAggregateArgs>(args: Prisma.Subset<T, AbuseReportAggregateArgs>): Prisma.PrismaPromise<GetAbuseReportAggregateType<T>>;
    groupBy<T extends AbuseReportGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AbuseReportGroupByArgs['orderBy'];
    } : {
        orderBy?: AbuseReportGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AbuseReportGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAbuseReportGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AbuseReportFieldRefs;
}
export interface Prisma__AbuseReportClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    reporterSession<T extends Prisma.AbuseReport$reporterSessionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AbuseReport$reporterSessionArgs<ExtArgs>>): Prisma.Prisma__GuestSessionClient<runtime.Types.Result.GetResult<Prisma.$GuestSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    reportedSession<T extends Prisma.AbuseReport$reportedSessionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AbuseReport$reportedSessionArgs<ExtArgs>>): Prisma.Prisma__GuestSessionClient<runtime.Types.Result.GetResult<Prisma.$GuestSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    room<T extends Prisma.AbuseReport$roomArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AbuseReport$roomArgs<ExtArgs>>): Prisma.Prisma__ChatRoomClient<runtime.Types.Result.GetResult<Prisma.$ChatRoomPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    reviewedByAdmin<T extends Prisma.AbuseReport$reviewedByAdminArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AbuseReport$reviewedByAdminArgs<ExtArgs>>): Prisma.Prisma__AdminUserClient<runtime.Types.Result.GetResult<Prisma.$AdminUserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AbuseReportFieldRefs {
    readonly id: Prisma.FieldRef<"AbuseReport", 'String'>;
    readonly reporterSessionId: Prisma.FieldRef<"AbuseReport", 'String'>;
    readonly reportedSessionId: Prisma.FieldRef<"AbuseReport", 'String'>;
    readonly roomId: Prisma.FieldRef<"AbuseReport", 'String'>;
    readonly reviewedByAdminId: Prisma.FieldRef<"AbuseReport", 'String'>;
    readonly reason: Prisma.FieldRef<"AbuseReport", 'AbuseReportReason'>;
    readonly description: Prisma.FieldRef<"AbuseReport", 'String'>;
    readonly status: Prisma.FieldRef<"AbuseReport", 'AbuseReportStatus'>;
    readonly createdAt: Prisma.FieldRef<"AbuseReport", 'DateTime'>;
    readonly reviewedAt: Prisma.FieldRef<"AbuseReport", 'DateTime'>;
}
export type AbuseReportFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AbuseReportSelect<ExtArgs> | null;
    omit?: Prisma.AbuseReportOmit<ExtArgs> | null;
    include?: Prisma.AbuseReportInclude<ExtArgs> | null;
    where: Prisma.AbuseReportWhereUniqueInput;
};
export type AbuseReportFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AbuseReportSelect<ExtArgs> | null;
    omit?: Prisma.AbuseReportOmit<ExtArgs> | null;
    include?: Prisma.AbuseReportInclude<ExtArgs> | null;
    where: Prisma.AbuseReportWhereUniqueInput;
};
export type AbuseReportFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AbuseReportFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AbuseReportFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AbuseReportCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AbuseReportSelect<ExtArgs> | null;
    omit?: Prisma.AbuseReportOmit<ExtArgs> | null;
    include?: Prisma.AbuseReportInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AbuseReportCreateInput, Prisma.AbuseReportUncheckedCreateInput>;
};
export type AbuseReportCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AbuseReportCreateManyInput | Prisma.AbuseReportCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AbuseReportCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AbuseReportSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AbuseReportOmit<ExtArgs> | null;
    data: Prisma.AbuseReportCreateManyInput | Prisma.AbuseReportCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.AbuseReportIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type AbuseReportUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AbuseReportSelect<ExtArgs> | null;
    omit?: Prisma.AbuseReportOmit<ExtArgs> | null;
    include?: Prisma.AbuseReportInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AbuseReportUpdateInput, Prisma.AbuseReportUncheckedUpdateInput>;
    where: Prisma.AbuseReportWhereUniqueInput;
};
export type AbuseReportUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AbuseReportUpdateManyMutationInput, Prisma.AbuseReportUncheckedUpdateManyInput>;
    where?: Prisma.AbuseReportWhereInput;
    limit?: number;
};
export type AbuseReportUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AbuseReportSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AbuseReportOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AbuseReportUpdateManyMutationInput, Prisma.AbuseReportUncheckedUpdateManyInput>;
    where?: Prisma.AbuseReportWhereInput;
    limit?: number;
    include?: Prisma.AbuseReportIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type AbuseReportUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AbuseReportSelect<ExtArgs> | null;
    omit?: Prisma.AbuseReportOmit<ExtArgs> | null;
    include?: Prisma.AbuseReportInclude<ExtArgs> | null;
    where: Prisma.AbuseReportWhereUniqueInput;
    create: Prisma.XOR<Prisma.AbuseReportCreateInput, Prisma.AbuseReportUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AbuseReportUpdateInput, Prisma.AbuseReportUncheckedUpdateInput>;
};
export type AbuseReportDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AbuseReportSelect<ExtArgs> | null;
    omit?: Prisma.AbuseReportOmit<ExtArgs> | null;
    include?: Prisma.AbuseReportInclude<ExtArgs> | null;
    where: Prisma.AbuseReportWhereUniqueInput;
};
export type AbuseReportDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AbuseReportWhereInput;
    limit?: number;
};
export type AbuseReport$reporterSessionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GuestSessionSelect<ExtArgs> | null;
    omit?: Prisma.GuestSessionOmit<ExtArgs> | null;
    include?: Prisma.GuestSessionInclude<ExtArgs> | null;
    where?: Prisma.GuestSessionWhereInput;
};
export type AbuseReport$reportedSessionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GuestSessionSelect<ExtArgs> | null;
    omit?: Prisma.GuestSessionOmit<ExtArgs> | null;
    include?: Prisma.GuestSessionInclude<ExtArgs> | null;
    where?: Prisma.GuestSessionWhereInput;
};
export type AbuseReport$roomArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatRoomSelect<ExtArgs> | null;
    omit?: Prisma.ChatRoomOmit<ExtArgs> | null;
    include?: Prisma.ChatRoomInclude<ExtArgs> | null;
    where?: Prisma.ChatRoomWhereInput;
};
export type AbuseReport$reviewedByAdminArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AdminUserSelect<ExtArgs> | null;
    omit?: Prisma.AdminUserOmit<ExtArgs> | null;
    include?: Prisma.AdminUserInclude<ExtArgs> | null;
    where?: Prisma.AdminUserWhereInput;
};
export type AbuseReportDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AbuseReportSelect<ExtArgs> | null;
    omit?: Prisma.AbuseReportOmit<ExtArgs> | null;
    include?: Prisma.AbuseReportInclude<ExtArgs> | null;
};
