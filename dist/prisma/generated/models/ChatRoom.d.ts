import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
export type ChatRoomModel = runtime.Types.Result.DefaultSelection<Prisma.$ChatRoomPayload>;
export type AggregateChatRoom = {
    _count: ChatRoomCountAggregateOutputType | null;
    _min: ChatRoomMinAggregateOutputType | null;
    _max: ChatRoomMaxAggregateOutputType | null;
};
export type ChatRoomMinAggregateOutputType = {
    id: string | null;
    status: $Enums.ChatRoomStatus | null;
    endReason: $Enums.ChatRoomEndReason | null;
    language: string | null;
    createdAt: Date | null;
    endedAt: Date | null;
    expiresAt: Date | null;
};
export type ChatRoomMaxAggregateOutputType = {
    id: string | null;
    status: $Enums.ChatRoomStatus | null;
    endReason: $Enums.ChatRoomEndReason | null;
    language: string | null;
    createdAt: Date | null;
    endedAt: Date | null;
    expiresAt: Date | null;
};
export type ChatRoomCountAggregateOutputType = {
    id: number;
    status: number;
    endReason: number;
    language: number;
    createdAt: number;
    endedAt: number;
    expiresAt: number;
    _all: number;
};
export type ChatRoomMinAggregateInputType = {
    id?: true;
    status?: true;
    endReason?: true;
    language?: true;
    createdAt?: true;
    endedAt?: true;
    expiresAt?: true;
};
export type ChatRoomMaxAggregateInputType = {
    id?: true;
    status?: true;
    endReason?: true;
    language?: true;
    createdAt?: true;
    endedAt?: true;
    expiresAt?: true;
};
export type ChatRoomCountAggregateInputType = {
    id?: true;
    status?: true;
    endReason?: true;
    language?: true;
    createdAt?: true;
    endedAt?: true;
    expiresAt?: true;
    _all?: true;
};
export type ChatRoomAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChatRoomWhereInput;
    orderBy?: Prisma.ChatRoomOrderByWithRelationInput | Prisma.ChatRoomOrderByWithRelationInput[];
    cursor?: Prisma.ChatRoomWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ChatRoomCountAggregateInputType;
    _min?: ChatRoomMinAggregateInputType;
    _max?: ChatRoomMaxAggregateInputType;
};
export type GetChatRoomAggregateType<T extends ChatRoomAggregateArgs> = {
    [P in keyof T & keyof AggregateChatRoom]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateChatRoom[P]> : Prisma.GetScalarType<T[P], AggregateChatRoom[P]>;
};
export type ChatRoomGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChatRoomWhereInput;
    orderBy?: Prisma.ChatRoomOrderByWithAggregationInput | Prisma.ChatRoomOrderByWithAggregationInput[];
    by: Prisma.ChatRoomScalarFieldEnum[] | Prisma.ChatRoomScalarFieldEnum;
    having?: Prisma.ChatRoomScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ChatRoomCountAggregateInputType | true;
    _min?: ChatRoomMinAggregateInputType;
    _max?: ChatRoomMaxAggregateInputType;
};
export type ChatRoomGroupByOutputType = {
    id: string;
    status: $Enums.ChatRoomStatus;
    endReason: $Enums.ChatRoomEndReason | null;
    language: string | null;
    createdAt: Date;
    endedAt: Date | null;
    expiresAt: Date;
    _count: ChatRoomCountAggregateOutputType | null;
    _min: ChatRoomMinAggregateOutputType | null;
    _max: ChatRoomMaxAggregateOutputType | null;
};
export type GetChatRoomGroupByPayload<T extends ChatRoomGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ChatRoomGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ChatRoomGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ChatRoomGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ChatRoomGroupByOutputType[P]>;
}>>;
export type ChatRoomWhereInput = {
    AND?: Prisma.ChatRoomWhereInput | Prisma.ChatRoomWhereInput[];
    OR?: Prisma.ChatRoomWhereInput[];
    NOT?: Prisma.ChatRoomWhereInput | Prisma.ChatRoomWhereInput[];
    id?: Prisma.StringFilter<"ChatRoom"> | string;
    status?: Prisma.EnumChatRoomStatusFilter<"ChatRoom"> | $Enums.ChatRoomStatus;
    endReason?: Prisma.EnumChatRoomEndReasonNullableFilter<"ChatRoom"> | $Enums.ChatRoomEndReason | null;
    language?: Prisma.StringNullableFilter<"ChatRoom"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"ChatRoom"> | Date | string;
    endedAt?: Prisma.DateTimeNullableFilter<"ChatRoom"> | Date | string | null;
    expiresAt?: Prisma.DateTimeFilter<"ChatRoom"> | Date | string;
    participants?: Prisma.ChatParticipantListRelationFilter;
    reports?: Prisma.AbuseReportListRelationFilter;
};
export type ChatRoomOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    endReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    language?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    participants?: Prisma.ChatParticipantOrderByRelationAggregateInput;
    reports?: Prisma.AbuseReportOrderByRelationAggregateInput;
};
export type ChatRoomWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.ChatRoomWhereInput | Prisma.ChatRoomWhereInput[];
    OR?: Prisma.ChatRoomWhereInput[];
    NOT?: Prisma.ChatRoomWhereInput | Prisma.ChatRoomWhereInput[];
    status?: Prisma.EnumChatRoomStatusFilter<"ChatRoom"> | $Enums.ChatRoomStatus;
    endReason?: Prisma.EnumChatRoomEndReasonNullableFilter<"ChatRoom"> | $Enums.ChatRoomEndReason | null;
    language?: Prisma.StringNullableFilter<"ChatRoom"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"ChatRoom"> | Date | string;
    endedAt?: Prisma.DateTimeNullableFilter<"ChatRoom"> | Date | string | null;
    expiresAt?: Prisma.DateTimeFilter<"ChatRoom"> | Date | string;
    participants?: Prisma.ChatParticipantListRelationFilter;
    reports?: Prisma.AbuseReportListRelationFilter;
}, "id">;
export type ChatRoomOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    endReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    language?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    _count?: Prisma.ChatRoomCountOrderByAggregateInput;
    _max?: Prisma.ChatRoomMaxOrderByAggregateInput;
    _min?: Prisma.ChatRoomMinOrderByAggregateInput;
};
export type ChatRoomScalarWhereWithAggregatesInput = {
    AND?: Prisma.ChatRoomScalarWhereWithAggregatesInput | Prisma.ChatRoomScalarWhereWithAggregatesInput[];
    OR?: Prisma.ChatRoomScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ChatRoomScalarWhereWithAggregatesInput | Prisma.ChatRoomScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"ChatRoom"> | string;
    status?: Prisma.EnumChatRoomStatusWithAggregatesFilter<"ChatRoom"> | $Enums.ChatRoomStatus;
    endReason?: Prisma.EnumChatRoomEndReasonNullableWithAggregatesFilter<"ChatRoom"> | $Enums.ChatRoomEndReason | null;
    language?: Prisma.StringNullableWithAggregatesFilter<"ChatRoom"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"ChatRoom"> | Date | string;
    endedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"ChatRoom"> | Date | string | null;
    expiresAt?: Prisma.DateTimeWithAggregatesFilter<"ChatRoom"> | Date | string;
};
export type ChatRoomCreateInput = {
    id?: string;
    status?: $Enums.ChatRoomStatus;
    endReason?: $Enums.ChatRoomEndReason | null;
    language?: string | null;
    createdAt?: Date | string;
    endedAt?: Date | string | null;
    expiresAt: Date | string;
    participants?: Prisma.ChatParticipantCreateNestedManyWithoutRoomInput;
    reports?: Prisma.AbuseReportCreateNestedManyWithoutRoomInput;
};
export type ChatRoomUncheckedCreateInput = {
    id?: string;
    status?: $Enums.ChatRoomStatus;
    endReason?: $Enums.ChatRoomEndReason | null;
    language?: string | null;
    createdAt?: Date | string;
    endedAt?: Date | string | null;
    expiresAt: Date | string;
    participants?: Prisma.ChatParticipantUncheckedCreateNestedManyWithoutRoomInput;
    reports?: Prisma.AbuseReportUncheckedCreateNestedManyWithoutRoomInput;
};
export type ChatRoomUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumChatRoomStatusFieldUpdateOperationsInput | $Enums.ChatRoomStatus;
    endReason?: Prisma.NullableEnumChatRoomEndReasonFieldUpdateOperationsInput | $Enums.ChatRoomEndReason | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    participants?: Prisma.ChatParticipantUpdateManyWithoutRoomNestedInput;
    reports?: Prisma.AbuseReportUpdateManyWithoutRoomNestedInput;
};
export type ChatRoomUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumChatRoomStatusFieldUpdateOperationsInput | $Enums.ChatRoomStatus;
    endReason?: Prisma.NullableEnumChatRoomEndReasonFieldUpdateOperationsInput | $Enums.ChatRoomEndReason | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    participants?: Prisma.ChatParticipantUncheckedUpdateManyWithoutRoomNestedInput;
    reports?: Prisma.AbuseReportUncheckedUpdateManyWithoutRoomNestedInput;
};
export type ChatRoomCreateManyInput = {
    id?: string;
    status?: $Enums.ChatRoomStatus;
    endReason?: $Enums.ChatRoomEndReason | null;
    language?: string | null;
    createdAt?: Date | string;
    endedAt?: Date | string | null;
    expiresAt: Date | string;
};
export type ChatRoomUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumChatRoomStatusFieldUpdateOperationsInput | $Enums.ChatRoomStatus;
    endReason?: Prisma.NullableEnumChatRoomEndReasonFieldUpdateOperationsInput | $Enums.ChatRoomEndReason | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ChatRoomUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumChatRoomStatusFieldUpdateOperationsInput | $Enums.ChatRoomStatus;
    endReason?: Prisma.NullableEnumChatRoomEndReasonFieldUpdateOperationsInput | $Enums.ChatRoomEndReason | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ChatRoomCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    endReason?: Prisma.SortOrder;
    language?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
};
export type ChatRoomMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    endReason?: Prisma.SortOrder;
    language?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
};
export type ChatRoomMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    endReason?: Prisma.SortOrder;
    language?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
};
export type ChatRoomScalarRelationFilter = {
    is?: Prisma.ChatRoomWhereInput;
    isNot?: Prisma.ChatRoomWhereInput;
};
export type ChatRoomNullableScalarRelationFilter = {
    is?: Prisma.ChatRoomWhereInput | null;
    isNot?: Prisma.ChatRoomWhereInput | null;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type EnumChatRoomStatusFieldUpdateOperationsInput = {
    set?: $Enums.ChatRoomStatus;
};
export type NullableEnumChatRoomEndReasonFieldUpdateOperationsInput = {
    set?: $Enums.ChatRoomEndReason | null;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type ChatRoomCreateNestedOneWithoutParticipantsInput = {
    create?: Prisma.XOR<Prisma.ChatRoomCreateWithoutParticipantsInput, Prisma.ChatRoomUncheckedCreateWithoutParticipantsInput>;
    connectOrCreate?: Prisma.ChatRoomCreateOrConnectWithoutParticipantsInput;
    connect?: Prisma.ChatRoomWhereUniqueInput;
};
export type ChatRoomUpdateOneRequiredWithoutParticipantsNestedInput = {
    create?: Prisma.XOR<Prisma.ChatRoomCreateWithoutParticipantsInput, Prisma.ChatRoomUncheckedCreateWithoutParticipantsInput>;
    connectOrCreate?: Prisma.ChatRoomCreateOrConnectWithoutParticipantsInput;
    upsert?: Prisma.ChatRoomUpsertWithoutParticipantsInput;
    connect?: Prisma.ChatRoomWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ChatRoomUpdateToOneWithWhereWithoutParticipantsInput, Prisma.ChatRoomUpdateWithoutParticipantsInput>, Prisma.ChatRoomUncheckedUpdateWithoutParticipantsInput>;
};
export type ChatRoomCreateNestedOneWithoutReportsInput = {
    create?: Prisma.XOR<Prisma.ChatRoomCreateWithoutReportsInput, Prisma.ChatRoomUncheckedCreateWithoutReportsInput>;
    connectOrCreate?: Prisma.ChatRoomCreateOrConnectWithoutReportsInput;
    connect?: Prisma.ChatRoomWhereUniqueInput;
};
export type ChatRoomUpdateOneWithoutReportsNestedInput = {
    create?: Prisma.XOR<Prisma.ChatRoomCreateWithoutReportsInput, Prisma.ChatRoomUncheckedCreateWithoutReportsInput>;
    connectOrCreate?: Prisma.ChatRoomCreateOrConnectWithoutReportsInput;
    upsert?: Prisma.ChatRoomUpsertWithoutReportsInput;
    disconnect?: Prisma.ChatRoomWhereInput | boolean;
    delete?: Prisma.ChatRoomWhereInput | boolean;
    connect?: Prisma.ChatRoomWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ChatRoomUpdateToOneWithWhereWithoutReportsInput, Prisma.ChatRoomUpdateWithoutReportsInput>, Prisma.ChatRoomUncheckedUpdateWithoutReportsInput>;
};
export type ChatRoomCreateWithoutParticipantsInput = {
    id?: string;
    status?: $Enums.ChatRoomStatus;
    endReason?: $Enums.ChatRoomEndReason | null;
    language?: string | null;
    createdAt?: Date | string;
    endedAt?: Date | string | null;
    expiresAt: Date | string;
    reports?: Prisma.AbuseReportCreateNestedManyWithoutRoomInput;
};
export type ChatRoomUncheckedCreateWithoutParticipantsInput = {
    id?: string;
    status?: $Enums.ChatRoomStatus;
    endReason?: $Enums.ChatRoomEndReason | null;
    language?: string | null;
    createdAt?: Date | string;
    endedAt?: Date | string | null;
    expiresAt: Date | string;
    reports?: Prisma.AbuseReportUncheckedCreateNestedManyWithoutRoomInput;
};
export type ChatRoomCreateOrConnectWithoutParticipantsInput = {
    where: Prisma.ChatRoomWhereUniqueInput;
    create: Prisma.XOR<Prisma.ChatRoomCreateWithoutParticipantsInput, Prisma.ChatRoomUncheckedCreateWithoutParticipantsInput>;
};
export type ChatRoomUpsertWithoutParticipantsInput = {
    update: Prisma.XOR<Prisma.ChatRoomUpdateWithoutParticipantsInput, Prisma.ChatRoomUncheckedUpdateWithoutParticipantsInput>;
    create: Prisma.XOR<Prisma.ChatRoomCreateWithoutParticipantsInput, Prisma.ChatRoomUncheckedCreateWithoutParticipantsInput>;
    where?: Prisma.ChatRoomWhereInput;
};
export type ChatRoomUpdateToOneWithWhereWithoutParticipantsInput = {
    where?: Prisma.ChatRoomWhereInput;
    data: Prisma.XOR<Prisma.ChatRoomUpdateWithoutParticipantsInput, Prisma.ChatRoomUncheckedUpdateWithoutParticipantsInput>;
};
export type ChatRoomUpdateWithoutParticipantsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumChatRoomStatusFieldUpdateOperationsInput | $Enums.ChatRoomStatus;
    endReason?: Prisma.NullableEnumChatRoomEndReasonFieldUpdateOperationsInput | $Enums.ChatRoomEndReason | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reports?: Prisma.AbuseReportUpdateManyWithoutRoomNestedInput;
};
export type ChatRoomUncheckedUpdateWithoutParticipantsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumChatRoomStatusFieldUpdateOperationsInput | $Enums.ChatRoomStatus;
    endReason?: Prisma.NullableEnumChatRoomEndReasonFieldUpdateOperationsInput | $Enums.ChatRoomEndReason | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reports?: Prisma.AbuseReportUncheckedUpdateManyWithoutRoomNestedInput;
};
export type ChatRoomCreateWithoutReportsInput = {
    id?: string;
    status?: $Enums.ChatRoomStatus;
    endReason?: $Enums.ChatRoomEndReason | null;
    language?: string | null;
    createdAt?: Date | string;
    endedAt?: Date | string | null;
    expiresAt: Date | string;
    participants?: Prisma.ChatParticipantCreateNestedManyWithoutRoomInput;
};
export type ChatRoomUncheckedCreateWithoutReportsInput = {
    id?: string;
    status?: $Enums.ChatRoomStatus;
    endReason?: $Enums.ChatRoomEndReason | null;
    language?: string | null;
    createdAt?: Date | string;
    endedAt?: Date | string | null;
    expiresAt: Date | string;
    participants?: Prisma.ChatParticipantUncheckedCreateNestedManyWithoutRoomInput;
};
export type ChatRoomCreateOrConnectWithoutReportsInput = {
    where: Prisma.ChatRoomWhereUniqueInput;
    create: Prisma.XOR<Prisma.ChatRoomCreateWithoutReportsInput, Prisma.ChatRoomUncheckedCreateWithoutReportsInput>;
};
export type ChatRoomUpsertWithoutReportsInput = {
    update: Prisma.XOR<Prisma.ChatRoomUpdateWithoutReportsInput, Prisma.ChatRoomUncheckedUpdateWithoutReportsInput>;
    create: Prisma.XOR<Prisma.ChatRoomCreateWithoutReportsInput, Prisma.ChatRoomUncheckedCreateWithoutReportsInput>;
    where?: Prisma.ChatRoomWhereInput;
};
export type ChatRoomUpdateToOneWithWhereWithoutReportsInput = {
    where?: Prisma.ChatRoomWhereInput;
    data: Prisma.XOR<Prisma.ChatRoomUpdateWithoutReportsInput, Prisma.ChatRoomUncheckedUpdateWithoutReportsInput>;
};
export type ChatRoomUpdateWithoutReportsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumChatRoomStatusFieldUpdateOperationsInput | $Enums.ChatRoomStatus;
    endReason?: Prisma.NullableEnumChatRoomEndReasonFieldUpdateOperationsInput | $Enums.ChatRoomEndReason | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    participants?: Prisma.ChatParticipantUpdateManyWithoutRoomNestedInput;
};
export type ChatRoomUncheckedUpdateWithoutReportsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumChatRoomStatusFieldUpdateOperationsInput | $Enums.ChatRoomStatus;
    endReason?: Prisma.NullableEnumChatRoomEndReasonFieldUpdateOperationsInput | $Enums.ChatRoomEndReason | null;
    language?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    participants?: Prisma.ChatParticipantUncheckedUpdateManyWithoutRoomNestedInput;
};
export type ChatRoomCountOutputType = {
    participants: number;
    reports: number;
};
export type ChatRoomCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    participants?: boolean | ChatRoomCountOutputTypeCountParticipantsArgs;
    reports?: boolean | ChatRoomCountOutputTypeCountReportsArgs;
};
export type ChatRoomCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatRoomCountOutputTypeSelect<ExtArgs> | null;
};
export type ChatRoomCountOutputTypeCountParticipantsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChatParticipantWhereInput;
};
export type ChatRoomCountOutputTypeCountReportsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AbuseReportWhereInput;
};
export type ChatRoomSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    status?: boolean;
    endReason?: boolean;
    language?: boolean;
    createdAt?: boolean;
    endedAt?: boolean;
    expiresAt?: boolean;
    participants?: boolean | Prisma.ChatRoom$participantsArgs<ExtArgs>;
    reports?: boolean | Prisma.ChatRoom$reportsArgs<ExtArgs>;
    _count?: boolean | Prisma.ChatRoomCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["chatRoom"]>;
