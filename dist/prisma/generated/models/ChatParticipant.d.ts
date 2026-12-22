import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
export type ChatParticipantModel = runtime.Types.Result.DefaultSelection<Prisma.$ChatParticipantPayload>;
export type AggregateChatParticipant = {
    _count: ChatParticipantCountAggregateOutputType | null;
    _min: ChatParticipantMinAggregateOutputType | null;
    _max: ChatParticipantMaxAggregateOutputType | null;
};
export type ChatParticipantMinAggregateOutputType = {
    id: string | null;
    roomId: string | null;
    sessionId: string | null;
    role: $Enums.ChatParticipantRole | null;
    joinedAt: Date | null;
    leftAt: Date | null;
};
export type ChatParticipantMaxAggregateOutputType = {
    id: string | null;
    roomId: string | null;
    sessionId: string | null;
    role: $Enums.ChatParticipantRole | null;
    joinedAt: Date | null;
    leftAt: Date | null;
};
export type ChatParticipantCountAggregateOutputType = {
    id: number;
    roomId: number;
    sessionId: number;
    role: number;
    joinedAt: number;
    leftAt: number;
    _all: number;
};
export type ChatParticipantMinAggregateInputType = {
    id?: true;
    roomId?: true;
    sessionId?: true;
    role?: true;
    joinedAt?: true;
    leftAt?: true;
};
export type ChatParticipantMaxAggregateInputType = {
    id?: true;
    roomId?: true;
    sessionId?: true;
    role?: true;
    joinedAt?: true;
    leftAt?: true;
};
export type ChatParticipantCountAggregateInputType = {
    id?: true;
    roomId?: true;
    sessionId?: true;
    role?: true;
    joinedAt?: true;
    leftAt?: true;
    _all?: true;
};
export type ChatParticipantAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChatParticipantWhereInput;
    orderBy?: Prisma.ChatParticipantOrderByWithRelationInput | Prisma.ChatParticipantOrderByWithRelationInput[];
    cursor?: Prisma.ChatParticipantWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ChatParticipantCountAggregateInputType;
    _min?: ChatParticipantMinAggregateInputType;
    _max?: ChatParticipantMaxAggregateInputType;
};
export type GetChatParticipantAggregateType<T extends ChatParticipantAggregateArgs> = {
    [P in keyof T & keyof AggregateChatParticipant]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateChatParticipant[P]> : Prisma.GetScalarType<T[P], AggregateChatParticipant[P]>;
};
export type ChatParticipantGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChatParticipantWhereInput;
    orderBy?: Prisma.ChatParticipantOrderByWithAggregationInput | Prisma.ChatParticipantOrderByWithAggregationInput[];
    by: Prisma.ChatParticipantScalarFieldEnum[] | Prisma.ChatParticipantScalarFieldEnum;
    having?: Prisma.ChatParticipantScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ChatParticipantCountAggregateInputType | true;
    _min?: ChatParticipantMinAggregateInputType;
    _max?: ChatParticipantMaxAggregateInputType;
};
export type ChatParticipantGroupByOutputType = {
    id: string;
    roomId: string;
    sessionId: string;
    role: $Enums.ChatParticipantRole;
    joinedAt: Date;
    leftAt: Date | null;
    _count: ChatParticipantCountAggregateOutputType | null;
    _min: ChatParticipantMinAggregateOutputType | null;
    _max: ChatParticipantMaxAggregateOutputType | null;
};
export type GetChatParticipantGroupByPayload<T extends ChatParticipantGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ChatParticipantGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ChatParticipantGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ChatParticipantGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ChatParticipantGroupByOutputType[P]>;
}>>;
export type ChatParticipantWhereInput = {
    AND?: Prisma.ChatParticipantWhereInput | Prisma.ChatParticipantWhereInput[];
    OR?: Prisma.ChatParticipantWhereInput[];
    NOT?: Prisma.ChatParticipantWhereInput | Prisma.ChatParticipantWhereInput[];
    id?: Prisma.StringFilter<"ChatParticipant"> | string;
    roomId?: Prisma.StringFilter<"ChatParticipant"> | string;
    sessionId?: Prisma.StringFilter<"ChatParticipant"> | string;
    role?: Prisma.EnumChatParticipantRoleFilter<"ChatParticipant"> | $Enums.ChatParticipantRole;
    joinedAt?: Prisma.DateTimeFilter<"ChatParticipant"> | Date | string;
    leftAt?: Prisma.DateTimeNullableFilter<"ChatParticipant"> | Date | string | null;
    room?: Prisma.XOR<Prisma.ChatRoomScalarRelationFilter, Prisma.ChatRoomWhereInput>;
    session?: Prisma.XOR<Prisma.GuestSessionScalarRelationFilter, Prisma.GuestSessionWhereInput>;
};
export type ChatParticipantOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    roomId?: Prisma.SortOrder;
    sessionId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    joinedAt?: Prisma.SortOrder;
    leftAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    room?: Prisma.ChatRoomOrderByWithRelationInput;
    session?: Prisma.GuestSessionOrderByWithRelationInput;
};
export type ChatParticipantWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    roomId_sessionId?: Prisma.ChatParticipantRoomIdSessionIdCompoundUniqueInput;
    AND?: Prisma.ChatParticipantWhereInput | Prisma.ChatParticipantWhereInput[];
    OR?: Prisma.ChatParticipantWhereInput[];
    NOT?: Prisma.ChatParticipantWhereInput | Prisma.ChatParticipantWhereInput[];
    roomId?: Prisma.StringFilter<"ChatParticipant"> | string;
    sessionId?: Prisma.StringFilter<"ChatParticipant"> | string;
    role?: Prisma.EnumChatParticipantRoleFilter<"ChatParticipant"> | $Enums.ChatParticipantRole;
    joinedAt?: Prisma.DateTimeFilter<"ChatParticipant"> | Date | string;
    leftAt?: Prisma.DateTimeNullableFilter<"ChatParticipant"> | Date | string | null;
    room?: Prisma.XOR<Prisma.ChatRoomScalarRelationFilter, Prisma.ChatRoomWhereInput>;
    session?: Prisma.XOR<Prisma.GuestSessionScalarRelationFilter, Prisma.GuestSessionWhereInput>;
}, "id" | "roomId_sessionId">;
export type ChatParticipantOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    roomId?: Prisma.SortOrder;
    sessionId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    joinedAt?: Prisma.SortOrder;
    leftAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.ChatParticipantCountOrderByAggregateInput;
    _max?: Prisma.ChatParticipantMaxOrderByAggregateInput;
    _min?: Prisma.ChatParticipantMinOrderByAggregateInput;
};
export type ChatParticipantScalarWhereWithAggregatesInput = {
    AND?: Prisma.ChatParticipantScalarWhereWithAggregatesInput | Prisma.ChatParticipantScalarWhereWithAggregatesInput[];
    OR?: Prisma.ChatParticipantScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ChatParticipantScalarWhereWithAggregatesInput | Prisma.ChatParticipantScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"ChatParticipant"> | string;
    roomId?: Prisma.StringWithAggregatesFilter<"ChatParticipant"> | string;
    sessionId?: Prisma.StringWithAggregatesFilter<"ChatParticipant"> | string;
    role?: Prisma.EnumChatParticipantRoleWithAggregatesFilter<"ChatParticipant"> | $Enums.ChatParticipantRole;
    joinedAt?: Prisma.DateTimeWithAggregatesFilter<"ChatParticipant"> | Date | string;
    leftAt?: Prisma.DateTimeNullableWithAggregatesFilter<"ChatParticipant"> | Date | string | null;
};
export type ChatParticipantCreateInput = {
    id?: string;
    role: $Enums.ChatParticipantRole;
    joinedAt?: Date | string;
    leftAt?: Date | string | null;
    room: Prisma.ChatRoomCreateNestedOneWithoutParticipantsInput;
    session: Prisma.GuestSessionCreateNestedOneWithoutChatParticipationsInput;
};
export type ChatParticipantUncheckedCreateInput = {
    id?: string;
    roomId: string;
    sessionId: string;
    role: $Enums.ChatParticipantRole;
    joinedAt?: Date | string;
    leftAt?: Date | string | null;
};
export type ChatParticipantUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumChatParticipantRoleFieldUpdateOperationsInput | $Enums.ChatParticipantRole;
    joinedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leftAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    room?: Prisma.ChatRoomUpdateOneRequiredWithoutParticipantsNestedInput;
    session?: Prisma.GuestSessionUpdateOneRequiredWithoutChatParticipationsNestedInput;
};
export type ChatParticipantUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    roomId?: Prisma.StringFieldUpdateOperationsInput | string;
    sessionId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumChatParticipantRoleFieldUpdateOperationsInput | $Enums.ChatParticipantRole;
    joinedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leftAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ChatParticipantCreateManyInput = {
    id?: string;
    roomId: string;
    sessionId: string;
    role: $Enums.ChatParticipantRole;
    joinedAt?: Date | string;
    leftAt?: Date | string | null;
};
export type ChatParticipantUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumChatParticipantRoleFieldUpdateOperationsInput | $Enums.ChatParticipantRole;
    joinedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leftAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ChatParticipantUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    roomId?: Prisma.StringFieldUpdateOperationsInput | string;
    sessionId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumChatParticipantRoleFieldUpdateOperationsInput | $Enums.ChatParticipantRole;
    joinedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leftAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ChatParticipantListRelationFilter = {
    every?: Prisma.ChatParticipantWhereInput;
    some?: Prisma.ChatParticipantWhereInput;
    none?: Prisma.ChatParticipantWhereInput;
};
export type ChatParticipantOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ChatParticipantRoomIdSessionIdCompoundUniqueInput = {
    roomId: string;
    sessionId: string;
};
export type ChatParticipantCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    roomId?: Prisma.SortOrder;
    sessionId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    joinedAt?: Prisma.SortOrder;
    leftAt?: Prisma.SortOrder;
};
export type ChatParticipantMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    roomId?: Prisma.SortOrder;
    sessionId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    joinedAt?: Prisma.SortOrder;
    leftAt?: Prisma.SortOrder;
};
export type ChatParticipantMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    roomId?: Prisma.SortOrder;
    sessionId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    joinedAt?: Prisma.SortOrder;
    leftAt?: Prisma.SortOrder;
};
export type ChatParticipantCreateNestedManyWithoutRoomInput = {
    create?: Prisma.XOR<Prisma.ChatParticipantCreateWithoutRoomInput, Prisma.ChatParticipantUncheckedCreateWithoutRoomInput> | Prisma.ChatParticipantCreateWithoutRoomInput[] | Prisma.ChatParticipantUncheckedCreateWithoutRoomInput[];
    connectOrCreate?: Prisma.ChatParticipantCreateOrConnectWithoutRoomInput | Prisma.ChatParticipantCreateOrConnectWithoutRoomInput[];
    createMany?: Prisma.ChatParticipantCreateManyRoomInputEnvelope;
    connect?: Prisma.ChatParticipantWhereUniqueInput | Prisma.ChatParticipantWhereUniqueInput[];
};
export type ChatParticipantUncheckedCreateNestedManyWithoutRoomInput = {
    create?: Prisma.XOR<Prisma.ChatParticipantCreateWithoutRoomInput, Prisma.ChatParticipantUncheckedCreateWithoutRoomInput> | Prisma.ChatParticipantCreateWithoutRoomInput[] | Prisma.ChatParticipantUncheckedCreateWithoutRoomInput[];
    connectOrCreate?: Prisma.ChatParticipantCreateOrConnectWithoutRoomInput | Prisma.ChatParticipantCreateOrConnectWithoutRoomInput[];
    createMany?: Prisma.ChatParticipantCreateManyRoomInputEnvelope;
    connect?: Prisma.ChatParticipantWhereUniqueInput | Prisma.ChatParticipantWhereUniqueInput[];
};
export type ChatParticipantUpdateManyWithoutRoomNestedInput = {
    create?: Prisma.XOR<Prisma.ChatParticipantCreateWithoutRoomInput, Prisma.ChatParticipantUncheckedCreateWithoutRoomInput> | Prisma.ChatParticipantCreateWithoutRoomInput[] | Prisma.ChatParticipantUncheckedCreateWithoutRoomInput[];
    connectOrCreate?: Prisma.ChatParticipantCreateOrConnectWithoutRoomInput | Prisma.ChatParticipantCreateOrConnectWithoutRoomInput[];
    upsert?: Prisma.ChatParticipantUpsertWithWhereUniqueWithoutRoomInput | Prisma.ChatParticipantUpsertWithWhereUniqueWithoutRoomInput[];
    createMany?: Prisma.ChatParticipantCreateManyRoomInputEnvelope;
    set?: Prisma.ChatParticipantWhereUniqueInput | Prisma.ChatParticipantWhereUniqueInput[];
    disconnect?: Prisma.ChatParticipantWhereUniqueInput | Prisma.ChatParticipantWhereUniqueInput[];
    delete?: Prisma.ChatParticipantWhereUniqueInput | Prisma.ChatParticipantWhereUniqueInput[];
    connect?: Prisma.ChatParticipantWhereUniqueInput | Prisma.ChatParticipantWhereUniqueInput[];
    update?: Prisma.ChatParticipantUpdateWithWhereUniqueWithoutRoomInput | Prisma.ChatParticipantUpdateWithWhereUniqueWithoutRoomInput[];
    updateMany?: Prisma.ChatParticipantUpdateManyWithWhereWithoutRoomInput | Prisma.ChatParticipantUpdateManyWithWhereWithoutRoomInput[];
    deleteMany?: Prisma.ChatParticipantScalarWhereInput | Prisma.ChatParticipantScalarWhereInput[];
};
export type ChatParticipantUncheckedUpdateManyWithoutRoomNestedInput = {
    create?: Prisma.XOR<Prisma.ChatParticipantCreateWithoutRoomInput, Prisma.ChatParticipantUncheckedCreateWithoutRoomInput> | Prisma.ChatParticipantCreateWithoutRoomInput[] | Prisma.ChatParticipantUncheckedCreateWithoutRoomInput[];
    connectOrCreate?: Prisma.ChatParticipantCreateOrConnectWithoutRoomInput | Prisma.ChatParticipantCreateOrConnectWithoutRoomInput[];
    upsert?: Prisma.ChatParticipantUpsertWithWhereUniqueWithoutRoomInput | Prisma.ChatParticipantUpsertWithWhereUniqueWithoutRoomInput[];
    createMany?: Prisma.ChatParticipantCreateManyRoomInputEnvelope;
    set?: Prisma.ChatParticipantWhereUniqueInput | Prisma.ChatParticipantWhereUniqueInput[];
    disconnect?: Prisma.ChatParticipantWhereUniqueInput | Prisma.ChatParticipantWhereUniqueInput[];
    delete?: Prisma.ChatParticipantWhereUniqueInput | Prisma.ChatParticipantWhereUniqueInput[];
    connect?: Prisma.ChatParticipantWhereUniqueInput | Prisma.ChatParticipantWhereUniqueInput[];
    update?: Prisma.ChatParticipantUpdateWithWhereUniqueWithoutRoomInput | Prisma.ChatParticipantUpdateWithWhereUniqueWithoutRoomInput[];
    updateMany?: Prisma.ChatParticipantUpdateManyWithWhereWithoutRoomInput | Prisma.ChatParticipantUpdateManyWithWhereWithoutRoomInput[];
    deleteMany?: Prisma.ChatParticipantScalarWhereInput | Prisma.ChatParticipantScalarWhereInput[];
};
export type EnumChatParticipantRoleFieldUpdateOperationsInput = {
    set?: $Enums.ChatParticipantRole;
};
export type ChatParticipantCreateNestedManyWithoutSessionInput = {
    create?: Prisma.XOR<Prisma.ChatParticipantCreateWithoutSessionInput, Prisma.ChatParticipantUncheckedCreateWithoutSessionInput> | Prisma.ChatParticipantCreateWithoutSessionInput[] | Prisma.ChatParticipantUncheckedCreateWithoutSessionInput[];
    connectOrCreate?: Prisma.ChatParticipantCreateOrConnectWithoutSessionInput | Prisma.ChatParticipantCreateOrConnectWithoutSessionInput[];
    createMany?: Prisma.ChatParticipantCreateManySessionInputEnvelope;
    connect?: Prisma.ChatParticipantWhereUniqueInput | Prisma.ChatParticipantWhereUniqueInput[];
};
export type ChatParticipantUncheckedCreateNestedManyWithoutSessionInput = {
    create?: Prisma.XOR<Prisma.ChatParticipantCreateWithoutSessionInput, Prisma.ChatParticipantUncheckedCreateWithoutSessionInput> | Prisma.ChatParticipantCreateWithoutSessionInput[] | Prisma.ChatParticipantUncheckedCreateWithoutSessionInput[];
    connectOrCreate?: Prisma.ChatParticipantCreateOrConnectWithoutSessionInput | Prisma.ChatParticipantCreateOrConnectWithoutSessionInput[];
    createMany?: Prisma.ChatParticipantCreateManySessionInputEnvelope;
    connect?: Prisma.ChatParticipantWhereUniqueInput | Prisma.ChatParticipantWhereUniqueInput[];
};
export type ChatParticipantUpdateManyWithoutSessionNestedInput = {
    create?: Prisma.XOR<Prisma.ChatParticipantCreateWithoutSessionInput, Prisma.ChatParticipantUncheckedCreateWithoutSessionInput> | Prisma.ChatParticipantCreateWithoutSessionInput[] | Prisma.ChatParticipantUncheckedCreateWithoutSessionInput[];
    connectOrCreate?: Prisma.ChatParticipantCreateOrConnectWithoutSessionInput | Prisma.ChatParticipantCreateOrConnectWithoutSessionInput[];
    upsert?: Prisma.ChatParticipantUpsertWithWhereUniqueWithoutSessionInput | Prisma.ChatParticipantUpsertWithWhereUniqueWithoutSessionInput[];
    createMany?: Prisma.ChatParticipantCreateManySessionInputEnvelope;
    set?: Prisma.ChatParticipantWhereUniqueInput | Prisma.ChatParticipantWhereUniqueInput[];
    disconnect?: Prisma.ChatParticipantWhereUniqueInput | Prisma.ChatParticipantWhereUniqueInput[];
    delete?: Prisma.ChatParticipantWhereUniqueInput | Prisma.ChatParticipantWhereUniqueInput[];
    connect?: Prisma.ChatParticipantWhereUniqueInput | Prisma.ChatParticipantWhereUniqueInput[];
    update?: Prisma.ChatParticipantUpdateWithWhereUniqueWithoutSessionInput | Prisma.ChatParticipantUpdateWithWhereUniqueWithoutSessionInput[];
    updateMany?: Prisma.ChatParticipantUpdateManyWithWhereWithoutSessionInput | Prisma.ChatParticipantUpdateManyWithWhereWithoutSessionInput[];
    deleteMany?: Prisma.ChatParticipantScalarWhereInput | Prisma.ChatParticipantScalarWhereInput[];
};
export type ChatParticipantUncheckedUpdateManyWithoutSessionNestedInput = {
    create?: Prisma.XOR<Prisma.ChatParticipantCreateWithoutSessionInput, Prisma.ChatParticipantUncheckedCreateWithoutSessionInput> | Prisma.ChatParticipantCreateWithoutSessionInput[] | Prisma.ChatParticipantUncheckedCreateWithoutSessionInput[];
    connectOrCreate?: Prisma.ChatParticipantCreateOrConnectWithoutSessionInput | Prisma.ChatParticipantCreateOrConnectWithoutSessionInput[];
    upsert?: Prisma.ChatParticipantUpsertWithWhereUniqueWithoutSessionInput | Prisma.ChatParticipantUpsertWithWhereUniqueWithoutSessionInput[];
    createMany?: Prisma.ChatParticipantCreateManySessionInputEnvelope;
    set?: Prisma.ChatParticipantWhereUniqueInput | Prisma.ChatParticipantWhereUniqueInput[];
    disconnect?: Prisma.ChatParticipantWhereUniqueInput | Prisma.ChatParticipantWhereUniqueInput[];
    delete?: Prisma.ChatParticipantWhereUniqueInput | Prisma.ChatParticipantWhereUniqueInput[];
    connect?: Prisma.ChatParticipantWhereUniqueInput | Prisma.ChatParticipantWhereUniqueInput[];
    update?: Prisma.ChatParticipantUpdateWithWhereUniqueWithoutSessionInput | Prisma.ChatParticipantUpdateWithWhereUniqueWithoutSessionInput[];
    updateMany?: Prisma.ChatParticipantUpdateManyWithWhereWithoutSessionInput | Prisma.ChatParticipantUpdateManyWithWhereWithoutSessionInput[];
    deleteMany?: Prisma.ChatParticipantScalarWhereInput | Prisma.ChatParticipantScalarWhereInput[];
};
export type ChatParticipantCreateWithoutRoomInput = {
    id?: string;
    role: $Enums.ChatParticipantRole;
    joinedAt?: Date | string;
    leftAt?: Date | string | null;
    session: Prisma.GuestSessionCreateNestedOneWithoutChatParticipationsInput;
};
export type ChatParticipantUncheckedCreateWithoutRoomInput = {
    id?: string;
    sessionId: string;
    role: $Enums.ChatParticipantRole;
    joinedAt?: Date | string;
    leftAt?: Date | string | null;
};
export type ChatParticipantCreateOrConnectWithoutRoomInput = {
    where: Prisma.ChatParticipantWhereUniqueInput;
    create: Prisma.XOR<Prisma.ChatParticipantCreateWithoutRoomInput, Prisma.ChatParticipantUncheckedCreateWithoutRoomInput>;
};
export type ChatParticipantCreateManyRoomInputEnvelope = {
    data: Prisma.ChatParticipantCreateManyRoomInput | Prisma.ChatParticipantCreateManyRoomInput[];
    skipDuplicates?: boolean;
};
export type ChatParticipantUpsertWithWhereUniqueWithoutRoomInput = {
    where: Prisma.ChatParticipantWhereUniqueInput;
    update: Prisma.XOR<Prisma.ChatParticipantUpdateWithoutRoomInput, Prisma.ChatParticipantUncheckedUpdateWithoutRoomInput>;
    create: Prisma.XOR<Prisma.ChatParticipantCreateWithoutRoomInput, Prisma.ChatParticipantUncheckedCreateWithoutRoomInput>;
};
export type ChatParticipantUpdateWithWhereUniqueWithoutRoomInput = {
    where: Prisma.ChatParticipantWhereUniqueInput;
    data: Prisma.XOR<Prisma.ChatParticipantUpdateWithoutRoomInput, Prisma.ChatParticipantUncheckedUpdateWithoutRoomInput>;
};
export type ChatParticipantUpdateManyWithWhereWithoutRoomInput = {
    where: Prisma.ChatParticipantScalarWhereInput;
    data: Prisma.XOR<Prisma.ChatParticipantUpdateManyMutationInput, Prisma.ChatParticipantUncheckedUpdateManyWithoutRoomInput>;
};
export type ChatParticipantScalarWhereInput = {
    AND?: Prisma.ChatParticipantScalarWhereInput | Prisma.ChatParticipantScalarWhereInput[];
    OR?: Prisma.ChatParticipantScalarWhereInput[];
    NOT?: Prisma.ChatParticipantScalarWhereInput | Prisma.ChatParticipantScalarWhereInput[];
    id?: Prisma.StringFilter<"ChatParticipant"> | string;
    roomId?: Prisma.StringFilter<"ChatParticipant"> | string;
    sessionId?: Prisma.StringFilter<"ChatParticipant"> | string;
    role?: Prisma.EnumChatParticipantRoleFilter<"ChatParticipant"> | $Enums.ChatParticipantRole;
    joinedAt?: Prisma.DateTimeFilter<"ChatParticipant"> | Date | string;
    leftAt?: Prisma.DateTimeNullableFilter<"ChatParticipant"> | Date | string | null;
};
export type ChatParticipantCreateWithoutSessionInput = {
    id?: string;
    role: $Enums.ChatParticipantRole;
    joinedAt?: Date | string;
    leftAt?: Date | string | null;
    room: Prisma.ChatRoomCreateNestedOneWithoutParticipantsInput;
};
export type ChatParticipantUncheckedCreateWithoutSessionInput = {
    id?: string;
    roomId: string;
    role: $Enums.ChatParticipantRole;
    joinedAt?: Date | string;
    leftAt?: Date | string | null;
};
export type ChatParticipantCreateOrConnectWithoutSessionInput = {
    where: Prisma.ChatParticipantWhereUniqueInput;
    create: Prisma.XOR<Prisma.ChatParticipantCreateWithoutSessionInput, Prisma.ChatParticipantUncheckedCreateWithoutSessionInput>;
};
export type ChatParticipantCreateManySessionInputEnvelope = {
    data: Prisma.ChatParticipantCreateManySessionInput | Prisma.ChatParticipantCreateManySessionInput[];
    skipDuplicates?: boolean;
};
export type ChatParticipantUpsertWithWhereUniqueWithoutSessionInput = {
    where: Prisma.ChatParticipantWhereUniqueInput;
    update: Prisma.XOR<Prisma.ChatParticipantUpdateWithoutSessionInput, Prisma.ChatParticipantUncheckedUpdateWithoutSessionInput>;
    create: Prisma.XOR<Prisma.ChatParticipantCreateWithoutSessionInput, Prisma.ChatParticipantUncheckedCreateWithoutSessionInput>;
};
export type ChatParticipantUpdateWithWhereUniqueWithoutSessionInput = {
    where: Prisma.ChatParticipantWhereUniqueInput;
    data: Prisma.XOR<Prisma.ChatParticipantUpdateWithoutSessionInput, Prisma.ChatParticipantUncheckedUpdateWithoutSessionInput>;
};
export type ChatParticipantUpdateManyWithWhereWithoutSessionInput = {
    where: Prisma.ChatParticipantScalarWhereInput;
    data: Prisma.XOR<Prisma.ChatParticipantUpdateManyMutationInput, Prisma.ChatParticipantUncheckedUpdateManyWithoutSessionInput>;
};
export type ChatParticipantCreateManyRoomInput = {
    id?: string;
    sessionId: string;
    role: $Enums.ChatParticipantRole;
    joinedAt?: Date | string;
    leftAt?: Date | string | null;
};
export type ChatParticipantUpdateWithoutRoomInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumChatParticipantRoleFieldUpdateOperationsInput | $Enums.ChatParticipantRole;
    joinedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leftAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    session?: Prisma.GuestSessionUpdateOneRequiredWithoutChatParticipationsNestedInput;
};
export type ChatParticipantUncheckedUpdateWithoutRoomInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    sessionId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumChatParticipantRoleFieldUpdateOperationsInput | $Enums.ChatParticipantRole;
    joinedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leftAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ChatParticipantUncheckedUpdateManyWithoutRoomInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    sessionId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumChatParticipantRoleFieldUpdateOperationsInput | $Enums.ChatParticipantRole;
    joinedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leftAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ChatParticipantCreateManySessionInput = {
    id?: string;
    roomId: string;
    role: $Enums.ChatParticipantRole;
    joinedAt?: Date | string;
    leftAt?: Date | string | null;
};
export type ChatParticipantUpdateWithoutSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumChatParticipantRoleFieldUpdateOperationsInput | $Enums.ChatParticipantRole;
    joinedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leftAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    room?: Prisma.ChatRoomUpdateOneRequiredWithoutParticipantsNestedInput;
};
export type ChatParticipantUncheckedUpdateWithoutSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    roomId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumChatParticipantRoleFieldUpdateOperationsInput | $Enums.ChatParticipantRole;
    joinedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leftAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ChatParticipantUncheckedUpdateManyWithoutSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    roomId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumChatParticipantRoleFieldUpdateOperationsInput | $Enums.ChatParticipantRole;
    joinedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leftAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ChatParticipantSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    roomId?: boolean;
    sessionId?: boolean;
    role?: boolean;
    joinedAt?: boolean;
    leftAt?: boolean;
    room?: boolean | Prisma.ChatRoomDefaultArgs<ExtArgs>;
    session?: boolean | Prisma.GuestSessionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["chatParticipant"]>;
