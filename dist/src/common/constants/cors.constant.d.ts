export declare const ALLOWED_ORIGINS: string[];
export declare const CORS_METHODS: string[];
export declare const CORS_HEADERS: string[];
export declare const isOriginAllowed: (origin: string | undefined) => boolean;
export declare const WEBSOCKET_CORS_CONFIG: {
    origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean | string) => void) => void;
    credentials: boolean;
    methods: string[];
};
