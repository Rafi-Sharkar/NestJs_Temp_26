import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../models";
import { type PrismaClient } from "./class";
export type * from '../models';
export type DMMF = typeof runtime.DMMF;
export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>;
export declare const PrismaClientKnownRequestError: typeof runtime.PrismaClientKnownRequestError;
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export declare const PrismaClientUnknownRequestError: typeof runtime.PrismaClientUnknownRequestError;
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export declare const PrismaClientRustPanicError: typeof runtime.PrismaClientRustPanicError;
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export declare const PrismaClientInitializationError: typeof runtime.PrismaClientInitializationError;
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export declare const PrismaClientValidationError: typeof runtime.PrismaClientValidationError;
export type PrismaClientValidationError = runtime.PrismaClientValidationError;
export declare const sql: typeof runtime.sqltag;
export declare const empty: runtime.Sql;
export declare const join: typeof runtime.join;
export declare const raw: typeof runtime.raw;
export declare const Sql: typeof runtime.Sql;
export type Sql = runtime.Sql;
export declare const Decimal: typeof runtime.Decimal;
export type Decimal = runtime.Decimal;
export type DecimalJsLike = runtime.DecimalJsLike;
export type Extension = runtime.Types.Extensions.UserArgs;
export declare const getExtensionContext: typeof runtime.Extensions.getExtensionContext;
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>;
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>;
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>;
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>;
export type PrismaVersion = {
    client: string;
    engine: string;
};
export declare const prismaVersion: PrismaVersion;
export type Bytes = runtime.Bytes;
export type JsonObject = runtime.JsonObject;
export type JsonArray = runtime.JsonArray;
export type JsonValue = runtime.JsonValue;
export type InputJsonObject = runtime.InputJsonObject;
export type InputJsonArray = runtime.InputJsonArray;
export type InputJsonValue = runtime.InputJsonValue;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: runtime.DbNullClass;
export declare const JsonNull: runtime.JsonNullClass;
export declare const AnyNull: runtime.AnyNullClass;
type SelectAndInclude = {
    select: any;
    include: any;
};
type SelectAndOmit = {
    select: any;
    omit: any;
};
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};
export type Enumerable<T> = T | Array<T>;
export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
};
export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & (T extends SelectAndInclude ? 'Please either choose `select` or `include`.' : T extends SelectAndOmit ? 'Please either choose `select` or `omit`.' : {});
export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & K;
type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
export type XOR<T, U> = T extends object ? U extends object ? (Without<T, U> & U) | (Without<U, T> & T) : U : T;
type IsObject<T extends any> = T extends Array<any> ? False : T extends Date ? False : T extends Uint8Array ? False : T extends BigInt ? False : T extends object ? True : False;
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;
type __Either<O extends object, K extends Key> = Omit<O, K> & {
    [P in K]: Prisma__Pick<O, P & keyof O>;
}[K];
type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;
type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>;
type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
}[strict];
export type Either<O extends object, K extends Key, strict extends Boolean = 1> = O extends unknown ? _Either<O, K, strict> : never;
export type Union = any;
export type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
} & {};
export type IntersectOf<U extends Union> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};
type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;
type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];
export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
} & {};
export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
} & {};
type _Record<K extends keyof any, T> = {
    [P in K]: T;
};
type NoExpand<T> = T extends unknown ? T : never;
export type AtLeast<O extends object, K extends string> = NoExpand<O extends unknown ? (K extends keyof O ? {
    [P in K]: O[P];
} & O : O) | {
    [P in keyof O as P extends K ? P : never]-?: O[P];
} & O : never>;
type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;
export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;
export type Boolean = True | False;
export type True = 1;
export type False = 0;
export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
}[B];
export type Extends<A1 extends any, A2 extends any> = [A1] extends [never] ? 0 : A1 extends A2 ? 1 : 0;
export type Has<U extends Union, U1 extends Union> = Not<Extends<Exclude<U1, U>, U1>>;
export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[B1][B2];
export type Keys<U extends Union> = U extends unknown ? keyof U : never;
export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O ? O[P] : never;
} : never;
type FieldPaths<T, U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>> = IsObject<T> extends True ? U : T;
export type GetHavingFields<T> = {
    [K in keyof T]: Or<Or<Extends<'OR', K>, Extends<'AND', K>>, Extends<'NOT', K>> extends True ? T[K] extends infer TK ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never> : never : {} extends FieldPaths<T[K]> ? never : K;
}[keyof T];
type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>;
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T;
export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;
type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>;
export declare const ModelName: {
    readonly ChatRoom: "ChatRoom";
    readonly ChatParticipant: "ChatParticipant";
    readonly AdminUser: "AdminUser";
    readonly AbuseReport: "AbuseReport";
    readonly ModerationAction: "ModerationAction";
    readonly AdminAuditLog: "AdminAuditLog";
    readonly GuestSession: "GuestSession";
    readonly Interest: "Interest";
    readonly SessionInterest: "SessionInterest";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{
    extArgs: runtime.Types.Extensions.InternalArgs;
}, runtime.Types.Utils.Record<string, any>> {
    returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>;
}
export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
        omit: GlobalOmitOptions;
    };
    meta: {
        modelProps: "chatRoom" | "chatParticipant" | "adminUser" | "abuseReport" | "moderationAction" | "adminAuditLog" | "guestSession" | "interest" | "sessionInterest";
        txIsolationLevel: TransactionIsolationLevel;
    };
    model: {
        ChatRoom: {
            payload: Prisma.$ChatRoomPayload<ExtArgs>;
            fields: Prisma.ChatRoomFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ChatRoomFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatRoomPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ChatRoomFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatRoomPayload>;
                };
                findFirst: {
                    args: Prisma.ChatRoomFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatRoomPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ChatRoomFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatRoomPayload>;
                };
                findMany: {
                    args: Prisma.ChatRoomFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatRoomPayload>[];
                };
                create: {
                    args: Prisma.ChatRoomCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatRoomPayload>;
                };
                createMany: {
                    args: Prisma.ChatRoomCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ChatRoomCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatRoomPayload>[];
                };
                delete: {
                    args: Prisma.ChatRoomDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatRoomPayload>;
                };
                update: {
                    args: Prisma.ChatRoomUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatRoomPayload>;
                };
                deleteMany: {
                    args: Prisma.ChatRoomDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ChatRoomUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ChatRoomUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatRoomPayload>[];
                };
                upsert: {
                    args: Prisma.ChatRoomUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatRoomPayload>;
                };
                aggregate: {
                    args: Prisma.ChatRoomAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateChatRoom>;
                };
                groupBy: {
                    args: Prisma.ChatRoomGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ChatRoomGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ChatRoomCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ChatRoomCountAggregateOutputType> | number;
                };
            };
        };
        ChatParticipant: {
            payload: Prisma.$ChatParticipantPayload<ExtArgs>;
            fields: Prisma.ChatParticipantFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ChatParticipantFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatParticipantPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ChatParticipantFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatParticipantPayload>;
                };
                findFirst: {
                    args: Prisma.ChatParticipantFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatParticipantPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ChatParticipantFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatParticipantPayload>;
                };
                findMany: {
                    args: Prisma.ChatParticipantFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatParticipantPayload>[];
                };
                create: {
                    args: Prisma.ChatParticipantCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatParticipantPayload>;
                };
                createMany: {
                    args: Prisma.ChatParticipantCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ChatParticipantCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatParticipantPayload>[];
                };
                delete: {
                    args: Prisma.ChatParticipantDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatParticipantPayload>;
                };
                update: {
                    args: Prisma.ChatParticipantUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatParticipantPayload>;
                };
                deleteMany: {
                    args: Prisma.ChatParticipantDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ChatParticipantUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ChatParticipantUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatParticipantPayload>[];
                };
                upsert: {
                    args: Prisma.ChatParticipantUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatParticipantPayload>;
                };
                aggregate: {
                    args: Prisma.ChatParticipantAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateChatParticipant>;
                };
                groupBy: {
                    args: Prisma.ChatParticipantGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ChatParticipantGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ChatParticipantCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ChatParticipantCountAggregateOutputType> | number;
                };
            };
        };
        AdminUser: {
            payload: Prisma.$AdminUserPayload<ExtArgs>;
            fields: Prisma.AdminUserFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AdminUserFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminUserPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AdminUserFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminUserPayload>;
                };
                findFirst: {
                    args: Prisma.AdminUserFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminUserPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AdminUserFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminUserPayload>;
                };
                findMany: {
                    args: Prisma.AdminUserFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminUserPayload>[];
                };
                create: {
                    args: Prisma.AdminUserCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminUserPayload>;
                };
                createMany: {
                    args: Prisma.AdminUserCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AdminUserCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminUserPayload>[];
                };
                delete: {
                    args: Prisma.AdminUserDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminUserPayload>;
                };
                update: {
                    args: Prisma.AdminUserUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminUserPayload>;
                };
                deleteMany: {
                    args: Prisma.AdminUserDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AdminUserUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AdminUserUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminUserPayload>[];
                };
                upsert: {
                    args: Prisma.AdminUserUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminUserPayload>;
                };
                aggregate: {
                    args: Prisma.AdminUserAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAdminUser>;
                };
                groupBy: {
                    args: Prisma.AdminUserGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AdminUserGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AdminUserCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AdminUserCountAggregateOutputType> | number;
                };
            };
        };
        AbuseReport: {
            payload: Prisma.$AbuseReportPayload<ExtArgs>;
            fields: Prisma.AbuseReportFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AbuseReportFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AbuseReportPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AbuseReportFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AbuseReportPayload>;
                };
                findFirst: {
                    args: Prisma.AbuseReportFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AbuseReportPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AbuseReportFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AbuseReportPayload>;
                };
                findMany: {
                    args: Prisma.AbuseReportFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AbuseReportPayload>[];
                };
                create: {
                    args: Prisma.AbuseReportCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AbuseReportPayload>;
                };
                createMany: {
                    args: Prisma.AbuseReportCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AbuseReportCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AbuseReportPayload>[];
                };
                delete: {
                    args: Prisma.AbuseReportDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AbuseReportPayload>;
                };
                update: {
                    args: Prisma.AbuseReportUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AbuseReportPayload>;
                };
                deleteMany: {
                    args: Prisma.AbuseReportDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AbuseReportUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AbuseReportUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AbuseReportPayload>[];
                };
                upsert: {
                    args: Prisma.AbuseReportUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AbuseReportPayload>;
                };
                aggregate: {
                    args: Prisma.AbuseReportAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAbuseReport>;
                };
                groupBy: {
                    args: Prisma.AbuseReportGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AbuseReportGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AbuseReportCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AbuseReportCountAggregateOutputType> | number;
                };
            };
        };
        ModerationAction: {
            payload: Prisma.$ModerationActionPayload<ExtArgs>;
            fields: Prisma.ModerationActionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ModerationActionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ModerationActionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ModerationActionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ModerationActionPayload>;
                };
                findFirst: {
                    args: Prisma.ModerationActionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ModerationActionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ModerationActionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ModerationActionPayload>;
                };
                findMany: {
                    args: Prisma.ModerationActionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ModerationActionPayload>[];
                };
                create: {
                    args: Prisma.ModerationActionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ModerationActionPayload>;
                };
                createMany: {
                    args: Prisma.ModerationActionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ModerationActionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ModerationActionPayload>[];
                };
                delete: {
                    args: Prisma.ModerationActionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ModerationActionPayload>;
                };
                update: {
                    args: Prisma.ModerationActionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ModerationActionPayload>;
                };
                deleteMany: {
                    args: Prisma.ModerationActionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ModerationActionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ModerationActionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ModerationActionPayload>[];
                };
                upsert: {
                    args: Prisma.ModerationActionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ModerationActionPayload>;
                };
                aggregate: {
                    args: Prisma.ModerationActionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateModerationAction>;
                };
                groupBy: {
                    args: Prisma.ModerationActionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ModerationActionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ModerationActionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ModerationActionCountAggregateOutputType> | number;
                };
            };
        };
        AdminAuditLog: {
            payload: Prisma.$AdminAuditLogPayload<ExtArgs>;
            fields: Prisma.AdminAuditLogFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AdminAuditLogFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminAuditLogPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AdminAuditLogFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminAuditLogPayload>;
                };
                findFirst: {
                    args: Prisma.AdminAuditLogFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminAuditLogPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AdminAuditLogFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminAuditLogPayload>;
                };
                findMany: {
                    args: Prisma.AdminAuditLogFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminAuditLogPayload>[];
                };
                create: {
                    args: Prisma.AdminAuditLogCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminAuditLogPayload>;
                };
                createMany: {
                    args: Prisma.AdminAuditLogCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AdminAuditLogCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminAuditLogPayload>[];
                };
                delete: {
                    args: Prisma.AdminAuditLogDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminAuditLogPayload>;
                };
                update: {
                    args: Prisma.AdminAuditLogUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminAuditLogPayload>;
                };
                deleteMany: {
                    args: Prisma.AdminAuditLogDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AdminAuditLogUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AdminAuditLogUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminAuditLogPayload>[];
                };
                upsert: {
                    args: Prisma.AdminAuditLogUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AdminAuditLogPayload>;
                };
                aggregate: {
                    args: Prisma.AdminAuditLogAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAdminAuditLog>;
                };
                groupBy: {
                    args: Prisma.AdminAuditLogGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AdminAuditLogGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AdminAuditLogCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AdminAuditLogCountAggregateOutputType> | number;
                };
            };
        };
        GuestSession: {
            payload: Prisma.$GuestSessionPayload<ExtArgs>;
            fields: Prisma.GuestSessionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.GuestSessionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GuestSessionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.GuestSessionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GuestSessionPayload>;
                };
                findFirst: {
                    args: Prisma.GuestSessionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GuestSessionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.GuestSessionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GuestSessionPayload>;
                };
                findMany: {
                    args: Prisma.GuestSessionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GuestSessionPayload>[];
                };
                create: {
                    args: Prisma.GuestSessionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GuestSessionPayload>;
                };
                createMany: {
                    args: Prisma.GuestSessionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.GuestSessionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GuestSessionPayload>[];
                };
                delete: {
                    args: Prisma.GuestSessionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GuestSessionPayload>;
                };
                update: {
                    args: Prisma.GuestSessionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GuestSessionPayload>;
                };
                deleteMany: {
                    args: Prisma.GuestSessionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.GuestSessionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.GuestSessionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GuestSessionPayload>[];
                };
                upsert: {
                    args: Prisma.GuestSessionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GuestSessionPayload>;
                };
                aggregate: {
                    args: Prisma.GuestSessionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateGuestSession>;
                };
                groupBy: {
                    args: Prisma.GuestSessionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.GuestSessionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.GuestSessionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.GuestSessionCountAggregateOutputType> | number;
                };
            };
        };
        Interest: {
            payload: Prisma.$InterestPayload<ExtArgs>;
            fields: Prisma.InterestFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.InterestFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InterestPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.InterestFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InterestPayload>;
                };
                findFirst: {
                    args: Prisma.InterestFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InterestPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.InterestFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InterestPayload>;
                };
                findMany: {
                    args: Prisma.InterestFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InterestPayload>[];
                };
                create: {
                    args: Prisma.InterestCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InterestPayload>;
                };
                createMany: {
                    args: Prisma.InterestCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.InterestCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InterestPayload>[];
                };
                delete: {
                    args: Prisma.InterestDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InterestPayload>;
                };
                update: {
                    args: Prisma.InterestUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InterestPayload>;
                };
                deleteMany: {
                    args: Prisma.InterestDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.InterestUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.InterestUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InterestPayload>[];
                };
                upsert: {
                    args: Prisma.InterestUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InterestPayload>;
                };
                aggregate: {
                    args: Prisma.InterestAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateInterest>;
                };
                groupBy: {
                    args: Prisma.InterestGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.InterestGroupByOutputType>[];
                };
                count: {
                    args: Prisma.InterestCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.InterestCountAggregateOutputType> | number;
                };
            };
        };
        SessionInterest: {
            payload: Prisma.$SessionInterestPayload<ExtArgs>;
            fields: Prisma.SessionInterestFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.SessionInterestFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionInterestPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.SessionInterestFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionInterestPayload>;
                };
                findFirst: {
                    args: Prisma.SessionInterestFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionInterestPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.SessionInterestFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionInterestPayload>;
                };
                findMany: {
                    args: Prisma.SessionInterestFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionInterestPayload>[];
                };
                create: {
                    args: Prisma.SessionInterestCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionInterestPayload>;
                };
                createMany: {
                    args: Prisma.SessionInterestCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.SessionInterestCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionInterestPayload>[];
                };
                delete: {
                    args: Prisma.SessionInterestDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionInterestPayload>;
                };
                update: {
                    args: Prisma.SessionInterestUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionInterestPayload>;
                };
                deleteMany: {
                    args: Prisma.SessionInterestDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.SessionInterestUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.SessionInterestUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionInterestPayload>[];
                };
                upsert: {
                    args: Prisma.SessionInterestUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessionInterestPayload>;
                };
                aggregate: {
                    args: Prisma.SessionInterestAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSessionInterest>;
                };
                groupBy: {
                    args: Prisma.SessionInterestGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SessionInterestGroupByOutputType>[];
                };
                count: {
                    args: Prisma.SessionInterestCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SessionInterestCountAggregateOutputType> | number;
                };
            };
        };
    };
} & {
    other: {
        payload: any;
        operations: {
            $executeRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $executeRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
            $queryRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $queryRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
        };
    };
};
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const ChatRoomScalarFieldEnum: {
    readonly id: "id";
    readonly status: "status";
    readonly endReason: "endReason";
    readonly language: "language";
    readonly createdAt: "createdAt";
    readonly endedAt: "endedAt";
    readonly expiresAt: "expiresAt";
};
export type ChatRoomScalarFieldEnum = (typeof ChatRoomScalarFieldEnum)[keyof typeof ChatRoomScalarFieldEnum];
export declare const ChatParticipantScalarFieldEnum: {
    readonly id: "id";
    readonly roomId: "roomId";
    readonly sessionId: "sessionId";
    readonly role: "role";
    readonly joinedAt: "joinedAt";
    readonly leftAt: "leftAt";
};
export type ChatParticipantScalarFieldEnum = (typeof ChatParticipantScalarFieldEnum)[keyof typeof ChatParticipantScalarFieldEnum];
export declare const AdminUserScalarFieldEnum: {
    readonly id: "id";
    readonly email: "email";
    readonly passwordHash: "passwordHash";
    readonly role: "role";
    readonly mfaEnabled: "mfaEnabled";
    readonly mfaSecretEnc: "mfaSecretEnc";
    readonly isActive: "isActive";
    readonly lastLoginAt: "lastLoginAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type AdminUserScalarFieldEnum = (typeof AdminUserScalarFieldEnum)[keyof typeof AdminUserScalarFieldEnum];
export declare const AbuseReportScalarFieldEnum: {
    readonly id: "id";
    readonly reporterSessionId: "reporterSessionId";
    readonly reportedSessionId: "reportedSessionId";
    readonly roomId: "roomId";
    readonly reviewedByAdminId: "reviewedByAdminId";
    readonly reason: "reason";
    readonly description: "description";
    readonly status: "status";
    readonly createdAt: "createdAt";
    readonly reviewedAt: "reviewedAt";
};
export type AbuseReportScalarFieldEnum = (typeof AbuseReportScalarFieldEnum)[keyof typeof AbuseReportScalarFieldEnum];
export declare const ModerationActionScalarFieldEnum: {
    readonly id: "id";
    readonly targetSessionId: "targetSessionId";
    readonly adminId: "adminId";
    readonly action: "action";
    readonly reason: "reason";
    readonly expiresAt: "expiresAt";
    readonly createdAt: "createdAt";
};
export type ModerationActionScalarFieldEnum = (typeof ModerationActionScalarFieldEnum)[keyof typeof ModerationActionScalarFieldEnum];
export declare const AdminAuditLogScalarFieldEnum: {
    readonly id: "id";
    readonly adminId: "adminId";
    readonly action: "action";
    readonly targetType: "targetType";
    readonly targetId: "targetId";
    readonly metadata: "metadata";
    readonly createdAt: "createdAt";
};
export type AdminAuditLogScalarFieldEnum = (typeof AdminAuditLogScalarFieldEnum)[keyof typeof AdminAuditLogScalarFieldEnum];
export declare const GuestSessionScalarFieldEnum: {
    readonly id: "id";
    readonly tokenHash: "tokenHash";
    readonly status: "status";
    readonly displayName: "displayName";
    readonly countryCode: "countryCode";
    readonly preferredLanguage: "preferredLanguage";
    readonly ageGateAcceptedAt: "ageGateAcceptedAt";
    readonly createdIpHash: "createdIpHash";
    readonly metadata: "metadata";
    readonly lastSeenAt: "lastSeenAt";
    readonly expiresAt: "expiresAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type GuestSessionScalarFieldEnum = (typeof GuestSessionScalarFieldEnum)[keyof typeof GuestSessionScalarFieldEnum];
export declare const InterestScalarFieldEnum: {
    readonly id: "id";
    readonly slug: "slug";
    readonly label: "label";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type InterestScalarFieldEnum = (typeof InterestScalarFieldEnum)[keyof typeof InterestScalarFieldEnum];
export declare const SessionInterestScalarFieldEnum: {
    readonly id: "id";
    readonly sessionId: "sessionId";
    readonly interestId: "interestId";
    readonly createdAt: "createdAt";
};
export type SessionInterestScalarFieldEnum = (typeof SessionInterestScalarFieldEnum)[keyof typeof SessionInterestScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const NullableJsonNullValueInput: {
    readonly DbNull: runtime.DbNullClass;
    readonly JsonNull: runtime.JsonNullClass;
};
export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export declare const JsonNullValueFilter: {
    readonly DbNull: runtime.DbNullClass;
    readonly JsonNull: runtime.JsonNullClass;
    readonly AnyNull: runtime.AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>;
export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>;
export type EnumChatRoomStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ChatRoomStatus'>;
export type ListEnumChatRoomStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ChatRoomStatus[]'>;
export type EnumChatRoomEndReasonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ChatRoomEndReason'>;
export type ListEnumChatRoomEndReasonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ChatRoomEndReason[]'>;
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>;
export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>;
export type EnumChatParticipantRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ChatParticipantRole'>;
export type ListEnumChatParticipantRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ChatParticipantRole[]'>;
export type EnumAdminRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AdminRole'>;
export type ListEnumAdminRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AdminRole[]'>;
export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>;
export type EnumAbuseReportReasonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AbuseReportReason'>;
export type ListEnumAbuseReportReasonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AbuseReportReason[]'>;
export type EnumAbuseReportStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AbuseReportStatus'>;
export type ListEnumAbuseReportStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AbuseReportStatus[]'>;
export type EnumModerationActionTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ModerationActionType'>;
export type ListEnumModerationActionTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ModerationActionType[]'>;
export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>;
export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>;
export type EnumGuestSessionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'GuestSessionStatus'>;
export type ListEnumGuestSessionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'GuestSessionStatus[]'>;
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>;
export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>;
export type BatchPayload = {
    count: number;
};
export declare const defineExtension: runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>;
export type DefaultPrismaClient = PrismaClient;
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal';
export type PrismaClientOptions = ({
    adapter: runtime.SqlDriverAdapterFactory;
    accelerateUrl?: never;
} | {
    accelerateUrl: string;
    adapter?: never;
}) & {
    errorFormat?: ErrorFormat;
    log?: (LogLevel | LogDefinition)[];
    transactionOptions?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: TransactionIsolationLevel;
    };
    omit?: GlobalOmitConfig;
    comments?: runtime.SqlCommenterPlugin[];
    queryPlanCacheMaxSize?: number;
};
export type GlobalOmitConfig = {
    chatRoom?: Prisma.ChatRoomOmit;
    chatParticipant?: Prisma.ChatParticipantOmit;
    adminUser?: Prisma.AdminUserOmit;
    abuseReport?: Prisma.AbuseReportOmit;
    moderationAction?: Prisma.ModerationActionOmit;
    adminAuditLog?: Prisma.AdminAuditLogOmit;
    guestSession?: Prisma.GuestSessionOmit;
    interest?: Prisma.InterestOmit;
    sessionInterest?: Prisma.SessionInterestOmit;
};
export type LogLevel = 'info' | 'query' | 'warn' | 'error';
export type LogDefinition = {
    level: LogLevel;
    emit: 'stdout' | 'event';
};
export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;
export type GetLogType<T> = CheckIsLogLevel<T extends LogDefinition ? T['level'] : T>;
export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition> ? GetLogType<T[number]> : never;
export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
};
export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
};
export type PrismaAction = 'findUnique' | 'findUniqueOrThrow' | 'findMany' | 'findFirst' | 'findFirstOrThrow' | 'create' | 'createMany' | 'createManyAndReturn' | 'update' | 'updateMany' | 'updateManyAndReturn' | 'upsert' | 'delete' | 'deleteMany' | 'executeRaw' | 'queryRaw' | 'aggregate' | 'count' | 'runCommandRaw' | 'findRaw' | 'groupBy';
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>;