export type ChatParticipantSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    roomId?: boolean;
    sessionId?: boolean;
    role?: boolean;
    joinedAt?: boolean;
    leftAt?: boolean;
    room?: boolean | Prisma.ChatRoomDefaultArgs<ExtArgs>;
    session?: boolean | Prisma.GuestSessionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["chatParticipant"]>;
export type ChatParticipantSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    roomId?: boolean;
    sessionId?: boolean;
    role?: boolean;
    joinedAt?: boolean;
    leftAt?: boolean;
    room?: boolean | Prisma.ChatRoomDefaultArgs<ExtArgs>;
    session?: boolean | Prisma.GuestSessionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["chatParticipant"]>;
export type ChatParticipantSelectScalar = {
    id?: boolean;
    roomId?: boolean;
    sessionId?: boolean;
    role?: boolean;
    joinedAt?: boolean;
    leftAt?: boolean;
};
export type ChatParticipantOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "roomId" | "sessionId" | "role" | "joinedAt" | "leftAt", ExtArgs["result"]["chatParticipant"]>;
export type ChatParticipantInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    room?: boolean | Prisma.ChatRoomDefaultArgs<ExtArgs>;
    session?: boolean | Prisma.GuestSessionDefaultArgs<ExtArgs>;
};
export type ChatParticipantIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    room?: boolean | Prisma.ChatRoomDefaultArgs<ExtArgs>;
    session?: boolean | Prisma.GuestSessionDefaultArgs<ExtArgs>;
};
export type ChatParticipantIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    room?: boolean | Prisma.ChatRoomDefaultArgs<ExtArgs>;
    session?: boolean | Prisma.GuestSessionDefaultArgs<ExtArgs>;
};
export type $ChatParticipantPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ChatParticipant";
    objects: {
        room: Prisma.$ChatRoomPayload<ExtArgs>;
        session: Prisma.$GuestSessionPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        roomId: string;
        sessionId: string;
        role: $Enums.ChatParticipantRole;
        joinedAt: Date;
        leftAt: Date | null;
    }, ExtArgs["result"]["chatParticipant"]>;
    composites: {};
};
export type ChatParticipantGetPayload<S extends boolean | null | undefined | ChatParticipantDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ChatParticipantPayload, S>;
export type ChatParticipantCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ChatParticipantFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ChatParticipantCountAggregateInputType | true;
};
export interface ChatParticipantDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ChatParticipant'];
        meta: {
            name: 'ChatParticipant';
        };
    };
    findUnique<T extends ChatParticipantFindUniqueArgs>(args: Prisma.SelectSubset<T, ChatParticipantFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ChatParticipantClient<runtime.Types.Result.GetResult<Prisma.$ChatParticipantPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ChatParticipantFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ChatParticipantFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ChatParticipantClient<runtime.Types.Result.GetResult<Prisma.$ChatParticipantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ChatParticipantFindFirstArgs>(args?: Prisma.SelectSubset<T, ChatParticipantFindFirstArgs<ExtArgs>>): Prisma.Prisma__ChatParticipantClient<runtime.Types.Result.GetResult<Prisma.$ChatParticipantPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ChatParticipantFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ChatParticipantFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ChatParticipantClient<runtime.Types.Result.GetResult<Prisma.$ChatParticipantPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ChatParticipantFindManyArgs>(args?: Prisma.SelectSubset<T, ChatParticipantFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChatParticipantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ChatParticipantCreateArgs>(args: Prisma.SelectSubset<T, ChatParticipantCreateArgs<ExtArgs>>): Prisma.Prisma__ChatParticipantClient<runtime.Types.Result.GetResult<Prisma.$ChatParticipantPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ChatParticipantCreateManyArgs>(args?: Prisma.SelectSubset<T, ChatParticipantCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ChatParticipantCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ChatParticipantCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChatParticipantPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ChatParticipantDeleteArgs>(args: Prisma.SelectSubset<T, ChatParticipantDeleteArgs<ExtArgs>>): Prisma.Prisma__ChatParticipantClient<runtime.Types.Result.GetResult<Prisma.$ChatParticipantPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ChatParticipantUpdateArgs>(args: Prisma.SelectSubset<T, ChatParticipantUpdateArgs<ExtArgs>>): Prisma.Prisma__ChatParticipantClient<runtime.Types.Result.GetResult<Prisma.$ChatParticipantPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ChatParticipantDeleteManyArgs>(args?: Prisma.SelectSubset<T, ChatParticipantDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ChatParticipantUpdateManyArgs>(args: Prisma.SelectSubset<T, ChatParticipantUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ChatParticipantUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ChatParticipantUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChatParticipantPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ChatParticipantUpsertArgs>(args: Prisma.SelectSubset<T, ChatParticipantUpsertArgs<ExtArgs>>): Prisma.Prisma__ChatParticipantClient<runtime.Types.Result.GetResult<Prisma.$ChatParticipantPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ChatParticipantCountArgs>(args?: Prisma.Subset<T, ChatParticipantCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ChatParticipantCountAggregateOutputType> : number>;
    aggregate<T extends ChatParticipantAggregateArgs>(args: Prisma.Subset<T, ChatParticipantAggregateArgs>): Prisma.PrismaPromise<GetChatParticipantAggregateType<T>>;
    groupBy<T extends ChatParticipantGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ChatParticipantGroupByArgs['orderBy'];
    } : {
        orderBy?: ChatParticipantGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ChatParticipantGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChatParticipantGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ChatParticipantFieldRefs;
}
export interface Prisma__ChatParticipantClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    room<T extends Prisma.ChatRoomDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ChatRoomDefaultArgs<ExtArgs>>): Prisma.Prisma__ChatRoomClient<runtime.Types.Result.GetResult<Prisma.$ChatRoomPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    session<T extends Prisma.GuestSessionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.GuestSessionDefaultArgs<ExtArgs>>): Prisma.Prisma__GuestSessionClient<runtime.Types.Result.GetResult<Prisma.$GuestSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ChatParticipantFieldRefs {
    readonly id: Prisma.FieldRef<"ChatParticipant", 'String'>;
    readonly roomId: Prisma.FieldRef<"ChatParticipant", 'String'>;
    readonly sessionId: Prisma.FieldRef<"ChatParticipant", 'String'>;
    readonly role: Prisma.FieldRef<"ChatParticipant", 'ChatParticipantRole'>;
    readonly joinedAt: Prisma.FieldRef<"ChatParticipant", 'DateTime'>;
    readonly leftAt: Prisma.FieldRef<"ChatParticipant", 'DateTime'>;
}
export type ChatParticipantFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatParticipantSelect<ExtArgs> | null;
    omit?: Prisma.ChatParticipantOmit<ExtArgs> | null;
    include?: Prisma.ChatParticipantInclude<ExtArgs> | null;
    where: Prisma.ChatParticipantWhereUniqueInput;
};
export type ChatParticipantFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatParticipantSelect<ExtArgs> | null;
    omit?: Prisma.ChatParticipantOmit<ExtArgs> | null;
    include?: Prisma.ChatParticipantInclude<ExtArgs> | null;
    where: Prisma.ChatParticipantWhereUniqueInput;
};
export type ChatParticipantFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ChatParticipantFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ChatParticipantFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ChatParticipantCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatParticipantSelect<ExtArgs> | null;
    omit?: Prisma.ChatParticipantOmit<ExtArgs> | null;
    include?: Prisma.ChatParticipantInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ChatParticipantCreateInput, Prisma.ChatParticipantUncheckedCreateInput>;
};
export type ChatParticipantCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ChatParticipantCreateManyInput | Prisma.ChatParticipantCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ChatParticipantCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatParticipantSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ChatParticipantOmit<ExtArgs> | null;
    data: Prisma.ChatParticipantCreateManyInput | Prisma.ChatParticipantCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ChatParticipantIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ChatParticipantUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatParticipantSelect<ExtArgs> | null;
    omit?: Prisma.ChatParticipantOmit<ExtArgs> | null;
    include?: Prisma.ChatParticipantInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ChatParticipantUpdateInput, Prisma.ChatParticipantUncheckedUpdateInput>;
    where: Prisma.ChatParticipantWhereUniqueInput;
};
export type ChatParticipantUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ChatParticipantUpdateManyMutationInput, Prisma.ChatParticipantUncheckedUpdateManyInput>;
    where?: Prisma.ChatParticipantWhereInput;
    limit?: number;
};
export type ChatParticipantUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatParticipantSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ChatParticipantOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ChatParticipantUpdateManyMutationInput, Prisma.ChatParticipantUncheckedUpdateManyInput>;
    where?: Prisma.ChatParticipantWhereInput;
    limit?: number;
    include?: Prisma.ChatParticipantIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ChatParticipantUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatParticipantSelect<ExtArgs> | null;
    omit?: Prisma.ChatParticipantOmit<ExtArgs> | null;
    include?: Prisma.ChatParticipantInclude<ExtArgs> | null;
    where: Prisma.ChatParticipantWhereUniqueInput;
    create: Prisma.XOR<Prisma.ChatParticipantCreateInput, Prisma.ChatParticipantUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ChatParticipantUpdateInput, Prisma.ChatParticipantUncheckedUpdateInput>;
};
export type ChatParticipantDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatParticipantSelect<ExtArgs> | null;
    omit?: Prisma.ChatParticipantOmit<ExtArgs> | null;
    include?: Prisma.ChatParticipantInclude<ExtArgs> | null;
    where: Prisma.ChatParticipantWhereUniqueInput;
};
export type ChatParticipantDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChatParticipantWhereInput;
    limit?: number;
};
export type ChatParticipantDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatParticipantSelect<ExtArgs> | null;
    omit?: Prisma.ChatParticipantOmit<ExtArgs> | null;
    include?: Prisma.ChatParticipantInclude<ExtArgs> | null;
};
