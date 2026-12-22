export declare const ContactEmailTemplate: {
    contactAdmin: (payload: any) => string;
    contactUser: (payload: any) => string;
    adminReply: (payload: {
        firstName: string;
        lastName: string;
        content: string;
    }) => string;
};