export type ChatRoomSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    status?: boolean;
    endReason?: boolean;
    language?: boolean;
    createdAt?: boolean;
    endedAt?: boolean;
    expiresAt?: boolean;
}, ExtArgs["result"]["chatRoom"]>;
export type ChatRoomSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    status?: boolean;
    endReason?: boolean;
    language?: boolean;
    createdAt?: boolean;
    endedAt?: boolean;
    expiresAt?: boolean;
}, ExtArgs["result"]["chatRoom"]>;
export type ChatRoomSelectScalar = {
    id?: boolean;
    status?: boolean;
    endReason?: boolean;
    language?: boolean;
    createdAt?: boolean;
    endedAt?: boolean;
    expiresAt?: boolean;
};
export type ChatRoomOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "status" | "endReason" | "language" | "createdAt" | "endedAt" | "expiresAt", ExtArgs["result"]["chatRoom"]>;
export type ChatRoomInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    participants?: boolean | Prisma.ChatRoom$participantsArgs<ExtArgs>;
    reports?: boolean | Prisma.ChatRoom$reportsArgs<ExtArgs>;
    _count?: boolean | Prisma.ChatRoomCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ChatRoomIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type ChatRoomIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $ChatRoomPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ChatRoom";
    objects: {
        participants: Prisma.$ChatParticipantPayload<ExtArgs>[];
        reports: Prisma.$AbuseReportPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        status: $Enums.ChatRoomStatus;
        endReason: $Enums.ChatRoomEndReason | null;
        language: string | null;
        createdAt: Date;
        endedAt: Date | null;
        expiresAt: Date;
    }, ExtArgs["result"]["chatRoom"]>;
    composites: {};
};
export type ChatRoomGetPayload<S extends boolean | null | undefined | ChatRoomDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ChatRoomPayload, S>;
export type ChatRoomCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ChatRoomFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ChatRoomCountAggregateInputType | true;
};
export interface ChatRoomDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ChatRoom'];
        meta: {
            name: 'ChatRoom';
        };
    };
    findUnique<T extends ChatRoomFindUniqueArgs>(args: Prisma.SelectSubset<T, ChatRoomFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ChatRoomClient<runtime.Types.Result.GetResult<Prisma.$ChatRoomPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ChatRoomFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ChatRoomFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ChatRoomClient<runtime.Types.Result.GetResult<Prisma.$ChatRoomPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ChatRoomFindFirstArgs>(args?: Prisma.SelectSubset<T, ChatRoomFindFirstArgs<ExtArgs>>): Prisma.Prisma__ChatRoomClient<runtime.Types.Result.GetResult<Prisma.$ChatRoomPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ChatRoomFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ChatRoomFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ChatRoomClient<runtime.Types.Result.GetResult<Prisma.$ChatRoomPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ChatRoomFindManyArgs>(args?: Prisma.SelectSubset<T, ChatRoomFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChatRoomPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ChatRoomCreateArgs>(args: Prisma.SelectSubset<T, ChatRoomCreateArgs<ExtArgs>>): Prisma.Prisma__ChatRoomClient<runtime.Types.Result.GetResult<Prisma.$ChatRoomPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ChatRoomCreateManyArgs>(args?: Prisma.SelectSubset<T, ChatRoomCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ChatRoomCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ChatRoomCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChatRoomPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ChatRoomDeleteArgs>(args: Prisma.SelectSubset<T, ChatRoomDeleteArgs<ExtArgs>>): Prisma.Prisma__ChatRoomClient<runtime.Types.Result.GetResult<Prisma.$ChatRoomPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ChatRoomUpdateArgs>(args: Prisma.SelectSubset<T, ChatRoomUpdateArgs<ExtArgs>>): Prisma.Prisma__ChatRoomClient<runtime.Types.Result.GetResult<Prisma.$ChatRoomPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ChatRoomDeleteManyArgs>(args?: Prisma.SelectSubset<T, ChatRoomDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ChatRoomUpdateManyArgs>(args: Prisma.SelectSubset<T, ChatRoomUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ChatRoomUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ChatRoomUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChatRoomPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ChatRoomUpsertArgs>(args: Prisma.SelectSubset<T, ChatRoomUpsertArgs<ExtArgs>>): Prisma.Prisma__ChatRoomClient<runtime.Types.Result.GetResult<Prisma.$ChatRoomPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ChatRoomCountArgs>(args?: Prisma.Subset<T, ChatRoomCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ChatRoomCountAggregateOutputType> : number>;
    aggregate<T extends ChatRoomAggregateArgs>(args: Prisma.Subset<T, ChatRoomAggregateArgs>): Prisma.PrismaPromise<GetChatRoomAggregateType<T>>;
    groupBy<T extends ChatRoomGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ChatRoomGroupByArgs['orderBy'];
    } : {
        orderBy?: ChatRoomGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ChatRoomGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChatRoomGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ChatRoomFieldRefs;
}
export interface Prisma__ChatRoomClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    participants<T extends Prisma.ChatRoom$participantsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ChatRoom$participantsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChatParticipantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    reports<T extends Prisma.ChatRoom$reportsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ChatRoom$reportsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AbuseReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ChatRoomFieldRefs {
    readonly id: Prisma.FieldRef<"ChatRoom", 'String'>;
    readonly status: Prisma.FieldRef<"ChatRoom", 'ChatRoomStatus'>;
    readonly endReason: Prisma.FieldRef<"ChatRoom", 'ChatRoomEndReason'>;
    readonly language: Prisma.FieldRef<"ChatRoom", 'String'>;
    readonly createdAt: Prisma.FieldRef<"ChatRoom", 'DateTime'>;
    readonly endedAt: Prisma.FieldRef<"ChatRoom", 'DateTime'>;
    readonly expiresAt: Prisma.FieldRef<"ChatRoom", 'DateTime'>;
}
export type ChatRoomFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatRoomSelect<ExtArgs> | null;
    omit?: Prisma.ChatRoomOmit<ExtArgs> | null;
    include?: Prisma.ChatRoomInclude<ExtArgs> | null;
    where: Prisma.ChatRoomWhereUniqueInput;
};
export type ChatRoomFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatRoomSelect<ExtArgs> | null;
    omit?: Prisma.ChatRoomOmit<ExtArgs> | null;
    include?: Prisma.ChatRoomInclude<ExtArgs> | null;
    where: Prisma.ChatRoomWhereUniqueInput;
};
export type ChatRoomFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatRoomSelect<ExtArgs> | null;
    omit?: Prisma.ChatRoomOmit<ExtArgs> | null;
    include?: Prisma.ChatRoomInclude<ExtArgs> | null;
    where?: Prisma.ChatRoomWhereInput;
    orderBy?: Prisma.ChatRoomOrderByWithRelationInput | Prisma.ChatRoomOrderByWithRelationInput[];
    cursor?: Prisma.ChatRoomWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ChatRoomScalarFieldEnum | Prisma.ChatRoomScalarFieldEnum[];
};
export type ChatRoomFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatRoomSelect<ExtArgs> | null;
    omit?: Prisma.ChatRoomOmit<ExtArgs> | null;
    include?: Prisma.ChatRoomInclude<ExtArgs> | null;
    where?: Prisma.ChatRoomWhereInput;
    orderBy?: Prisma.ChatRoomOrderByWithRelationInput | Prisma.ChatRoomOrderByWithRelationInput[];
    cursor?: Prisma.ChatRoomWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ChatRoomScalarFieldEnum | Prisma.ChatRoomScalarFieldEnum[];
};
export type ChatRoomFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatRoomSelect<ExtArgs> | null;
    omit?: Prisma.ChatRoomOmit<ExtArgs> | null;
    include?: Prisma.ChatRoomInclude<ExtArgs> | null;
    where?: Prisma.ChatRoomWhereInput;
    orderBy?: Prisma.ChatRoomOrderByWithRelationInput | Prisma.ChatRoomOrderByWithRelationInput[];
    cursor?: Prisma.ChatRoomWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ChatRoomScalarFieldEnum | Prisma.ChatRoomScalarFieldEnum[];
};
export type ChatRoomCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatRoomSelect<ExtArgs> | null;
    omit?: Prisma.ChatRoomOmit<ExtArgs> | null;
    include?: Prisma.ChatRoomInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ChatRoomCreateInput, Prisma.ChatRoomUncheckedCreateInput>;
};
export type ChatRoomCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ChatRoomCreateManyInput | Prisma.ChatRoomCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ChatRoomCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatRoomSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ChatRoomOmit<ExtArgs> | null;
    data: Prisma.ChatRoomCreateManyInput | Prisma.ChatRoomCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ChatRoomUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatRoomSelect<ExtArgs> | null;
    omit?: Prisma.ChatRoomOmit<ExtArgs> | null;
    include?: Prisma.ChatRoomInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ChatRoomUpdateInput, Prisma.ChatRoomUncheckedUpdateInput>;
    where: Prisma.ChatRoomWhereUniqueInput;
};
export type ChatRoomUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ChatRoomUpdateManyMutationInput, Prisma.ChatRoomUncheckedUpdateManyInput>;
    where?: Prisma.ChatRoomWhereInput;
    limit?: number;
};
export type ChatRoomUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatRoomSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ChatRoomOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ChatRoomUpdateManyMutationInput, Prisma.ChatRoomUncheckedUpdateManyInput>;
    where?: Prisma.ChatRoomWhereInput;
    limit?: number;
};
export type ChatRoomUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatRoomSelect<ExtArgs> | null;
    omit?: Prisma.ChatRoomOmit<ExtArgs> | null;
    include?: Prisma.ChatRoomInclude<ExtArgs> | null;
    where: Prisma.ChatRoomWhereUniqueInput;
    create: Prisma.XOR<Prisma.ChatRoomCreateInput, Prisma.ChatRoomUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ChatRoomUpdateInput, Prisma.ChatRoomUncheckedUpdateInput>;
};
export type ChatRoomDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatRoomSelect<ExtArgs> | null;
    omit?: Prisma.ChatRoomOmit<ExtArgs> | null;
    include?: Prisma.ChatRoomInclude<ExtArgs> | null;
    where: Prisma.ChatRoomWhereUniqueInput;
};
export type ChatRoomDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChatRoomWhereInput;
    limit?: number;
};
export type ChatRoom$participantsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ChatRoom$reportsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ChatRoomDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatRoomSelect<ExtArgs> | null;
    omit?: Prisma.ChatRoomOmit<ExtArgs> | null;
    include?: Prisma.ChatRoomInclude<ExtArgs> | null;
};
