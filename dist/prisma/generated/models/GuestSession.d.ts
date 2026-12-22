import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
export type GuestSessionModel = runtime.Types.Result.DefaultSelection<Prisma.$GuestSessionPayload>;
export type AggregateGuestSession = {
    _count: GuestSessionCountAggregateOutputType | null;
    _min: GuestSessionMinAggregateOutputType | null;
    _max: GuestSessionMaxAggregateOutputType | null;
};
export type GuestSessionMinAggregateOutputType = {
    id: string | null;
    tokenHash: string | null;
    status: $Enums.GuestSessionStatus | null;
    displayName: string | null;
    countryCode: string | null;
    preferredLanguage: string | null;
    ageGateAcceptedAt: Date | null;
    createdIpHash: string | null;
    lastSeenAt: Date | null;
    expiresAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type GuestSessionMaxAggregateOutputType = {
    id: string | null;
    tokenHash: string | null;
    status: $Enums.GuestSessionStatus | null;
    displayName: string | null;
    countryCode: string | null;
    preferredLanguage: string | null;
    ageGateAcceptedAt: Date | null;
    createdIpHash: string | null;
    lastSeenAt: Date | null;
    expiresAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type GuestSessionCountAggregateOutputType = {
    id: number;
    tokenHash: number;
    status: number;
    displayName: number;
    countryCode: number;
    preferredLanguage: number;
    ageGateAcceptedAt: number;
    createdIpHash: number;
    metadata: number;
    lastSeenAt: number;
    expiresAt: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type GuestSessionMinAggregateInputType = {
    id?: true;
    tokenHash?: true;
    status?: true;
    displayName?: true;
    countryCode?: true;
    preferredLanguage?: true;
    ageGateAcceptedAt?: true;
    createdIpHash?: true;
    lastSeenAt?: true;
    expiresAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type GuestSessionMaxAggregateInputType = {
    id?: true;
    tokenHash?: true;
    status?: true;
    displayName?: true;
    countryCode?: true;
    preferredLanguage?: true;
    ageGateAcceptedAt?: true;
    createdIpHash?: true;
    lastSeenAt?: true;
    expiresAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type GuestSessionCountAggregateInputType = {
    id?: true;
    tokenHash?: true;
    status?: true;
    displayName?: true;
    countryCode?: true;
    preferredLanguage?: true;
    ageGateAcceptedAt?: true;
    createdIpHash?: true;
    metadata?: true;
    lastSeenAt?: true;
    expiresAt?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type GuestSessionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GuestSessionWhereInput;
    orderBy?: Prisma.GuestSessionOrderByWithRelationInput | Prisma.GuestSessionOrderByWithRelationInput[];
    cursor?: Prisma.GuestSessionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | GuestSessionCountAggregateInputType;
    _min?: GuestSessionMinAggregateInputType;
    _max?: GuestSessionMaxAggregateInputType;
};
export type GetGuestSessionAggregateType<T extends GuestSessionAggregateArgs> = {
    [P in keyof T & keyof AggregateGuestSession]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateGuestSession[P]> : Prisma.GetScalarType<T[P], AggregateGuestSession[P]>;
};
export type GuestSessionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GuestSessionWhereInput;
    orderBy?: Prisma.GuestSessionOrderByWithAggregationInput | Prisma.GuestSessionOrderByWithAggregationInput[];
    by: Prisma.GuestSessionScalarFieldEnum[] | Prisma.GuestSessionScalarFieldEnum;
    having?: Prisma.GuestSessionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: GuestSessionCountAggregateInputType | true;
    _min?: GuestSessionMinAggregateInputType;
    _max?: GuestSessionMaxAggregateInputType;
};
export type GuestSessionGroupByOutputType = {
    id: string;
    tokenHash: string;
    status: $Enums.GuestSessionStatus;
    displayName: string;
    countryCode: string | null;
    preferredLanguage: string | null;
    ageGateAcceptedAt: Date | null;
    createdIpHash: string | null;
    metadata: runtime.JsonValue | null;
    lastSeenAt: Date;
    expiresAt: Date;
    createdAt: Date;
    updatedAt: Date;
    _count: GuestSessionCountAggregateOutputType | null;
    _min: GuestSessionMinAggregateOutputType | null;
    _max: GuestSessionMaxAggregateOutputType | null;
};
export type GetGuestSessionGroupByPayload<T extends GuestSessionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<GuestSessionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof GuestSessionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], GuestSessionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], GuestSessionGroupByOutputType[P]>;
}>>;
export type GuestSessionWhereInput = {
    AND?: Prisma.GuestSessionWhereInput | Prisma.GuestSessionWhereInput[];
    OR?: Prisma.GuestSessionWhereInput[];
    NOT?: Prisma.GuestSessionWhereInput | Prisma.GuestSessionWhereInput[];
    id?: Prisma.StringFilter<"GuestSession"> | string;
    tokenHash?: Prisma.StringFilter<"GuestSession"> | string;
    status?: Prisma.EnumGuestSessionStatusFilter<"GuestSession"> | $Enums.GuestSessionStatus;
    displayName?: Prisma.StringFilter<"GuestSession"> | string;
    countryCode?: Prisma.StringNullableFilter<"GuestSession"> | string | null;
    preferredLanguage?: Prisma.StringNullableFilter<"GuestSession"> | string | null;
    ageGateAcceptedAt?: Prisma.DateTimeNullableFilter<"GuestSession"> | Date | string | null;
    createdIpHash?: Prisma.StringNullableFilter<"GuestSession"> | string | null;
    metadata?: Prisma.JsonNullableFilter<"GuestSession">;
    lastSeenAt?: Prisma.DateTimeFilter<"GuestSession"> | Date | string;
    expiresAt?: Prisma.DateTimeFilter<"GuestSession"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"GuestSession"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"GuestSession"> | Date | string;
    chatParticipations?: Prisma.ChatParticipantListRelationFilter;
    reportsSubmitted?: Prisma.AbuseReportListRelationFilter;
    reportsReceived?: Prisma.AbuseReportListRelationFilter;
    moderationActions?: Prisma.ModerationActionListRelationFilter;
    interests?: Prisma.SessionInterestListRelationFilter;
};
export type GuestSessionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    tokenHash?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    displayName?: Prisma.SortOrder;
    countryCode?: Prisma.SortOrderInput | Prisma.SortOrder;
    preferredLanguage?: Prisma.SortOrderInput | Prisma.SortOrder;
    ageGateAcceptedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdIpHash?: Prisma.SortOrderInput | Prisma.SortOrder;
    metadata?: Prisma.SortOrderInput | Prisma.SortOrder;
    lastSeenAt?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    chatParticipations?: Prisma.ChatParticipantOrderByRelationAggregateInput;
    reportsSubmitted?: Prisma.AbuseReportOrderByRelationAggregateInput;
    reportsReceived?: Prisma.AbuseReportOrderByRelationAggregateInput;
    moderationActions?: Prisma.ModerationActionOrderByRelationAggregateInput;
    interests?: Prisma.SessionInterestOrderByRelationAggregateInput;
};
export type GuestSessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    tokenHash?: string;
    AND?: Prisma.GuestSessionWhereInput | Prisma.GuestSessionWhereInput[];
    OR?: Prisma.GuestSessionWhereInput[];
    NOT?: Prisma.GuestSessionWhereInput | Prisma.GuestSessionWhereInput[];
    status?: Prisma.EnumGuestSessionStatusFilter<"GuestSession"> | $Enums.GuestSessionStatus;
    displayName?: Prisma.StringFilter<"GuestSession"> | string;
    countryCode?: Prisma.StringNullableFilter<"GuestSession"> | string | null;
    preferredLanguage?: Prisma.StringNullableFilter<"GuestSession"> | string | null;
    ageGateAcceptedAt?: Prisma.DateTimeNullableFilter<"GuestSession"> | Date | string | null;
    createdIpHash?: Prisma.StringNullableFilter<"GuestSession"> | string | null;
    metadata?: Prisma.JsonNullableFilter<"GuestSession">;
    lastSeenAt?: Prisma.DateTimeFilter<"GuestSession"> | Date | string;
    expiresAt?: Prisma.DateTimeFilter<"GuestSession"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"GuestSession"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"GuestSession"> | Date | string;
    chatParticipations?: Prisma.ChatParticipantListRelationFilter;
    reportsSubmitted?: Prisma.AbuseReportListRelationFilter;
    reportsReceived?: Prisma.AbuseReportListRelationFilter;
    moderationActions?: Prisma.ModerationActionListRelationFilter;
    interests?: Prisma.SessionInterestListRelationFilter;
}, "id" | "tokenHash">;
export type GuestSessionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    tokenHash?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    displayName?: Prisma.SortOrder;
    countryCode?: Prisma.SortOrderInput | Prisma.SortOrder;
    preferredLanguage?: Prisma.SortOrderInput | Prisma.SortOrder;
    ageGateAcceptedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdIpHash?: Prisma.SortOrderInput | Prisma.SortOrder;
    metadata?: Prisma.SortOrderInput | Prisma.SortOrder;
    lastSeenAt?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.GuestSessionCountOrderByAggregateInput;
    _max?: Prisma.GuestSessionMaxOrderByAggregateInput;
    _min?: Prisma.GuestSessionMinOrderByAggregateInput;
};
export type GuestSessionScalarWhereWithAggregatesInput = {
    AND?: Prisma.GuestSessionScalarWhereWithAggregatesInput | Prisma.GuestSessionScalarWhereWithAggregatesInput[];
    OR?: Prisma.GuestSessionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.GuestSessionScalarWhereWithAggregatesInput | Prisma.GuestSessionScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"GuestSession"> | string;
    tokenHash?: Prisma.StringWithAggregatesFilter<"GuestSession"> | string;
    status?: Prisma.EnumGuestSessionStatusWithAggregatesFilter<"GuestSession"> | $Enums.GuestSessionStatus;
    displayName?: Prisma.StringWithAggregatesFilter<"GuestSession"> | string;
    countryCode?: Prisma.StringNullableWithAggregatesFilter<"GuestSession"> | string | null;
    preferredLanguage?: Prisma.StringNullableWithAggregatesFilter<"GuestSession"> | string | null;
    ageGateAcceptedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"GuestSession"> | Date | string | null;
    createdIpHash?: Prisma.StringNullableWithAggregatesFilter<"GuestSession"> | string | null;
    metadata?: Prisma.JsonNullableWithAggregatesFilter<"GuestSession">;
    lastSeenAt?: Prisma.DateTimeWithAggregatesFilter<"GuestSession"> | Date | string;
    expiresAt?: Prisma.DateTimeWithAggregatesFilter<"GuestSession"> | Date | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"GuestSession"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"GuestSession"> | Date | string;
};
export type GuestSessionCreateInput = {
    id?: string;
    tokenHash: string;
    status?: $Enums.GuestSessionStatus;
    displayName: string;
    countryCode?: string | null;
    preferredLanguage?: string | null;
    ageGateAcceptedAt?: Date | string | null;
    createdIpHash?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Date | string;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    chatParticipations?: Prisma.ChatParticipantCreateNestedManyWithoutSessionInput;
    reportsSubmitted?: Prisma.AbuseReportCreateNestedManyWithoutReporterSessionInput;
    reportsReceived?: Prisma.AbuseReportCreateNestedManyWithoutReportedSessionInput;
    moderationActions?: Prisma.ModerationActionCreateNestedManyWithoutTargetSessionInput;
    interests?: Prisma.SessionInterestCreateNestedManyWithoutSessionInput;
};
export type GuestSessionUncheckedCreateInput = {
    id?: string;
    tokenHash: string;
    status?: $Enums.GuestSessionStatus;
    displayName: string;
    countryCode?: string | null;
    preferredLanguage?: string | null;
    ageGateAcceptedAt?: Date | string | null;
    createdIpHash?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Date | string;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    chatParticipations?: Prisma.ChatParticipantUncheckedCreateNestedManyWithoutSessionInput;
    reportsSubmitted?: Prisma.AbuseReportUncheckedCreateNestedManyWithoutReporterSessionInput;
    reportsReceived?: Prisma.AbuseReportUncheckedCreateNestedManyWithoutReportedSessionInput;
    moderationActions?: Prisma.ModerationActionUncheckedCreateNestedManyWithoutTargetSessionInput;
    interests?: Prisma.SessionInterestUncheckedCreateNestedManyWithoutSessionInput;
};
export type GuestSessionUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumGuestSessionStatusFieldUpdateOperationsInput | $Enums.GuestSessionStatus;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    countryCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLanguage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ageGateAcceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdIpHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    chatParticipations?: Prisma.ChatParticipantUpdateManyWithoutSessionNestedInput;
    reportsSubmitted?: Prisma.AbuseReportUpdateManyWithoutReporterSessionNestedInput;
    reportsReceived?: Prisma.AbuseReportUpdateManyWithoutReportedSessionNestedInput;
    moderationActions?: Prisma.ModerationActionUpdateManyWithoutTargetSessionNestedInput;
    interests?: Prisma.SessionInterestUpdateManyWithoutSessionNestedInput;
};
export type GuestSessionUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumGuestSessionStatusFieldUpdateOperationsInput | $Enums.GuestSessionStatus;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    countryCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLanguage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ageGateAcceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdIpHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    chatParticipations?: Prisma.ChatParticipantUncheckedUpdateManyWithoutSessionNestedInput;
    reportsSubmitted?: Prisma.AbuseReportUncheckedUpdateManyWithoutReporterSessionNestedInput;
    reportsReceived?: Prisma.AbuseReportUncheckedUpdateManyWithoutReportedSessionNestedInput;
    moderationActions?: Prisma.ModerationActionUncheckedUpdateManyWithoutTargetSessionNestedInput;
    interests?: Prisma.SessionInterestUncheckedUpdateManyWithoutSessionNestedInput;
};
export type GuestSessionCreateManyInput = {
    id?: string;
    tokenHash: string;
    status?: $Enums.GuestSessionStatus;
    displayName: string;
    countryCode?: string | null;
    preferredLanguage?: string | null;
    ageGateAcceptedAt?: Date | string | null;
    createdIpHash?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Date | string;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type GuestSessionUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumGuestSessionStatusFieldUpdateOperationsInput | $Enums.GuestSessionStatus;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    countryCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLanguage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ageGateAcceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdIpHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type GuestSessionUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumGuestSessionStatusFieldUpdateOperationsInput | $Enums.GuestSessionStatus;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    countryCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLanguage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ageGateAcceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdIpHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type GuestSessionScalarRelationFilter = {
    is?: Prisma.GuestSessionWhereInput;
    isNot?: Prisma.GuestSessionWhereInput;
};
export type GuestSessionNullableScalarRelationFilter = {
    is?: Prisma.GuestSessionWhereInput | null;
    isNot?: Prisma.GuestSessionWhereInput | null;
};
export type GuestSessionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tokenHash?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    displayName?: Prisma.SortOrder;
    countryCode?: Prisma.SortOrder;
    preferredLanguage?: Prisma.SortOrder;
    ageGateAcceptedAt?: Prisma.SortOrder;
    createdIpHash?: Prisma.SortOrder;
    metadata?: Prisma.SortOrder;
    lastSeenAt?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type GuestSessionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tokenHash?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    displayName?: Prisma.SortOrder;
    countryCode?: Prisma.SortOrder;
    preferredLanguage?: Prisma.SortOrder;
    ageGateAcceptedAt?: Prisma.SortOrder;
    createdIpHash?: Prisma.SortOrder;
    lastSeenAt?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type GuestSessionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    tokenHash?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    displayName?: Prisma.SortOrder;
    countryCode?: Prisma.SortOrder;
    preferredLanguage?: Prisma.SortOrder;
    ageGateAcceptedAt?: Prisma.SortOrder;
    createdIpHash?: Prisma.SortOrder;
    lastSeenAt?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type GuestSessionCreateNestedOneWithoutChatParticipationsInput = {
    create?: Prisma.XOR<Prisma.GuestSessionCreateWithoutChatParticipationsInput, Prisma.GuestSessionUncheckedCreateWithoutChatParticipationsInput>;
    connectOrCreate?: Prisma.GuestSessionCreateOrConnectWithoutChatParticipationsInput;
    connect?: Prisma.GuestSessionWhereUniqueInput;
};
export type GuestSessionUpdateOneRequiredWithoutChatParticipationsNestedInput = {
    create?: Prisma.XOR<Prisma.GuestSessionCreateWithoutChatParticipationsInput, Prisma.GuestSessionUncheckedCreateWithoutChatParticipationsInput>;
    connectOrCreate?: Prisma.GuestSessionCreateOrConnectWithoutChatParticipationsInput;
    upsert?: Prisma.GuestSessionUpsertWithoutChatParticipationsInput;
    connect?: Prisma.GuestSessionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.GuestSessionUpdateToOneWithWhereWithoutChatParticipationsInput, Prisma.GuestSessionUpdateWithoutChatParticipationsInput>, Prisma.GuestSessionUncheckedUpdateWithoutChatParticipationsInput>;
};
export type GuestSessionCreateNestedOneWithoutReportsSubmittedInput = {
    create?: Prisma.XOR<Prisma.GuestSessionCreateWithoutReportsSubmittedInput, Prisma.GuestSessionUncheckedCreateWithoutReportsSubmittedInput>;
    connectOrCreate?: Prisma.GuestSessionCreateOrConnectWithoutReportsSubmittedInput;
    connect?: Prisma.GuestSessionWhereUniqueInput;
};
export type GuestSessionCreateNestedOneWithoutReportsReceivedInput = {
    create?: Prisma.XOR<Prisma.GuestSessionCreateWithoutReportsReceivedInput, Prisma.GuestSessionUncheckedCreateWithoutReportsReceivedInput>;
    connectOrCreate?: Prisma.GuestSessionCreateOrConnectWithoutReportsReceivedInput;
    connect?: Prisma.GuestSessionWhereUniqueInput;
};
export type GuestSessionUpdateOneWithoutReportsSubmittedNestedInput = {
    create?: Prisma.XOR<Prisma.GuestSessionCreateWithoutReportsSubmittedInput, Prisma.GuestSessionUncheckedCreateWithoutReportsSubmittedInput>;
    connectOrCreate?: Prisma.GuestSessionCreateOrConnectWithoutReportsSubmittedInput;
    upsert?: Prisma.GuestSessionUpsertWithoutReportsSubmittedInput;
    disconnect?: Prisma.GuestSessionWhereInput | boolean;
    delete?: Prisma.GuestSessionWhereInput | boolean;
    connect?: Prisma.GuestSessionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.GuestSessionUpdateToOneWithWhereWithoutReportsSubmittedInput, Prisma.GuestSessionUpdateWithoutReportsSubmittedInput>, Prisma.GuestSessionUncheckedUpdateWithoutReportsSubmittedInput>;
};
export type GuestSessionUpdateOneWithoutReportsReceivedNestedInput = {
    create?: Prisma.XOR<Prisma.GuestSessionCreateWithoutReportsReceivedInput, Prisma.GuestSessionUncheckedCreateWithoutReportsReceivedInput>;
    connectOrCreate?: Prisma.GuestSessionCreateOrConnectWithoutReportsReceivedInput;
    upsert?: Prisma.GuestSessionUpsertWithoutReportsReceivedInput;
    disconnect?: Prisma.GuestSessionWhereInput | boolean;
    delete?: Prisma.GuestSessionWhereInput | boolean;
    connect?: Prisma.GuestSessionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.GuestSessionUpdateToOneWithWhereWithoutReportsReceivedInput, Prisma.GuestSessionUpdateWithoutReportsReceivedInput>, Prisma.GuestSessionUncheckedUpdateWithoutReportsReceivedInput>;
};
export type GuestSessionCreateNestedOneWithoutModerationActionsInput = {
    create?: Prisma.XOR<Prisma.GuestSessionCreateWithoutModerationActionsInput, Prisma.GuestSessionUncheckedCreateWithoutModerationActionsInput>;
    connectOrCreate?: Prisma.GuestSessionCreateOrConnectWithoutModerationActionsInput;
    connect?: Prisma.GuestSessionWhereUniqueInput;
};
export type GuestSessionUpdateOneWithoutModerationActionsNestedInput = {
    create?: Prisma.XOR<Prisma.GuestSessionCreateWithoutModerationActionsInput, Prisma.GuestSessionUncheckedCreateWithoutModerationActionsInput>;
    connectOrCreate?: Prisma.GuestSessionCreateOrConnectWithoutModerationActionsInput;
    upsert?: Prisma.GuestSessionUpsertWithoutModerationActionsInput;
    disconnect?: Prisma.GuestSessionWhereInput | boolean;
    delete?: Prisma.GuestSessionWhereInput | boolean;
    connect?: Prisma.GuestSessionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.GuestSessionUpdateToOneWithWhereWithoutModerationActionsInput, Prisma.GuestSessionUpdateWithoutModerationActionsInput>, Prisma.GuestSessionUncheckedUpdateWithoutModerationActionsInput>;
};
export type EnumGuestSessionStatusFieldUpdateOperationsInput = {
    set?: $Enums.GuestSessionStatus;
};
export type GuestSessionCreateNestedOneWithoutInterestsInput = {
    create?: Prisma.XOR<Prisma.GuestSessionCreateWithoutInterestsInput, Prisma.GuestSessionUncheckedCreateWithoutInterestsInput>;
    connectOrCreate?: Prisma.GuestSessionCreateOrConnectWithoutInterestsInput;
    connect?: Prisma.GuestSessionWhereUniqueInput;
};
export type GuestSessionUpdateOneRequiredWithoutInterestsNestedInput = {
    create?: Prisma.XOR<Prisma.GuestSessionCreateWithoutInterestsInput, Prisma.GuestSessionUncheckedCreateWithoutInterestsInput>;
    connectOrCreate?: Prisma.GuestSessionCreateOrConnectWithoutInterestsInput;
    upsert?: Prisma.GuestSessionUpsertWithoutInterestsInput;
    connect?: Prisma.GuestSessionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.GuestSessionUpdateToOneWithWhereWithoutInterestsInput, Prisma.GuestSessionUpdateWithoutInterestsInput>, Prisma.GuestSessionUncheckedUpdateWithoutInterestsInput>;
};
export type GuestSessionCreateWithoutChatParticipationsInput = {
    id?: string;
    tokenHash: string;
    status?: $Enums.GuestSessionStatus;
    displayName: string;
    countryCode?: string | null;
    preferredLanguage?: string | null;
    ageGateAcceptedAt?: Date | string | null;
    createdIpHash?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Date | string;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    reportsSubmitted?: Prisma.AbuseReportCreateNestedManyWithoutReporterSessionInput;
    reportsReceived?: Prisma.AbuseReportCreateNestedManyWithoutReportedSessionInput;
    moderationActions?: Prisma.ModerationActionCreateNestedManyWithoutTargetSessionInput;
    interests?: Prisma.SessionInterestCreateNestedManyWithoutSessionInput;
};
export type GuestSessionUncheckedCreateWithoutChatParticipationsInput = {
    id?: string;
    tokenHash: string;
    status?: $Enums.GuestSessionStatus;
    displayName: string;
    countryCode?: string | null;
    preferredLanguage?: string | null;
    ageGateAcceptedAt?: Date | string | null;
    createdIpHash?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Date | string;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    reportsSubmitted?: Prisma.AbuseReportUncheckedCreateNestedManyWithoutReporterSessionInput;
    reportsReceived?: Prisma.AbuseReportUncheckedCreateNestedManyWithoutReportedSessionInput;
    moderationActions?: Prisma.ModerationActionUncheckedCreateNestedManyWithoutTargetSessionInput;
    interests?: Prisma.SessionInterestUncheckedCreateNestedManyWithoutSessionInput;
};
export type GuestSessionCreateOrConnectWithoutChatParticipationsInput = {
    where: Prisma.GuestSessionWhereUniqueInput;
    create: Prisma.XOR<Prisma.GuestSessionCreateWithoutChatParticipationsInput, Prisma.GuestSessionUncheckedCreateWithoutChatParticipationsInput>;
};
export type GuestSessionUpsertWithoutChatParticipationsInput = {
    update: Prisma.XOR<Prisma.GuestSessionUpdateWithoutChatParticipationsInput, Prisma.GuestSessionUncheckedUpdateWithoutChatParticipationsInput>;
    create: Prisma.XOR<Prisma.GuestSessionCreateWithoutChatParticipationsInput, Prisma.GuestSessionUncheckedCreateWithoutChatParticipationsInput>;
    where?: Prisma.GuestSessionWhereInput;
};
export type GuestSessionUpdateToOneWithWhereWithoutChatParticipationsInput = {
    where?: Prisma.GuestSessionWhereInput;
    data: Prisma.XOR<Prisma.GuestSessionUpdateWithoutChatParticipationsInput, Prisma.GuestSessionUncheckedUpdateWithoutChatParticipationsInput>;
};
export type GuestSessionUpdateWithoutChatParticipationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumGuestSessionStatusFieldUpdateOperationsInput | $Enums.GuestSessionStatus;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    countryCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLanguage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ageGateAcceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdIpHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reportsSubmitted?: Prisma.AbuseReportUpdateManyWithoutReporterSessionNestedInput;
    reportsReceived?: Prisma.AbuseReportUpdateManyWithoutReportedSessionNestedInput;
    moderationActions?: Prisma.ModerationActionUpdateManyWithoutTargetSessionNestedInput;
    interests?: Prisma.SessionInterestUpdateManyWithoutSessionNestedInput;
};
export type GuestSessionUncheckedUpdateWithoutChatParticipationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumGuestSessionStatusFieldUpdateOperationsInput | $Enums.GuestSessionStatus;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    countryCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLanguage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ageGateAcceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdIpHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reportsSubmitted?: Prisma.AbuseReportUncheckedUpdateManyWithoutReporterSessionNestedInput;
    reportsReceived?: Prisma.AbuseReportUncheckedUpdateManyWithoutReportedSessionNestedInput;
    moderationActions?: Prisma.ModerationActionUncheckedUpdateManyWithoutTargetSessionNestedInput;
    interests?: Prisma.SessionInterestUncheckedUpdateManyWithoutSessionNestedInput;
};
export type GuestSessionCreateWithoutReportsSubmittedInput = {
    id?: string;
    tokenHash: string;
    status?: $Enums.GuestSessionStatus;
    displayName: string;
    countryCode?: string | null;
    preferredLanguage?: string | null;
    ageGateAcceptedAt?: Date | string | null;
    createdIpHash?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Date | string;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    chatParticipations?: Prisma.ChatParticipantCreateNestedManyWithoutSessionInput;
    reportsReceived?: Prisma.AbuseReportCreateNestedManyWithoutReportedSessionInput;
    moderationActions?: Prisma.ModerationActionCreateNestedManyWithoutTargetSessionInput;
    interests?: Prisma.SessionInterestCreateNestedManyWithoutSessionInput;
};
export type GuestSessionUncheckedCreateWithoutReportsSubmittedInput = {
    id?: string;
    tokenHash: string;
    status?: $Enums.GuestSessionStatus;
    displayName: string;
    countryCode?: string | null;
    preferredLanguage?: string | null;
    ageGateAcceptedAt?: Date | string | null;
    createdIpHash?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Date | string;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    chatParticipations?: Prisma.ChatParticipantUncheckedCreateNestedManyWithoutSessionInput;
    reportsReceived?: Prisma.AbuseReportUncheckedCreateNestedManyWithoutReportedSessionInput;
    moderationActions?: Prisma.ModerationActionUncheckedCreateNestedManyWithoutTargetSessionInput;
    interests?: Prisma.SessionInterestUncheckedCreateNestedManyWithoutSessionInput;
};
export type GuestSessionCreateOrConnectWithoutReportsSubmittedInput = {
    where: Prisma.GuestSessionWhereUniqueInput;
    create: Prisma.XOR<Prisma.GuestSessionCreateWithoutReportsSubmittedInput, Prisma.GuestSessionUncheckedCreateWithoutReportsSubmittedInput>;
};
export type GuestSessionCreateWithoutReportsReceivedInput = {
    id?: string;
    tokenHash: string;
    status?: $Enums.GuestSessionStatus;
    displayName: string;
    countryCode?: string | null;
    preferredLanguage?: string | null;
    ageGateAcceptedAt?: Date | string | null;
    createdIpHash?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Date | string;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    chatParticipations?: Prisma.ChatParticipantCreateNestedManyWithoutSessionInput;
    reportsSubmitted?: Prisma.AbuseReportCreateNestedManyWithoutReporterSessionInput;
    moderationActions?: Prisma.ModerationActionCreateNestedManyWithoutTargetSessionInput;
    interests?: Prisma.SessionInterestCreateNestedManyWithoutSessionInput;
};
export type GuestSessionUncheckedCreateWithoutReportsReceivedInput = {
    id?: string;
    tokenHash: string;
    status?: $Enums.GuestSessionStatus;
    displayName: string;
    countryCode?: string | null;
    preferredLanguage?: string | null;
    ageGateAcceptedAt?: Date | string | null;
    createdIpHash?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Date | string;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    chatParticipations?: Prisma.ChatParticipantUncheckedCreateNestedManyWithoutSessionInput;
    reportsSubmitted?: Prisma.AbuseReportUncheckedCreateNestedManyWithoutReporterSessionInput;
    moderationActions?: Prisma.ModerationActionUncheckedCreateNestedManyWithoutTargetSessionInput;
    interests?: Prisma.SessionInterestUncheckedCreateNestedManyWithoutSessionInput;
};
export type GuestSessionCreateOrConnectWithoutReportsReceivedInput = {
    where: Prisma.GuestSessionWhereUniqueInput;
    create: Prisma.XOR<Prisma.GuestSessionCreateWithoutReportsReceivedInput, Prisma.GuestSessionUncheckedCreateWithoutReportsReceivedInput>;
};
export type GuestSessionUpsertWithoutReportsSubmittedInput = {
    update: Prisma.XOR<Prisma.GuestSessionUpdateWithoutReportsSubmittedInput, Prisma.GuestSessionUncheckedUpdateWithoutReportsSubmittedInput>;
    create: Prisma.XOR<Prisma.GuestSessionCreateWithoutReportsSubmittedInput, Prisma.GuestSessionUncheckedCreateWithoutReportsSubmittedInput>;
    where?: Prisma.GuestSessionWhereInput;
};
export type GuestSessionUpdateToOneWithWhereWithoutReportsSubmittedInput = {
    where?: Prisma.GuestSessionWhereInput;
    data: Prisma.XOR<Prisma.GuestSessionUpdateWithoutReportsSubmittedInput, Prisma.GuestSessionUncheckedUpdateWithoutReportsSubmittedInput>;
};
export type GuestSessionUpdateWithoutReportsSubmittedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumGuestSessionStatusFieldUpdateOperationsInput | $Enums.GuestSessionStatus;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    countryCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLanguage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ageGateAcceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdIpHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    chatParticipations?: Prisma.ChatParticipantUpdateManyWithoutSessionNestedInput;
    reportsReceived?: Prisma.AbuseReportUpdateManyWithoutReportedSessionNestedInput;
    moderationActions?: Prisma.ModerationActionUpdateManyWithoutTargetSessionNestedInput;
    interests?: Prisma.SessionInterestUpdateManyWithoutSessionNestedInput;
};
export type GuestSessionUncheckedUpdateWithoutReportsSubmittedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumGuestSessionStatusFieldUpdateOperationsInput | $Enums.GuestSessionStatus;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    countryCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLanguage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ageGateAcceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdIpHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    chatParticipations?: Prisma.ChatParticipantUncheckedUpdateManyWithoutSessionNestedInput;
    reportsReceived?: Prisma.AbuseReportUncheckedUpdateManyWithoutReportedSessionNestedInput;
    moderationActions?: Prisma.ModerationActionUncheckedUpdateManyWithoutTargetSessionNestedInput;
    interests?: Prisma.SessionInterestUncheckedUpdateManyWithoutSessionNestedInput;
};
export type GuestSessionUpsertWithoutReportsReceivedInput = {
    update: Prisma.XOR<Prisma.GuestSessionUpdateWithoutReportsReceivedInput, Prisma.GuestSessionUncheckedUpdateWithoutReportsReceivedInput>;
    create: Prisma.XOR<Prisma.GuestSessionCreateWithoutReportsReceivedInput, Prisma.GuestSessionUncheckedCreateWithoutReportsReceivedInput>;
    where?: Prisma.GuestSessionWhereInput;
};
export type GuestSessionUpdateToOneWithWhereWithoutReportsReceivedInput = {
    where?: Prisma.GuestSessionWhereInput;
    data: Prisma.XOR<Prisma.GuestSessionUpdateWithoutReportsReceivedInput, Prisma.GuestSessionUncheckedUpdateWithoutReportsReceivedInput>;
};
export type GuestSessionUpdateWithoutReportsReceivedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumGuestSessionStatusFieldUpdateOperationsInput | $Enums.GuestSessionStatus;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    countryCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLanguage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ageGateAcceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdIpHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    chatParticipations?: Prisma.ChatParticipantUpdateManyWithoutSessionNestedInput;
    reportsSubmitted?: Prisma.AbuseReportUpdateManyWithoutReporterSessionNestedInput;
    moderationActions?: Prisma.ModerationActionUpdateManyWithoutTargetSessionNestedInput;
    interests?: Prisma.SessionInterestUpdateManyWithoutSessionNestedInput;
};
export type GuestSessionUncheckedUpdateWithoutReportsReceivedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumGuestSessionStatusFieldUpdateOperationsInput | $Enums.GuestSessionStatus;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    countryCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLanguage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ageGateAcceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdIpHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    chatParticipations?: Prisma.ChatParticipantUncheckedUpdateManyWithoutSessionNestedInput;
    reportsSubmitted?: Prisma.AbuseReportUncheckedUpdateManyWithoutReporterSessionNestedInput;
    moderationActions?: Prisma.ModerationActionUncheckedUpdateManyWithoutTargetSessionNestedInput;
    interests?: Prisma.SessionInterestUncheckedUpdateManyWithoutSessionNestedInput;
};
export type GuestSessionCreateWithoutModerationActionsInput = {
    id?: string;
    tokenHash: string;
    status?: $Enums.GuestSessionStatus;
    displayName: string;
    countryCode?: string | null;
    preferredLanguage?: string | null;
    ageGateAcceptedAt?: Date | string | null;
    createdIpHash?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Date | string;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    chatParticipations?: Prisma.ChatParticipantCreateNestedManyWithoutSessionInput;
    reportsSubmitted?: Prisma.AbuseReportCreateNestedManyWithoutReporterSessionInput;
    reportsReceived?: Prisma.AbuseReportCreateNestedManyWithoutReportedSessionInput;
    interests?: Prisma.SessionInterestCreateNestedManyWithoutSessionInput;
};
export type GuestSessionUncheckedCreateWithoutModerationActionsInput = {
    id?: string;
    tokenHash: string;
    status?: $Enums.GuestSessionStatus;
    displayName: string;
    countryCode?: string | null;
    preferredLanguage?: string | null;
    ageGateAcceptedAt?: Date | string | null;
    createdIpHash?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Date | string;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    chatParticipations?: Prisma.ChatParticipantUncheckedCreateNestedManyWithoutSessionInput;
    reportsSubmitted?: Prisma.AbuseReportUncheckedCreateNestedManyWithoutReporterSessionInput;
    reportsReceived?: Prisma.AbuseReportUncheckedCreateNestedManyWithoutReportedSessionInput;
    interests?: Prisma.SessionInterestUncheckedCreateNestedManyWithoutSessionInput;
};
export type GuestSessionCreateOrConnectWithoutModerationActionsInput = {
    where: Prisma.GuestSessionWhereUniqueInput;
    create: Prisma.XOR<Prisma.GuestSessionCreateWithoutModerationActionsInput, Prisma.GuestSessionUncheckedCreateWithoutModerationActionsInput>;
};
export type GuestSessionUpsertWithoutModerationActionsInput = {
    update: Prisma.XOR<Prisma.GuestSessionUpdateWithoutModerationActionsInput, Prisma.GuestSessionUncheckedUpdateWithoutModerationActionsInput>;
    create: Prisma.XOR<Prisma.GuestSessionCreateWithoutModerationActionsInput, Prisma.GuestSessionUncheckedCreateWithoutModerationActionsInput>;
    where?: Prisma.GuestSessionWhereInput;
};
export type GuestSessionUpdateToOneWithWhereWithoutModerationActionsInput = {
    where?: Prisma.GuestSessionWhereInput;
    data: Prisma.XOR<Prisma.GuestSessionUpdateWithoutModerationActionsInput, Prisma.GuestSessionUncheckedUpdateWithoutModerationActionsInput>;
};
export type GuestSessionUpdateWithoutModerationActionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumGuestSessionStatusFieldUpdateOperationsInput | $Enums.GuestSessionStatus;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    countryCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLanguage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ageGateAcceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdIpHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    chatParticipations?: Prisma.ChatParticipantUpdateManyWithoutSessionNestedInput;
    reportsSubmitted?: Prisma.AbuseReportUpdateManyWithoutReporterSessionNestedInput;
    reportsReceived?: Prisma.AbuseReportUpdateManyWithoutReportedSessionNestedInput;
    interests?: Prisma.SessionInterestUpdateManyWithoutSessionNestedInput;
};
export type GuestSessionUncheckedUpdateWithoutModerationActionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumGuestSessionStatusFieldUpdateOperationsInput | $Enums.GuestSessionStatus;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    countryCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLanguage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ageGateAcceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdIpHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    chatParticipations?: Prisma.ChatParticipantUncheckedUpdateManyWithoutSessionNestedInput;
    reportsSubmitted?: Prisma.AbuseReportUncheckedUpdateManyWithoutReporterSessionNestedInput;
    reportsReceived?: Prisma.AbuseReportUncheckedUpdateManyWithoutReportedSessionNestedInput;
    interests?: Prisma.SessionInterestUncheckedUpdateManyWithoutSessionNestedInput;
};
export type GuestSessionCreateWithoutInterestsInput = {
    id?: string;
    tokenHash: string;
    status?: $Enums.GuestSessionStatus;
    displayName: string;
    countryCode?: string | null;
    preferredLanguage?: string | null;
    ageGateAcceptedAt?: Date | string | null;
    createdIpHash?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Date | string;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    chatParticipations?: Prisma.ChatParticipantCreateNestedManyWithoutSessionInput;
    reportsSubmitted?: Prisma.AbuseReportCreateNestedManyWithoutReporterSessionInput;
    reportsReceived?: Prisma.AbuseReportCreateNestedManyWithoutReportedSessionInput;
    moderationActions?: Prisma.ModerationActionCreateNestedManyWithoutTargetSessionInput;
};
export type GuestSessionUncheckedCreateWithoutInterestsInput = {
    id?: string;
    tokenHash: string;
    status?: $Enums.GuestSessionStatus;
    displayName: string;
    countryCode?: string | null;
    preferredLanguage?: string | null;
    ageGateAcceptedAt?: Date | string | null;
    createdIpHash?: string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Date | string;
    expiresAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    chatParticipations?: Prisma.ChatParticipantUncheckedCreateNestedManyWithoutSessionInput;
    reportsSubmitted?: Prisma.AbuseReportUncheckedCreateNestedManyWithoutReporterSessionInput;
    reportsReceived?: Prisma.AbuseReportUncheckedCreateNestedManyWithoutReportedSessionInput;
    moderationActions?: Prisma.ModerationActionUncheckedCreateNestedManyWithoutTargetSessionInput;
};
export type GuestSessionCreateOrConnectWithoutInterestsInput = {
    where: Prisma.GuestSessionWhereUniqueInput;
    create: Prisma.XOR<Prisma.GuestSessionCreateWithoutInterestsInput, Prisma.GuestSessionUncheckedCreateWithoutInterestsInput>;
};
export type GuestSessionUpsertWithoutInterestsInput = {
    update: Prisma.XOR<Prisma.GuestSessionUpdateWithoutInterestsInput, Prisma.GuestSessionUncheckedUpdateWithoutInterestsInput>;
    create: Prisma.XOR<Prisma.GuestSessionCreateWithoutInterestsInput, Prisma.GuestSessionUncheckedCreateWithoutInterestsInput>;
    where?: Prisma.GuestSessionWhereInput;
};
export type GuestSessionUpdateToOneWithWhereWithoutInterestsInput = {
    where?: Prisma.GuestSessionWhereInput;
    data: Prisma.XOR<Prisma.GuestSessionUpdateWithoutInterestsInput, Prisma.GuestSessionUncheckedUpdateWithoutInterestsInput>;
};
export type GuestSessionUpdateWithoutInterestsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumGuestSessionStatusFieldUpdateOperationsInput | $Enums.GuestSessionStatus;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    countryCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLanguage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ageGateAcceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdIpHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    chatParticipations?: Prisma.ChatParticipantUpdateManyWithoutSessionNestedInput;
    reportsSubmitted?: Prisma.AbuseReportUpdateManyWithoutReporterSessionNestedInput;
    reportsReceived?: Prisma.AbuseReportUpdateManyWithoutReportedSessionNestedInput;
    moderationActions?: Prisma.ModerationActionUpdateManyWithoutTargetSessionNestedInput;
};
export type GuestSessionUncheckedUpdateWithoutInterestsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumGuestSessionStatusFieldUpdateOperationsInput | $Enums.GuestSessionStatus;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    countryCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredLanguage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ageGateAcceptedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdIpHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metadata?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    lastSeenAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    chatParticipations?: Prisma.ChatParticipantUncheckedUpdateManyWithoutSessionNestedInput;
    reportsSubmitted?: Prisma.AbuseReportUncheckedUpdateManyWithoutReporterSessionNestedInput;
    reportsReceived?: Prisma.AbuseReportUncheckedUpdateManyWithoutReportedSessionNestedInput;
    moderationActions?: Prisma.ModerationActionUncheckedUpdateManyWithoutTargetSessionNestedInput;
};
export type GuestSessionCountOutputType = {
    chatParticipations: number;
    reportsSubmitted: number;
    reportsReceived: number;
    moderationActions: number;
    interests: number;
};
export type GuestSessionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    chatParticipations?: boolean | GuestSessionCountOutputTypeCountChatParticipationsArgs;
    reportsSubmitted?: boolean | GuestSessionCountOutputTypeCountReportsSubmittedArgs;
    reportsReceived?: boolean | GuestSessionCountOutputTypeCountReportsReceivedArgs;
    moderationActions?: boolean | GuestSessionCountOutputTypeCountModerationActionsArgs;
    interests?: boolean | GuestSessionCountOutputTypeCountInterestsArgs;
};
export type GuestSessionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GuestSessionCountOutputTypeSelect<ExtArgs> | null;
};
export type GuestSessionCountOutputTypeCountChatParticipationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChatParticipantWhereInput;
};
export type GuestSessionCountOutputTypeCountReportsSubmittedArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AbuseReportWhereInput;
};
export type GuestSessionCountOutputTypeCountReportsReceivedArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AbuseReportWhereInput;
};
export type GuestSessionCountOutputTypeCountModerationActionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ModerationActionWhereInput;
};
export type GuestSessionCountOutputTypeCountInterestsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SessionInterestWhereInput;
};
export type GuestSessionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tokenHash?: boolean;
    status?: boolean;
    displayName?: boolean;
    countryCode?: boolean;
    preferredLanguage?: boolean;
    ageGateAcceptedAt?: boolean;
    createdIpHash?: boolean;
    metadata?: boolean;
    lastSeenAt?: boolean;
    expiresAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    chatParticipations?: boolean | Prisma.GuestSession$chatParticipationsArgs<ExtArgs>;
    reportsSubmitted?: boolean | Prisma.GuestSession$reportsSubmittedArgs<ExtArgs>;
    reportsReceived?: boolean | Prisma.GuestSession$reportsReceivedArgs<ExtArgs>;
    moderationActions?: boolean | Prisma.GuestSession$moderationActionsArgs<ExtArgs>;
    interests?: boolean | Prisma.GuestSession$interestsArgs<ExtArgs>;
    _count?: boolean | Prisma.GuestSessionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["guestSession"]>;
