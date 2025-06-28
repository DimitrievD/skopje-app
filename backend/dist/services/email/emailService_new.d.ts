export interface EmailOptions {
    to: string;
    subject: string;
    html: string;
    text?: string;
}
export declare class EmailService {
    private static transporter;
    /**
     * Initialize email transporter
     */
    static initialize(): void;
    /**
     * Create test account for development
     */
    private static createTestAccount;
    /**
     * Send email
     */
    static sendEmail(options: EmailOptions): Promise<void>;
    /**
     * Send email verification email
     */
    static sendEmailVerification(email: string, token: string, firstName?: string): Promise<void>;
    /**
     * Send password reset email
     */
    static sendPasswordReset(email: string, token: string, firstName?: string): Promise<void>;
    /**
     * Send welcome email after successful verification
     */
    static sendWelcomeEmail(email: string, firstName?: string): Promise<void>;
}
//# sourceMappingURL=emailService_new.d.ts.map