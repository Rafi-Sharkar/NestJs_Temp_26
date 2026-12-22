import type * as runtime from "@prisma/client/runtime/client";
import * as $Enums from "./enums";
import type * as Prisma from "./internal/prismaNamespace";
export type StringFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedStringFilter<$PrismaModel> | string;
};
export type EnumChatRoomStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ChatRoomStatus | Prisma.EnumChatRoomStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ChatRoomStatus[] | Prisma.ListEnumChatRoomStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ChatRoomStatus[] | Prisma.ListEnumChatRoomStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumChatRoomStatusFilter<$PrismaModel> | $Enums.ChatRoomStatus;
};
export type EnumChatRoomEndReasonNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.ChatRoomEndReason | Prisma.EnumChatRoomEndReasonFieldRefInput<$PrismaModel> | null;
    in?: $Enums.ChatRoomEndReason[] | Prisma.ListEnumChatRoomEndReasonFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.ChatRoomEndReason[] | Prisma.ListEnumChatRoomEndReasonFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumChatRoomEndReasonNullableFilter<$PrismaModel> | $Enums.ChatRoomEndReason | null;
};
export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedStringNullableFilter<$PrismaModel> | string | null;
};
export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeFilter<$PrismaModel> | Date | string;
};
export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null;
};
export type SortOrderInput = {
    sort: Prisma.SortOrder;
    nulls?: Prisma.NullsOrder;
};
export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedStringWithAggregatesFilter<$PrismaModel> | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedStringFilter<$PrismaModel>;
    _max?: Prisma.NestedStringFilter<$PrismaModel>;
};
export type EnumChatRoomStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ChatRoomStatus | Prisma.EnumChatRoomStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ChatRoomStatus[] | Prisma.ListEnumChatRoomStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ChatRoomStatus[] | Prisma.ListEnumChatRoomStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumChatRoomStatusWithAggregatesFilter<$PrismaModel> | $Enums.ChatRoomStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumChatRoomStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumChatRoomStatusFilter<$PrismaModel>;
};
export type EnumChatRoomEndReasonNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ChatRoomEndReason | Prisma.EnumChatRoomEndReasonFieldRefInput<$PrismaModel> | null;
    in?: $Enums.ChatRoomEndReason[] | Prisma.ListEnumChatRoomEndReasonFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.ChatRoomEndReason[] | Prisma.ListEnumChatRoomEndReasonFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumChatRoomEndReasonNullableWithAggregatesFilter<$PrismaModel> | $Enums.ChatRoomEndReason | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumChatRoomEndReasonNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumChatRoomEndReasonNullableFilter<$PrismaModel>;
};
export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedStringNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedStringNullableFilter<$PrismaModel>;
};
export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeFilter<$PrismaModel>;
};
export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
};
export type EnumChatParticipantRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.ChatParticipantRole | Prisma.EnumChatParticipantRoleFieldRefInput<$PrismaModel>;
    in?: $Enums.ChatParticipantRole[] | Prisma.ListEnumChatParticipantRoleFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ChatParticipantRole[] | Prisma.ListEnumChatParticipantRoleFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumChatParticipantRoleFilter<$PrismaModel> | $Enums.ChatParticipantRole;
};
export type EnumChatParticipantRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ChatParticipantRole | Prisma.EnumChatParticipantRoleFieldRefInput<$PrismaModel>;
    in?: $Enums.ChatParticipantRole[] | Prisma.ListEnumChatParticipantRoleFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ChatParticipantRole[] | Prisma.ListEnumChatParticipantRoleFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumChatParticipantRoleWithAggregatesFilter<$PrismaModel> | $Enums.ChatParticipantRole;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumChatParticipantRoleFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumChatParticipantRoleFilter<$PrismaModel>;
};
export type EnumAdminRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.AdminRole | Prisma.EnumAdminRoleFieldRefInput<$PrismaModel>;
    in?: $Enums.AdminRole[] | Prisma.ListEnumAdminRoleFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AdminRole[] | Prisma.ListEnumAdminRoleFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAdminRoleFilter<$PrismaModel> | $Enums.AdminRole;
};
export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBoolFilter<$PrismaModel> | boolean;
};
export type EnumAdminRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AdminRole | Prisma.EnumAdminRoleFieldRefInput<$PrismaModel>;
    in?: $Enums.AdminRole[] | Prisma.ListEnumAdminRoleFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AdminRole[] | Prisma.ListEnumAdminRoleFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAdminRoleWithAggregatesFilter<$PrismaModel> | $Enums.AdminRole;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAdminRoleFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAdminRoleFilter<$PrismaModel>;
};
export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBoolWithAggregatesFilter<$PrismaModel> | boolean;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedBoolFilter<$PrismaModel>;
    _max?: Prisma.NestedBoolFilter<$PrismaModel>;
};
export type EnumAbuseReportReasonFilter<$PrismaModel = never> = {
    equals?: $Enums.AbuseReportReason | Prisma.EnumAbuseReportReasonFieldRefInput<$PrismaModel>;
    in?: $Enums.AbuseReportReason[] | Prisma.ListEnumAbuseReportReasonFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AbuseReportReason[] | Prisma.ListEnumAbuseReportReasonFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAbuseReportReasonFilter<$PrismaModel> | $Enums.AbuseReportReason;
};
export type EnumAbuseReportStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AbuseReportStatus | Prisma.EnumAbuseReportStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AbuseReportStatus[] | Prisma.ListEnumAbuseReportStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AbuseReportStatus[] | Prisma.ListEnumAbuseReportStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAbuseReportStatusFilter<$PrismaModel> | $Enums.AbuseReportStatus;
};
export type EnumAbuseReportReasonWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AbuseReportReason | Prisma.EnumAbuseReportReasonFieldRefInput<$PrismaModel>;
    in?: $Enums.AbuseReportReason[] | Prisma.ListEnumAbuseReportReasonFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AbuseReportReason[] | Prisma.ListEnumAbuseReportReasonFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAbuseReportReasonWithAggregatesFilter<$PrismaModel> | $Enums.AbuseReportReason;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAbuseReportReasonFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAbuseReportReasonFilter<$PrismaModel>;
};
export type EnumAbuseReportStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AbuseReportStatus | Prisma.EnumAbuseReportStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AbuseReportStatus[] | Prisma.ListEnumAbuseReportStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AbuseReportStatus[] | Prisma.ListEnumAbuseReportStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAbuseReportStatusWithAggregatesFilter<$PrismaModel> | $Enums.AbuseReportStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAbuseReportStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAbuseReportStatusFilter<$PrismaModel>;
};
export type EnumModerationActionTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ModerationActionType | Prisma.EnumModerationActionTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.ModerationActionType[] | Prisma.ListEnumModerationActionTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ModerationActionType[] | Prisma.ListEnumModerationActionTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumModerationActionTypeFilter<$PrismaModel> | $Enums.ModerationActionType;
};
export type EnumModerationActionTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ModerationActionType | Prisma.EnumModerationActionTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.ModerationActionType[] | Prisma.ListEnumModerationActionTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ModerationActionType[] | Prisma.ListEnumModerationActionTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumModerationActionTypeWithAggregatesFilter<$PrismaModel> | $Enums.ModerationActionType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumModerationActionTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumModerationActionTypeFilter<$PrismaModel>;
};
export type JsonNullableFilter<$PrismaModel = never> = Prisma.PatchUndefined<Prisma.Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>, Required<JsonNullableFilterBase<$PrismaModel>>> | Prisma.OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>;
export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    path?: string[];
    mode?: Prisma.QueryMode | Prisma.EnumQueryModeFieldRefInput<$PrismaModel>;
    string_contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_starts_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_ends_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    array_starts_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_ends_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_contains?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    lt?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    lte?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    gt?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    gte?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    not?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
};
export type JsonNullableWithAggregatesFilter<$PrismaModel = never> = Prisma.PatchUndefined<Prisma.Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>, Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>> | Prisma.OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>;
export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    path?: string[];
    mode?: Prisma.QueryMode | Prisma.EnumQueryModeFieldRefInput<$PrismaModel>;
    string_contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_starts_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_ends_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    array_starts_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_ends_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_contains?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    lt?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    lte?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    gt?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    gte?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    not?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedJsonNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedJsonNullableFilter<$PrismaModel>;
};
export type EnumGuestSessionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.GuestSessionStatus | Prisma.EnumGuestSessionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.GuestSessionStatus[] | Prisma.ListEnumGuestSessionStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.GuestSessionStatus[] | Prisma.ListEnumGuestSessionStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumGuestSessionStatusFilter<$PrismaModel> | $Enums.GuestSessionStatus;
};
export type EnumGuestSessionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.GuestSessionStatus | Prisma.EnumGuestSessionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.GuestSessionStatus[] | Prisma.ListEnumGuestSessionStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.GuestSessionStatus[] | Prisma.ListEnumGuestSessionStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumGuestSessionStatusWithAggregatesFilter<$PrismaModel> | $Enums.GuestSessionStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumGuestSessionStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumGuestSessionStatusFilter<$PrismaModel>;
};
export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedStringFilter<$PrismaModel> | string;
};
export type NestedEnumChatRoomStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ChatRoomStatus | Prisma.EnumChatRoomStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ChatRoomStatus[] | Prisma.ListEnumChatRoomStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ChatRoomStatus[] | Prisma.ListEnumChatRoomStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumChatRoomStatusFilter<$PrismaModel> | $Enums.ChatRoomStatus;
};
export type NestedEnumChatRoomEndReasonNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.ChatRoomEndReason | Prisma.EnumChatRoomEndReasonFieldRefInput<$PrismaModel> | null;
    in?: $Enums.ChatRoomEndReason[] | Prisma.ListEnumChatRoomEndReasonFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.ChatRoomEndReason[] | Prisma.ListEnumChatRoomEndReasonFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumChatRoomEndReasonNullableFilter<$PrismaModel> | $Enums.ChatRoomEndReason | null;
};
export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedStringNullableFilter<$PrismaModel> | string | null;
};
export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeFilter<$PrismaModel> | Date | string;
};
export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null;
};
export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedStringWithAggregatesFilter<$PrismaModel> | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedStringFilter<$PrismaModel>;
    _max?: Prisma.NestedStringFilter<$PrismaModel>;
};
export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntFilter<$PrismaModel> | number;
};
export type NestedEnumChatRoomStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ChatRoomStatus | Prisma.EnumChatRoomStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ChatRoomStatus[] | Prisma.ListEnumChatRoomStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ChatRoomStatus[] | Prisma.ListEnumChatRoomStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumChatRoomStatusWithAggregatesFilter<$PrismaModel> | $Enums.ChatRoomStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumChatRoomStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumChatRoomStatusFilter<$PrismaModel>;
};
export type NestedEnumChatRoomEndReasonNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ChatRoomEndReason | Prisma.EnumChatRoomEndReasonFieldRefInput<$PrismaModel> | null;
    in?: $Enums.ChatRoomEndReason[] | Prisma.ListEnumChatRoomEndReasonFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.ChatRoomEndReason[] | Prisma.ListEnumChatRoomEndReasonFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumChatRoomEndReasonNullableWithAggregatesFilter<$PrismaModel> | $Enums.ChatRoomEndReason | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumChatRoomEndReasonNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumChatRoomEndReasonNullableFilter<$PrismaModel>;
};
export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableFilter<$PrismaModel> | number | null;
};
export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedStringNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedStringNullableFilter<$PrismaModel>;
};
export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeFilter<$PrismaModel>;
};
export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
};
export type NestedEnumChatParticipantRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.ChatParticipantRole | Prisma.EnumChatParticipantRoleFieldRefInput<$PrismaModel>;
    in?: $Enums.ChatParticipantRole[] | Prisma.ListEnumChatParticipantRoleFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ChatParticipantRole[] | Prisma.ListEnumChatParticipantRoleFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumChatParticipantRoleFilter<$PrismaModel> | $Enums.ChatParticipantRole;
};
export type NestedEnumChatParticipantRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ChatParticipantRole | Prisma.EnumChatParticipantRoleFieldRefInput<$PrismaModel>;
    in?: $Enums.ChatParticipantRole[] | Prisma.ListEnumChatParticipantRoleFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ChatParticipantRole[] | Prisma.ListEnumChatParticipantRoleFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumChatParticipantRoleWithAggregatesFilter<$PrismaModel> | $Enums.ChatParticipantRole;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumChatParticipantRoleFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumChatParticipantRoleFilter<$PrismaModel>;
};
export type NestedEnumAdminRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.AdminRole | Prisma.EnumAdminRoleFieldRefInput<$PrismaModel>;
    in?: $Enums.AdminRole[] | Prisma.ListEnumAdminRoleFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AdminRole[] | Prisma.ListEnumAdminRoleFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAdminRoleFilter<$PrismaModel> | $Enums.AdminRole;
};
export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBoolFilter<$PrismaModel> | boolean;
};
export type NestedEnumAdminRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AdminRole | Prisma.EnumAdminRoleFieldRefInput<$PrismaModel>;
    in?: $Enums.AdminRole[] | Prisma.ListEnumAdminRoleFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AdminRole[] | Prisma.ListEnumAdminRoleFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAdminRoleWithAggregatesFilter<$PrismaModel> | $Enums.AdminRole;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAdminRoleFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAdminRoleFilter<$PrismaModel>;
};
export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBoolWithAggregatesFilter<$PrismaModel> | boolean;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedBoolFilter<$PrismaModel>;
    _max?: Prisma.NestedBoolFilter<$PrismaModel>;
};
export type NestedEnumAbuseReportReasonFilter<$PrismaModel = never> = {
    equals?: $Enums.AbuseReportReason | Prisma.EnumAbuseReportReasonFieldRefInput<$PrismaModel>;
    in?: $Enums.AbuseReportReason[] | Prisma.ListEnumAbuseReportReasonFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AbuseReportReason[] | Prisma.ListEnumAbuseReportReasonFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAbuseReportReasonFilter<$PrismaModel> | $Enums.AbuseReportReason;
};
export type NestedEnumAbuseReportStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AbuseReportStatus | Prisma.EnumAbuseReportStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AbuseReportStatus[] | Prisma.ListEnumAbuseReportStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AbuseReportStatus[] | Prisma.ListEnumAbuseReportStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAbuseReportStatusFilter<$PrismaModel> | $Enums.AbuseReportStatus;
};
export type NestedEnumAbuseReportReasonWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AbuseReportReason | Prisma.EnumAbuseReportReasonFieldRefInput<$PrismaModel>;
    in?: $Enums.AbuseReportReason[] | Prisma.ListEnumAbuseReportReasonFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AbuseReportReason[] | Prisma.ListEnumAbuseReportReasonFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAbuseReportReasonWithAggregatesFilter<$PrismaModel> | $Enums.AbuseReportReason;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAbuseReportReasonFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAbuseReportReasonFilter<$PrismaModel>;
};
export type NestedEnumAbuseReportStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AbuseReportStatus | Prisma.EnumAbuseReportStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AbuseReportStatus[] | Prisma.ListEnumAbuseReportStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AbuseReportStatus[] | Prisma.ListEnumAbuseReportStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAbuseReportStatusWithAggregatesFilter<$PrismaModel> | $Enums.AbuseReportStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAbuseReportStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAbuseReportStatusFilter<$PrismaModel>;
};
export type NestedEnumModerationActionTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ModerationActionType | Prisma.EnumModerationActionTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.ModerationActionType[] | Prisma.ListEnumModerationActionTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ModerationActionType[] | Prisma.ListEnumModerationActionTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumModerationActionTypeFilter<$PrismaModel> | $Enums.ModerationActionType;
};
export type NestedEnumModerationActionTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ModerationActionType | Prisma.EnumModerationActionTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.ModerationActionType[] | Prisma.ListEnumModerationActionTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ModerationActionType[] | Prisma.ListEnumModerationActionTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumModerationActionTypeWithAggregatesFilter<$PrismaModel> | $Enums.ModerationActionType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumModerationActionTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumModerationActionTypeFilter<$PrismaModel>;
};
export type NestedJsonNullableFilter<$PrismaModel = never> = Prisma.PatchUndefined<Prisma.Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>, Required<NestedJsonNullableFilterBase<$PrismaModel>>> | Prisma.OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>;
export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    path?: string[];
    mode?: Prisma.QueryMode | Prisma.EnumQueryModeFieldRefInput<$PrismaModel>;
    string_contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_starts_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_ends_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    array_starts_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_ends_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_contains?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    lt?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    lte?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    gt?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    gte?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    not?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
};
export type NestedEnumGuestSessionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.GuestSessionStatus | Prisma.EnumGuestSessionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.GuestSessionStatus[] | Prisma.ListEnumGuestSessionStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.GuestSessionStatus[] | Prisma.ListEnumGuestSessionStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumGuestSessionStatusFilter<$PrismaModel> | $Enums.GuestSessionStatus;
};
export type NestedEnumGuestSessionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.GuestSessionStatus | Prisma.EnumGuestSessionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.GuestSessionStatus[] | Prisma.ListEnumGuestSessionStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.GuestSessionStatus[] | Prisma.ListEnumGuestSessionStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumGuestSessionStatusWithAggregatesFilter<$PrismaModel> | $Enums.GuestSessionStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumGuestSessionStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumGuestSessionStatusFilter<$PrismaModel>;
};