export type GuestSessionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tokenHash?: boolean;
    status?: boolean;
    displayName?: boolean;
    countryCode?: boolean;
    preferredLanguage?: boolean;
    ageGateAcceptedAt?: boolean;
    createdIpHash?: boolean;
    metadata?: boolean;
    lastSeenAt?: boolean;
    expiresAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["guestSession"]>;
export type GuestSessionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    tokenHash?: boolean;
    status?: boolean;
    displayName?: boolean;
    countryCode?: boolean;
    preferredLanguage?: boolean;
    ageGateAcceptedAt?: boolean;
    createdIpHash?: boolean;
    metadata?: boolean;
    lastSeenAt?: boolean;
    expiresAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["guestSession"]>;
export type GuestSessionSelectScalar = {
    id?: boolean;
    tokenHash?: boolean;
    status?: boolean;
    displayName?: boolean;
    countryCode?: boolean;
    preferredLanguage?: boolean;
    ageGateAcceptedAt?: boolean;
    createdIpHash?: boolean;
    metadata?: boolean;
    lastSeenAt?: boolean;
    expiresAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type GuestSessionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "tokenHash" | "status" | "displayName" | "countryCode" | "preferredLanguage" | "ageGateAcceptedAt" | "createdIpHash" | "metadata" | "lastSeenAt" | "expiresAt" | "createdAt" | "updatedAt", ExtArgs["result"]["guestSession"]>;
export type GuestSessionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    chatParticipations?: boolean | Prisma.GuestSession$chatParticipationsArgs<ExtArgs>;
    reportsSubmitted?: boolean | Prisma.GuestSession$reportsSubmittedArgs<ExtArgs>;
    reportsReceived?: boolean | Prisma.GuestSession$reportsReceivedArgs<ExtArgs>;
    moderationActions?: boolean | Prisma.GuestSession$moderationActionsArgs<ExtArgs>;
    interests?: boolean | Prisma.GuestSession$interestsArgs<ExtArgs>;
    _count?: boolean | Prisma.GuestSessionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type GuestSessionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type GuestSessionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $GuestSessionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "GuestSession";
    objects: {
        chatParticipations: Prisma.$ChatParticipantPayload<ExtArgs>[];
        reportsSubmitted: Prisma.$AbuseReportPayload<ExtArgs>[];
        reportsReceived: Prisma.$AbuseReportPayload<ExtArgs>[];
        moderationActions: Prisma.$ModerationActionPayload<ExtArgs>[];
        interests: Prisma.$SessionInterestPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        tokenHash: string;
        status: $Enums.GuestSessionStatus;
        displayName: string;
        countryCode: string | null;
        preferredLanguage: string | null;
        ageGateAcceptedAt: Date | null;
        createdIpHash: string | null;
        metadata: runtime.JsonValue | null;
        lastSeenAt: Date;
        expiresAt: Date;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["guestSession"]>;
    composites: {};
};
export type GuestSessionGetPayload<S extends boolean | null | undefined | GuestSessionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$GuestSessionPayload, S>;
export type GuestSessionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<GuestSessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: GuestSessionCountAggregateInputType | true;
};
export interface GuestSessionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['GuestSession'];
        meta: {
            name: 'GuestSession';
        };
    };
    findUnique<T extends GuestSessionFindUniqueArgs>(args: Prisma.SelectSubset<T, GuestSessionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__GuestSessionClient<runtime.Types.Result.GetResult<Prisma.$GuestSessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends GuestSessionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, GuestSessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__GuestSessionClient<runtime.Types.Result.GetResult<Prisma.$GuestSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends GuestSessionFindFirstArgs>(args?: Prisma.SelectSubset<T, GuestSessionFindFirstArgs<ExtArgs>>): Prisma.Prisma__GuestSessionClient<runtime.Types.Result.GetResult<Prisma.$GuestSessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends GuestSessionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, GuestSessionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__GuestSessionClient<runtime.Types.Result.GetResult<Prisma.$GuestSessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends GuestSessionFindManyArgs>(args?: Prisma.SelectSubset<T, GuestSessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GuestSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends GuestSessionCreateArgs>(args: Prisma.SelectSubset<T, GuestSessionCreateArgs<ExtArgs>>): Prisma.Prisma__GuestSessionClient<runtime.Types.Result.GetResult<Prisma.$GuestSessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends GuestSessionCreateManyArgs>(args?: Prisma.SelectSubset<T, GuestSessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends GuestSessionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, GuestSessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GuestSessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends GuestSessionDeleteArgs>(args: Prisma.SelectSubset<T, GuestSessionDeleteArgs<ExtArgs>>): Prisma.Prisma__GuestSessionClient<runtime.Types.Result.GetResult<Prisma.$GuestSessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends GuestSessionUpdateArgs>(args: Prisma.SelectSubset<T, GuestSessionUpdateArgs<ExtArgs>>): Prisma.Prisma__GuestSessionClient<runtime.Types.Result.GetResult<Prisma.$GuestSessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends GuestSessionDeleteManyArgs>(args?: Prisma.SelectSubset<T, GuestSessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends GuestSessionUpdateManyArgs>(args: Prisma.SelectSubset<T, GuestSessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends GuestSessionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, GuestSessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GuestSessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends GuestSessionUpsertArgs>(args: Prisma.SelectSubset<T, GuestSessionUpsertArgs<ExtArgs>>): Prisma.Prisma__GuestSessionClient<runtime.Types.Result.GetResult<Prisma.$GuestSessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends GuestSessionCountArgs>(args?: Prisma.Subset<T, GuestSessionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], GuestSessionCountAggregateOutputType> : number>;
    aggregate<T extends GuestSessionAggregateArgs>(args: Prisma.Subset<T, GuestSessionAggregateArgs>): Prisma.PrismaPromise<GetGuestSessionAggregateType<T>>;
    groupBy<T extends GuestSessionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: GuestSessionGroupByArgs['orderBy'];
    } : {
        orderBy?: GuestSessionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, GuestSessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGuestSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: GuestSessionFieldRefs;
}
export interface Prisma__GuestSessionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    chatParticipations<T extends Prisma.GuestSession$chatParticipationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.GuestSession$chatParticipationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChatParticipantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    reportsSubmitted<T extends Prisma.GuestSession$reportsSubmittedArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.GuestSession$reportsSubmittedArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AbuseReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    reportsReceived<T extends Prisma.GuestSession$reportsReceivedArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.GuestSession$reportsReceivedArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AbuseReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    moderationActions<T extends Prisma.GuestSession$moderationActionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.GuestSession$moderationActionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ModerationActionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    interests<T extends Prisma.GuestSession$interestsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.GuestSession$interestsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionInterestPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface GuestSessionFieldRefs {
    readonly id: Prisma.FieldRef<"GuestSession", 'String'>;
    readonly tokenHash: Prisma.FieldRef<"GuestSession", 'String'>;
    readonly status: Prisma.FieldRef<"GuestSession", 'GuestSessionStatus'>;
    readonly displayName: Prisma.FieldRef<"GuestSession", 'String'>;
    readonly countryCode: Prisma.FieldRef<"GuestSession", 'String'>;
    readonly preferredLanguage: Prisma.FieldRef<"GuestSession", 'String'>;
    readonly ageGateAcceptedAt: Prisma.FieldRef<"GuestSession", 'DateTime'>;
    readonly createdIpHash: Prisma.FieldRef<"GuestSession", 'String'>;
    readonly metadata: Prisma.FieldRef<"GuestSession", 'Json'>;
    readonly lastSeenAt: Prisma.FieldRef<"GuestSession", 'DateTime'>;
    readonly expiresAt: Prisma.FieldRef<"GuestSession", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"GuestSession", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"GuestSession", 'DateTime'>;
}
export type GuestSessionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GuestSessionSelect<ExtArgs> | null;
    omit?: Prisma.GuestSessionOmit<ExtArgs> | null;
    include?: Prisma.GuestSessionInclude<ExtArgs> | null;
    where: Prisma.GuestSessionWhereUniqueInput;
};
export type GuestSessionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GuestSessionSelect<ExtArgs> | null;
    omit?: Prisma.GuestSessionOmit<ExtArgs> | null;
    include?: Prisma.GuestSessionInclude<ExtArgs> | null;
    where: Prisma.GuestSessionWhereUniqueInput;
};
export type GuestSessionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GuestSessionSelect<ExtArgs> | null;
    omit?: Prisma.GuestSessionOmit<ExtArgs> | null;
    include?: Prisma.GuestSessionInclude<ExtArgs> | null;
    where?: Prisma.GuestSessionWhereInput;
    orderBy?: Prisma.GuestSessionOrderByWithRelationInput | Prisma.GuestSessionOrderByWithRelationInput[];
    cursor?: Prisma.GuestSessionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GuestSessionScalarFieldEnum | Prisma.GuestSessionScalarFieldEnum[];
};
export type GuestSessionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GuestSessionSelect<ExtArgs> | null;
    omit?: Prisma.GuestSessionOmit<ExtArgs> | null;
    include?: Prisma.GuestSessionInclude<ExtArgs> | null;
    where?: Prisma.GuestSessionWhereInput;
    orderBy?: Prisma.GuestSessionOrderByWithRelationInput | Prisma.GuestSessionOrderByWithRelationInput[];
    cursor?: Prisma.GuestSessionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GuestSessionScalarFieldEnum | Prisma.GuestSessionScalarFieldEnum[];
};
export type GuestSessionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GuestSessionSelect<ExtArgs> | null;
    omit?: Prisma.GuestSessionOmit<ExtArgs> | null;
    include?: Prisma.GuestSessionInclude<ExtArgs> | null;
    where?: Prisma.GuestSessionWhereInput;
    orderBy?: Prisma.GuestSessionOrderByWithRelationInput | Prisma.GuestSessionOrderByWithRelationInput[];
    cursor?: Prisma.GuestSessionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GuestSessionScalarFieldEnum | Prisma.GuestSessionScalarFieldEnum[];
};
export type GuestSessionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GuestSessionSelect<ExtArgs> | null;
    omit?: Prisma.GuestSessionOmit<ExtArgs> | null;
    include?: Prisma.GuestSessionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GuestSessionCreateInput, Prisma.GuestSessionUncheckedCreateInput>;
};
export type GuestSessionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.GuestSessionCreateManyInput | Prisma.GuestSessionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type GuestSessionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GuestSessionSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.GuestSessionOmit<ExtArgs> | null;
    data: Prisma.GuestSessionCreateManyInput | Prisma.GuestSessionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type GuestSessionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GuestSessionSelect<ExtArgs> | null;
    omit?: Prisma.GuestSessionOmit<ExtArgs> | null;
    include?: Prisma.GuestSessionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GuestSessionUpdateInput, Prisma.GuestSessionUncheckedUpdateInput>;
    where: Prisma.GuestSessionWhereUniqueInput;
};
export type GuestSessionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.GuestSessionUpdateManyMutationInput, Prisma.GuestSessionUncheckedUpdateManyInput>;
    where?: Prisma.GuestSessionWhereInput;
    limit?: number;
};
export type GuestSessionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GuestSessionSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.GuestSessionOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GuestSessionUpdateManyMutationInput, Prisma.GuestSessionUncheckedUpdateManyInput>;
    where?: Prisma.GuestSessionWhereInput;
    limit?: number;
};
export type GuestSessionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GuestSessionSelect<ExtArgs> | null;
    omit?: Prisma.GuestSessionOmit<ExtArgs> | null;
    include?: Prisma.GuestSessionInclude<ExtArgs> | null;
    where: Prisma.GuestSessionWhereUniqueInput;
    create: Prisma.XOR<Prisma.GuestSessionCreateInput, Prisma.GuestSessionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.GuestSessionUpdateInput, Prisma.GuestSessionUncheckedUpdateInput>;
};
export type GuestSessionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GuestSessionSelect<ExtArgs> | null;
    omit?: Prisma.GuestSessionOmit<ExtArgs> | null;
    include?: Prisma.GuestSessionInclude<ExtArgs> | null;
    where: Prisma.GuestSessionWhereUniqueInput;
};
export type GuestSessionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GuestSessionWhereInput;
    limit?: number;
};
export type GuestSession$chatParticipationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatParticipantSelect<ExtArgs> | null;
    omit?: Prisma.ChatParticipantOmit<ExtArgs> | null;
    include?: Prisma.ChatParticipantInclude<ExtArgs> | null;
    where?: Prisma.ChatParticipantWhereInput;
    orderBy?: Prisma.ChatParticipantOrderByWithRelationInput | Prisma.ChatParticipantOrderByWithRelationInput[];
    cursor?: Prisma.ChatParticipantWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ChatParticipantScalarFieldEnum | Prisma.ChatParticipantScalarFieldEnum[];
};
export type GuestSession$reportsSubmittedArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type GuestSession$reportsReceivedArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type GuestSession$moderationActionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type GuestSession$interestsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionInterestSelect<ExtArgs> | null;
    omit?: Prisma.SessionInterestOmit<ExtArgs> | null;
    include?: Prisma.SessionInterestInclude<ExtArgs> | null;
    where?: Prisma.SessionInterestWhereInput;
    orderBy?: Prisma.SessionInterestOrderByWithRelationInput | Prisma.SessionInterestOrderByWithRelationInput[];
    cursor?: Prisma.SessionInterestWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SessionInterestScalarFieldEnum | Prisma.SessionInterestScalarFieldEnum[];
};
export type GuestSessionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GuestSessionSelect<ExtArgs> | null;
    omit?: Prisma.GuestSessionOmit<ExtArgs> | null;
    include?: Prisma.GuestSessionInclude<ExtArgs> | null;
};
