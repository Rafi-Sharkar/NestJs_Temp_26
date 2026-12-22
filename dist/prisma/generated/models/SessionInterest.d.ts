import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type SessionInterestModel = runtime.Types.Result.DefaultSelection<Prisma.$SessionInterestPayload>;
export type AggregateSessionInterest = {
    _count: SessionInterestCountAggregateOutputType | null;
    _min: SessionInterestMinAggregateOutputType | null;
    _max: SessionInterestMaxAggregateOutputType | null;
};
export type SessionInterestMinAggregateOutputType = {
    id: string | null;
    sessionId: string | null;
    interestId: string | null;
    createdAt: Date | null;
};
export type SessionInterestMaxAggregateOutputType = {
    id: string | null;
    sessionId: string | null;
    interestId: string | null;
    createdAt: Date | null;
};
export type SessionInterestCountAggregateOutputType = {
    id: number;
    sessionId: number;
    interestId: number;
    createdAt: number;
    _all: number;
};
export type SessionInterestMinAggregateInputType = {
    id?: true;
    sessionId?: true;
    interestId?: true;
    createdAt?: true;
};
export type SessionInterestMaxAggregateInputType = {
    id?: true;
    sessionId?: true;
    interestId?: true;
    createdAt?: true;
};
export type SessionInterestCountAggregateInputType = {
    id?: true;
    sessionId?: true;
    interestId?: true;
    createdAt?: true;
    _all?: true;
};
export type SessionInterestAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SessionInterestWhereInput;
    orderBy?: Prisma.SessionInterestOrderByWithRelationInput | Prisma.SessionInterestOrderByWithRelationInput[];
    cursor?: Prisma.SessionInterestWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SessionInterestCountAggregateInputType;
    _min?: SessionInterestMinAggregateInputType;
    _max?: SessionInterestMaxAggregateInputType;
};
export type GetSessionInterestAggregateType<T extends SessionInterestAggregateArgs> = {
    [P in keyof T & keyof AggregateSessionInterest]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSessionInterest[P]> : Prisma.GetScalarType<T[P], AggregateSessionInterest[P]>;
};
export type SessionInterestGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SessionInterestWhereInput;
    orderBy?: Prisma.SessionInterestOrderByWithAggregationInput | Prisma.SessionInterestOrderByWithAggregationInput[];
    by: Prisma.SessionInterestScalarFieldEnum[] | Prisma.SessionInterestScalarFieldEnum;
    having?: Prisma.SessionInterestScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SessionInterestCountAggregateInputType | true;
    _min?: SessionInterestMinAggregateInputType;
    _max?: SessionInterestMaxAggregateInputType;
};
export type SessionInterestGroupByOutputType = {
    id: string;
    sessionId: string;
    interestId: string;
    createdAt: Date;
    _count: SessionInterestCountAggregateOutputType | null;
    _min: SessionInterestMinAggregateOutputType | null;
    _max: SessionInterestMaxAggregateOutputType | null;
};
export type GetSessionInterestGroupByPayload<T extends SessionInterestGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SessionInterestGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SessionInterestGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SessionInterestGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SessionInterestGroupByOutputType[P]>;
}>>;
export type SessionInterestWhereInput = {
    AND?: Prisma.SessionInterestWhereInput | Prisma.SessionInterestWhereInput[];
    OR?: Prisma.SessionInterestWhereInput[];
    NOT?: Prisma.SessionInterestWhereInput | Prisma.SessionInterestWhereInput[];
    id?: Prisma.StringFilter<"SessionInterest"> | string;
    sessionId?: Prisma.StringFilter<"SessionInterest"> | string;
    interestId?: Prisma.StringFilter<"SessionInterest"> | string;
    createdAt?: Prisma.DateTimeFilter<"SessionInterest"> | Date | string;
    session?: Prisma.XOR<Prisma.GuestSessionScalarRelationFilter, Prisma.GuestSessionWhereInput>;
    interest?: Prisma.XOR<Prisma.InterestScalarRelationFilter, Prisma.InterestWhereInput>;
};
export type SessionInterestOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    sessionId?: Prisma.SortOrder;
    interestId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    session?: Prisma.GuestSessionOrderByWithRelationInput;
    interest?: Prisma.InterestOrderByWithRelationInput;
};
export type SessionInterestWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    sessionId_interestId?: Prisma.SessionInterestSessionIdInterestIdCompoundUniqueInput;
    AND?: Prisma.SessionInterestWhereInput | Prisma.SessionInterestWhereInput[];
    OR?: Prisma.SessionInterestWhereInput[];
    NOT?: Prisma.SessionInterestWhereInput | Prisma.SessionInterestWhereInput[];
    sessionId?: Prisma.StringFilter<"SessionInterest"> | string;
    interestId?: Prisma.StringFilter<"SessionInterest"> | string;
    createdAt?: Prisma.DateTimeFilter<"SessionInterest"> | Date | string;
    session?: Prisma.XOR<Prisma.GuestSessionScalarRelationFilter, Prisma.GuestSessionWhereInput>;
    interest?: Prisma.XOR<Prisma.InterestScalarRelationFilter, Prisma.InterestWhereInput>;
}, "id" | "sessionId_interestId">;
export type SessionInterestOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    sessionId?: Prisma.SortOrder;
    interestId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.SessionInterestCountOrderByAggregateInput;
    _max?: Prisma.SessionInterestMaxOrderByAggregateInput;
    _min?: Prisma.SessionInterestMinOrderByAggregateInput;
};
export type SessionInterestScalarWhereWithAggregatesInput = {
    AND?: Prisma.SessionInterestScalarWhereWithAggregatesInput | Prisma.SessionInterestScalarWhereWithAggregatesInput[];
    OR?: Prisma.SessionInterestScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SessionInterestScalarWhereWithAggregatesInput | Prisma.SessionInterestScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"SessionInterest"> | string;
    sessionId?: Prisma.StringWithAggregatesFilter<"SessionInterest"> | string;
    interestId?: Prisma.StringWithAggregatesFilter<"SessionInterest"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"SessionInterest"> | Date | string;
};
export type SessionInterestCreateInput = {
    id?: string;
    createdAt?: Date | string;
    session: Prisma.GuestSessionCreateNestedOneWithoutInterestsInput;
    interest: Prisma.InterestCreateNestedOneWithoutSessionsInput;
};
export type SessionInterestUncheckedCreateInput = {
    id?: string;
    sessionId: string;
    interestId: string;
    createdAt?: Date | string;
};
export type SessionInterestUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    session?: Prisma.GuestSessionUpdateOneRequiredWithoutInterestsNestedInput;
    interest?: Prisma.InterestUpdateOneRequiredWithoutSessionsNestedInput;
};
export type SessionInterestUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    sessionId?: Prisma.StringFieldUpdateOperationsInput | string;
    interestId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SessionInterestCreateManyInput = {
    id?: string;
    sessionId: string;
    interestId: string;
    createdAt?: Date | string;
};
export type SessionInterestUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SessionInterestUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    sessionId?: Prisma.StringFieldUpdateOperationsInput | string;
    interestId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SessionInterestListRelationFilter = {
    every?: Prisma.SessionInterestWhereInput;
    some?: Prisma.SessionInterestWhereInput;
    none?: Prisma.SessionInterestWhereInput;
};
export type SessionInterestOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SessionInterestSessionIdInterestIdCompoundUniqueInput = {
    sessionId: string;
    interestId: string;
};
export type SessionInterestCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    sessionId?: Prisma.SortOrder;
    interestId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type SessionInterestMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    sessionId?: Prisma.SortOrder;
    interestId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type SessionInterestMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    sessionId?: Prisma.SortOrder;
    interestId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type SessionInterestCreateNestedManyWithoutSessionInput = {
    create?: Prisma.XOR<Prisma.SessionInterestCreateWithoutSessionInput, Prisma.SessionInterestUncheckedCreateWithoutSessionInput> | Prisma.SessionInterestCreateWithoutSessionInput[] | Prisma.SessionInterestUncheckedCreateWithoutSessionInput[];
    connectOrCreate?: Prisma.SessionInterestCreateOrConnectWithoutSessionInput | Prisma.SessionInterestCreateOrConnectWithoutSessionInput[];
    createMany?: Prisma.SessionInterestCreateManySessionInputEnvelope;
    connect?: Prisma.SessionInterestWhereUniqueInput | Prisma.SessionInterestWhereUniqueInput[];
};
export type SessionInterestUncheckedCreateNestedManyWithoutSessionInput = {
    create?: Prisma.XOR<Prisma.SessionInterestCreateWithoutSessionInput, Prisma.SessionInterestUncheckedCreateWithoutSessionInput> | Prisma.SessionInterestCreateWithoutSessionInput[] | Prisma.SessionInterestUncheckedCreateWithoutSessionInput[];
    connectOrCreate?: Prisma.SessionInterestCreateOrConnectWithoutSessionInput | Prisma.SessionInterestCreateOrConnectWithoutSessionInput[];
    createMany?: Prisma.SessionInterestCreateManySessionInputEnvelope;
    connect?: Prisma.SessionInterestWhereUniqueInput | Prisma.SessionInterestWhereUniqueInput[];
};
export type SessionInterestUpdateManyWithoutSessionNestedInput = {
    create?: Prisma.XOR<Prisma.SessionInterestCreateWithoutSessionInput, Prisma.SessionInterestUncheckedCreateWithoutSessionInput> | Prisma.SessionInterestCreateWithoutSessionInput[] | Prisma.SessionInterestUncheckedCreateWithoutSessionInput[];
    connectOrCreate?: Prisma.SessionInterestCreateOrConnectWithoutSessionInput | Prisma.SessionInterestCreateOrConnectWithoutSessionInput[];
    upsert?: Prisma.SessionInterestUpsertWithWhereUniqueWithoutSessionInput | Prisma.SessionInterestUpsertWithWhereUniqueWithoutSessionInput[];
    createMany?: Prisma.SessionInterestCreateManySessionInputEnvelope;
    set?: Prisma.SessionInterestWhereUniqueInput | Prisma.SessionInterestWhereUniqueInput[];
    disconnect?: Prisma.SessionInterestWhereUniqueInput | Prisma.SessionInterestWhereUniqueInput[];
    delete?: Prisma.SessionInterestWhereUniqueInput | Prisma.SessionInterestWhereUniqueInput[];
    connect?: Prisma.SessionInterestWhereUniqueInput | Prisma.SessionInterestWhereUniqueInput[];
    update?: Prisma.SessionInterestUpdateWithWhereUniqueWithoutSessionInput | Prisma.SessionInterestUpdateWithWhereUniqueWithoutSessionInput[];
    updateMany?: Prisma.SessionInterestUpdateManyWithWhereWithoutSessionInput | Prisma.SessionInterestUpdateManyWithWhereWithoutSessionInput[];
    deleteMany?: Prisma.SessionInterestScalarWhereInput | Prisma.SessionInterestScalarWhereInput[];
};
export type SessionInterestUncheckedUpdateManyWithoutSessionNestedInput = {
    create?: Prisma.XOR<Prisma.SessionInterestCreateWithoutSessionInput, Prisma.SessionInterestUncheckedCreateWithoutSessionInput> | Prisma.SessionInterestCreateWithoutSessionInput[] | Prisma.SessionInterestUncheckedCreateWithoutSessionInput[];
    connectOrCreate?: Prisma.SessionInterestCreateOrConnectWithoutSessionInput | Prisma.SessionInterestCreateOrConnectWithoutSessionInput[];
    upsert?: Prisma.SessionInterestUpsertWithWhereUniqueWithoutSessionInput | Prisma.SessionInterestUpsertWithWhereUniqueWithoutSessionInput[];
    createMany?: Prisma.SessionInterestCreateManySessionInputEnvelope;
    set?: Prisma.SessionInterestWhereUniqueInput | Prisma.SessionInterestWhereUniqueInput[];
    disconnect?: Prisma.SessionInterestWhereUniqueInput | Prisma.SessionInterestWhereUniqueInput[];
    delete?: Prisma.SessionInterestWhereUniqueInput | Prisma.SessionInterestWhereUniqueInput[];
    connect?: Prisma.SessionInterestWhereUniqueInput | Prisma.SessionInterestWhereUniqueInput[];
    update?: Prisma.SessionInterestUpdateWithWhereUniqueWithoutSessionInput | Prisma.SessionInterestUpdateWithWhereUniqueWithoutSessionInput[];
    updateMany?: Prisma.SessionInterestUpdateManyWithWhereWithoutSessionInput | Prisma.SessionInterestUpdateManyWithWhereWithoutSessionInput[];
    deleteMany?: Prisma.SessionInterestScalarWhereInput | Prisma.SessionInterestScalarWhereInput[];
};
export type SessionInterestCreateNestedManyWithoutInterestInput = {
    create?: Prisma.XOR<Prisma.SessionInterestCreateWithoutInterestInput, Prisma.SessionInterestUncheckedCreateWithoutInterestInput> | Prisma.SessionInterestCreateWithoutInterestInput[] | Prisma.SessionInterestUncheckedCreateWithoutInterestInput[];
    connectOrCreate?: Prisma.SessionInterestCreateOrConnectWithoutInterestInput | Prisma.SessionInterestCreateOrConnectWithoutInterestInput[];
    createMany?: Prisma.SessionInterestCreateManyInterestInputEnvelope;
    connect?: Prisma.SessionInterestWhereUniqueInput | Prisma.SessionInterestWhereUniqueInput[];
};
export type SessionInterestUncheckedCreateNestedManyWithoutInterestInput = {
    create?: Prisma.XOR<Prisma.SessionInterestCreateWithoutInterestInput, Prisma.SessionInterestUncheckedCreateWithoutInterestInput> | Prisma.SessionInterestCreateWithoutInterestInput[] | Prisma.SessionInterestUncheckedCreateWithoutInterestInput[];
    connectOrCreate?: Prisma.SessionInterestCreateOrConnectWithoutInterestInput | Prisma.SessionInterestCreateOrConnectWithoutInterestInput[];
    createMany?: Prisma.SessionInterestCreateManyInterestInputEnvelope;
    connect?: Prisma.SessionInterestWhereUniqueInput | Prisma.SessionInterestWhereUniqueInput[];
};
export type SessionInterestUpdateManyWithoutInterestNestedInput = {
    create?: Prisma.XOR<Prisma.SessionInterestCreateWithoutInterestInput, Prisma.SessionInterestUncheckedCreateWithoutInterestInput> | Prisma.SessionInterestCreateWithoutInterestInput[] | Prisma.SessionInterestUncheckedCreateWithoutInterestInput[];
    connectOrCreate?: Prisma.SessionInterestCreateOrConnectWithoutInterestInput | Prisma.SessionInterestCreateOrConnectWithoutInterestInput[];
    upsert?: Prisma.SessionInterestUpsertWithWhereUniqueWithoutInterestInput | Prisma.SessionInterestUpsertWithWhereUniqueWithoutInterestInput[];
    createMany?: Prisma.SessionInterestCreateManyInterestInputEnvelope;
    set?: Prisma.SessionInterestWhereUniqueInput | Prisma.SessionInterestWhereUniqueInput[];
    disconnect?: Prisma.SessionInterestWhereUniqueInput | Prisma.SessionInterestWhereUniqueInput[];
    delete?: Prisma.SessionInterestWhereUniqueInput | Prisma.SessionInterestWhereUniqueInput[];
    connect?: Prisma.SessionInterestWhereUniqueInput | Prisma.SessionInterestWhereUniqueInput[];
    update?: Prisma.SessionInterestUpdateWithWhereUniqueWithoutInterestInput | Prisma.SessionInterestUpdateWithWhereUniqueWithoutInterestInput[];
    updateMany?: Prisma.SessionInterestUpdateManyWithWhereWithoutInterestInput | Prisma.SessionInterestUpdateManyWithWhereWithoutInterestInput[];
    deleteMany?: Prisma.SessionInterestScalarWhereInput | Prisma.SessionInterestScalarWhereInput[];
};
export type SessionInterestUncheckedUpdateManyWithoutInterestNestedInput = {
    create?: Prisma.XOR<Prisma.SessionInterestCreateWithoutInterestInput, Prisma.SessionInterestUncheckedCreateWithoutInterestInput> | Prisma.SessionInterestCreateWithoutInterestInput[] | Prisma.SessionInterestUncheckedCreateWithoutInterestInput[];
    connectOrCreate?: Prisma.SessionInterestCreateOrConnectWithoutInterestInput | Prisma.SessionInterestCreateOrConnectWithoutInterestInput[];
    upsert?: Prisma.SessionInterestUpsertWithWhereUniqueWithoutInterestInput | Prisma.SessionInterestUpsertWithWhereUniqueWithoutInterestInput[];
    createMany?: Prisma.SessionInterestCreateManyInterestInputEnvelope;
    set?: Prisma.SessionInterestWhereUniqueInput | Prisma.SessionInterestWhereUniqueInput[];
    disconnect?: Prisma.SessionInterestWhereUniqueInput | Prisma.SessionInterestWhereUniqueInput[];
    delete?: Prisma.SessionInterestWhereUniqueInput | Prisma.SessionInterestWhereUniqueInput[];
    connect?: Prisma.SessionInterestWhereUniqueInput | Prisma.SessionInterestWhereUniqueInput[];
    update?: Prisma.SessionInterestUpdateWithWhereUniqueWithoutInterestInput | Prisma.SessionInterestUpdateWithWhereUniqueWithoutInterestInput[];
    updateMany?: Prisma.SessionInterestUpdateManyWithWhereWithoutInterestInput | Prisma.SessionInterestUpdateManyWithWhereWithoutInterestInput[];
    deleteMany?: Prisma.SessionInterestScalarWhereInput | Prisma.SessionInterestScalarWhereInput[];
};
export type SessionInterestCreateWithoutSessionInput = {
    id?: string;
    createdAt?: Date | string;
    interest: Prisma.InterestCreateNestedOneWithoutSessionsInput;
};
export type SessionInterestUncheckedCreateWithoutSessionInput = {
    id?: string;
    interestId: string;
    createdAt?: Date | string;
};
export type SessionInterestCreateOrConnectWithoutSessionInput = {
    where: Prisma.SessionInterestWhereUniqueInput;
    create: Prisma.XOR<Prisma.SessionInterestCreateWithoutSessionInput, Prisma.SessionInterestUncheckedCreateWithoutSessionInput>;
};
export type SessionInterestCreateManySessionInputEnvelope = {
    data: Prisma.SessionInterestCreateManySessionInput | Prisma.SessionInterestCreateManySessionInput[];
    skipDuplicates?: boolean;
};
export type SessionInterestUpsertWithWhereUniqueWithoutSessionInput = {
    where: Prisma.SessionInterestWhereUniqueInput;
    update: Prisma.XOR<Prisma.SessionInterestUpdateWithoutSessionInput, Prisma.SessionInterestUncheckedUpdateWithoutSessionInput>;
    create: Prisma.XOR<Prisma.SessionInterestCreateWithoutSessionInput, Prisma.SessionInterestUncheckedCreateWithoutSessionInput>;
};
export type SessionInterestUpdateWithWhereUniqueWithoutSessionInput = {
    where: Prisma.SessionInterestWhereUniqueInput;
    data: Prisma.XOR<Prisma.SessionInterestUpdateWithoutSessionInput, Prisma.SessionInterestUncheckedUpdateWithoutSessionInput>;
};
export type SessionInterestUpdateManyWithWhereWithoutSessionInput = {
    where: Prisma.SessionInterestScalarWhereInput;
    data: Prisma.XOR<Prisma.SessionInterestUpdateManyMutationInput, Prisma.SessionInterestUncheckedUpdateManyWithoutSessionInput>;
};
export type SessionInterestScalarWhereInput = {
    AND?: Prisma.SessionInterestScalarWhereInput | Prisma.SessionInterestScalarWhereInput[];
    OR?: Prisma.SessionInterestScalarWhereInput[];
    NOT?: Prisma.SessionInterestScalarWhereInput | Prisma.SessionInterestScalarWhereInput[];
    id?: Prisma.StringFilter<"SessionInterest"> | string;
    sessionId?: Prisma.StringFilter<"SessionInterest"> | string;
    interestId?: Prisma.StringFilter<"SessionInterest"> | string;
    createdAt?: Prisma.DateTimeFilter<"SessionInterest"> | Date | string;
};
export type SessionInterestCreateWithoutInterestInput = {
    id?: string;
    createdAt?: Date | string;
    session: Prisma.GuestSessionCreateNestedOneWithoutInterestsInput;
};
export type SessionInterestUncheckedCreateWithoutInterestInput = {
    id?: string;
    sessionId: string;
    createdAt?: Date | string;
};
export type SessionInterestCreateOrConnectWithoutInterestInput = {
    where: Prisma.SessionInterestWhereUniqueInput;
    create: Prisma.XOR<Prisma.SessionInterestCreateWithoutInterestInput, Prisma.SessionInterestUncheckedCreateWithoutInterestInput>;
};
export type SessionInterestCreateManyInterestInputEnvelope = {
    data: Prisma.SessionInterestCreateManyInterestInput | Prisma.SessionInterestCreateManyInterestInput[];
    skipDuplicates?: boolean;
};
export type SessionInterestUpsertWithWhereUniqueWithoutInterestInput = {
    where: Prisma.SessionInterestWhereUniqueInput;
    update: Prisma.XOR<Prisma.SessionInterestUpdateWithoutInterestInput, Prisma.SessionInterestUncheckedUpdateWithoutInterestInput>;
    create: Prisma.XOR<Prisma.SessionInterestCreateWithoutInterestInput, Prisma.SessionInterestUncheckedCreateWithoutInterestInput>;
};
export type SessionInterestUpdateWithWhereUniqueWithoutInterestInput = {
    where: Prisma.SessionInterestWhereUniqueInput;
    data: Prisma.XOR<Prisma.SessionInterestUpdateWithoutInterestInput, Prisma.SessionInterestUncheckedUpdateWithoutInterestInput>;
};
export type SessionInterestUpdateManyWithWhereWithoutInterestInput = {
    where: Prisma.SessionInterestScalarWhereInput;
    data: Prisma.XOR<Prisma.SessionInterestUpdateManyMutationInput, Prisma.SessionInterestUncheckedUpdateManyWithoutInterestInput>;
};
export type SessionInterestCreateManySessionInput = {
    id?: string;
    interestId: string;
    createdAt?: Date | string;
};
export type SessionInterestUpdateWithoutSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    interest?: Prisma.InterestUpdateOneRequiredWithoutSessionsNestedInput;
};
export type SessionInterestUncheckedUpdateWithoutSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    interestId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SessionInterestUncheckedUpdateManyWithoutSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    interestId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SessionInterestCreateManyInterestInput = {
    id?: string;
    sessionId: string;
    createdAt?: Date | string;
};
export type SessionInterestUpdateWithoutInterestInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    session?: Prisma.GuestSessionUpdateOneRequiredWithoutInterestsNestedInput;
};
export type SessionInterestUncheckedUpdateWithoutInterestInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    sessionId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SessionInterestUncheckedUpdateManyWithoutInterestInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    sessionId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SessionInterestSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    sessionId?: boolean;
    interestId?: boolean;
    createdAt?: boolean;
    session?: boolean | Prisma.GuestSessionDefaultArgs<ExtArgs>;
    interest?: boolean | Prisma.InterestDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["sessionInterest"]>;
export type SessionInterestSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    sessionId?: boolean;
    interestId?: boolean;
    createdAt?: boolean;
    session?: boolean | Prisma.GuestSessionDefaultArgs<ExtArgs>;
    interest?: boolean | Prisma.InterestDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["sessionInterest"]>;
export type SessionInterestSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    sessionId?: boolean;
    interestId?: boolean;
    createdAt?: boolean;
    session?: boolean | Prisma.GuestSessionDefaultArgs<ExtArgs>;
    interest?: boolean | Prisma.InterestDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["sessionInterest"]>;
export type SessionInterestSelectScalar = {
    id?: boolean;
    sessionId?: boolean;
    interestId?: boolean;
    createdAt?: boolean;
};
export type SessionInterestOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "sessionId" | "interestId" | "createdAt", ExtArgs["result"]["sessionInterest"]>;
export type SessionInterestInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session?: boolean | Prisma.GuestSessionDefaultArgs<ExtArgs>;
    interest?: boolean | Prisma.InterestDefaultArgs<ExtArgs>;
};
export type SessionInterestIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session?: boolean | Prisma.GuestSessionDefaultArgs<ExtArgs>;
    interest?: boolean | Prisma.InterestDefaultArgs<ExtArgs>;
};
export type SessionInterestIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    session?: boolean | Prisma.GuestSessionDefaultArgs<ExtArgs>;
    interest?: boolean | Prisma.InterestDefaultArgs<ExtArgs>;
};
export type $SessionInterestPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SessionInterest";
    objects: {
        session: Prisma.$GuestSessionPayload<ExtArgs>;
        interest: Prisma.$InterestPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        sessionId: string;
        interestId: string;
        createdAt: Date;
    }, ExtArgs["result"]["sessionInterest"]>;
    composites: {};
};
export type SessionInterestGetPayload<S extends boolean | null | undefined | SessionInterestDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SessionInterestPayload, S>;
export type SessionInterestCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SessionInterestFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SessionInterestCountAggregateInputType | true;
};
export interface SessionInterestDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SessionInterest'];
        meta: {
            name: 'SessionInterest';
        };
    };
    findUnique<T extends SessionInterestFindUniqueArgs>(args: Prisma.SelectSubset<T, SessionInterestFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SessionInterestClient<runtime.Types.Result.GetResult<Prisma.$SessionInterestPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SessionInterestFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SessionInterestFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SessionInterestClient<runtime.Types.Result.GetResult<Prisma.$SessionInterestPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SessionInterestFindFirstArgs>(args?: Prisma.SelectSubset<T, SessionInterestFindFirstArgs<ExtArgs>>): Prisma.Prisma__SessionInterestClient<runtime.Types.Result.GetResult<Prisma.$SessionInterestPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SessionInterestFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SessionInterestFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SessionInterestClient<runtime.Types.Result.GetResult<Prisma.$SessionInterestPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SessionInterestFindManyArgs>(args?: Prisma.SelectSubset<T, SessionInterestFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionInterestPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SessionInterestCreateArgs>(args: Prisma.SelectSubset<T, SessionInterestCreateArgs<ExtArgs>>): Prisma.Prisma__SessionInterestClient<runtime.Types.Result.GetResult<Prisma.$SessionInterestPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SessionInterestCreateManyArgs>(args?: Prisma.SelectSubset<T, SessionInterestCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SessionInterestCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SessionInterestCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionInterestPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SessionInterestDeleteArgs>(args: Prisma.SelectSubset<T, SessionInterestDeleteArgs<ExtArgs>>): Prisma.Prisma__SessionInterestClient<runtime.Types.Result.GetResult<Prisma.$SessionInterestPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SessionInterestUpdateArgs>(args: Prisma.SelectSubset<T, SessionInterestUpdateArgs<ExtArgs>>): Prisma.Prisma__SessionInterestClient<runtime.Types.Result.GetResult<Prisma.$SessionInterestPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SessionInterestDeleteManyArgs>(args?: Prisma.SelectSubset<T, SessionInterestDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SessionInterestUpdateManyArgs>(args: Prisma.SelectSubset<T, SessionInterestUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SessionInterestUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SessionInterestUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionInterestPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SessionInterestUpsertArgs>(args: Prisma.SelectSubset<T, SessionInterestUpsertArgs<ExtArgs>>): Prisma.Prisma__SessionInterestClient<runtime.Types.Result.GetResult<Prisma.$SessionInterestPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SessionInterestCountArgs>(args?: Prisma.Subset<T, SessionInterestCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SessionInterestCountAggregateOutputType> : number>;
    aggregate<T extends SessionInterestAggregateArgs>(args: Prisma.Subset<T, SessionInterestAggregateArgs>): Prisma.PrismaPromise<GetSessionInterestAggregateType<T>>;
    groupBy<T extends SessionInterestGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SessionInterestGroupByArgs['orderBy'];
    } : {
        orderBy?: SessionInterestGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SessionInterestGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSessionInterestGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SessionInterestFieldRefs;
}
export interface Prisma__SessionInterestClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    session<T extends Prisma.GuestSessionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.GuestSessionDefaultArgs<ExtArgs>>): Prisma.Prisma__GuestSessionClient<runtime.Types.Result.GetResult<Prisma.$GuestSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    interest<T extends Prisma.InterestDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.InterestDefaultArgs<ExtArgs>>): Prisma.Prisma__InterestClient<runtime.Types.Result.GetResult<Prisma.$InterestPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SessionInterestFieldRefs {
    readonly id: Prisma.FieldRef<"SessionInterest", 'String'>;
    readonly sessionId: Prisma.FieldRef<"SessionInterest", 'String'>;
    readonly interestId: Prisma.FieldRef<"SessionInterest", 'String'>;
    readonly createdAt: Prisma.FieldRef<"SessionInterest", 'DateTime'>;
}
export type SessionInterestFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionInterestSelect<ExtArgs> | null;
    omit?: Prisma.SessionInterestOmit<ExtArgs> | null;
    include?: Prisma.SessionInterestInclude<ExtArgs> | null;
    where: Prisma.SessionInterestWhereUniqueInput;
};
export type SessionInterestFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionInterestSelect<ExtArgs> | null;
    omit?: Prisma.SessionInterestOmit<ExtArgs> | null;
    include?: Prisma.SessionInterestInclude<ExtArgs> | null;
    where: Prisma.SessionInterestWhereUniqueInput;
};
export type SessionInterestFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SessionInterestFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SessionInterestFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SessionInterestCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionInterestSelect<ExtArgs> | null;
    omit?: Prisma.SessionInterestOmit<ExtArgs> | null;
    include?: Prisma.SessionInterestInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SessionInterestCreateInput, Prisma.SessionInterestUncheckedCreateInput>;
};
export type SessionInterestCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SessionInterestCreateManyInput | Prisma.SessionInterestCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SessionInterestCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionInterestSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SessionInterestOmit<ExtArgs> | null;
    data: Prisma.SessionInterestCreateManyInput | Prisma.SessionInterestCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.SessionInterestIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type SessionInterestUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionInterestSelect<ExtArgs> | null;
    omit?: Prisma.SessionInterestOmit<ExtArgs> | null;
    include?: Prisma.SessionInterestInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SessionInterestUpdateInput, Prisma.SessionInterestUncheckedUpdateInput>;
    where: Prisma.SessionInterestWhereUniqueInput;
};
export type SessionInterestUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SessionInterestUpdateManyMutationInput, Prisma.SessionInterestUncheckedUpdateManyInput>;
    where?: Prisma.SessionInterestWhereInput;
    limit?: number;
};
export type SessionInterestUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionInterestSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SessionInterestOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SessionInterestUpdateManyMutationInput, Prisma.SessionInterestUncheckedUpdateManyInput>;
    where?: Prisma.SessionInterestWhereInput;
    limit?: number;
    include?: Prisma.SessionInterestIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type SessionInterestUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionInterestSelect<ExtArgs> | null;
    omit?: Prisma.SessionInterestOmit<ExtArgs> | null;
    include?: Prisma.SessionInterestInclude<ExtArgs> | null;
    where: Prisma.SessionInterestWhereUniqueInput;
    create: Prisma.XOR<Prisma.SessionInterestCreateInput, Prisma.SessionInterestUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SessionInterestUpdateInput, Prisma.SessionInterestUncheckedUpdateInput>;
};
export type SessionInterestDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionInterestSelect<ExtArgs> | null;
    omit?: Prisma.SessionInterestOmit<ExtArgs> | null;
    include?: Prisma.SessionInterestInclude<ExtArgs> | null;
    where: Prisma.SessionInterestWhereUniqueInput;
};
export type SessionInterestDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SessionInterestWhereInput;
    limit?: number;
};
export type SessionInterestDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionInterestSelect<ExtArgs> | null;
    omit?: Prisma.SessionInterestOmit<ExtArgs> | null;
    include?: Prisma.SessionInterestInclude<ExtArgs> | null;
};
