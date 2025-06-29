import nodemailer from 'nodemailer';

export interface EmailOptions {
    to: string;
    subject: string;
    html: string;
    text?: string;
}

export class EmailService {
    private static transporter: nodemailer.Transporter;

    /**
     * Initialize email transporter
     */    static initialize() {        // Use real SMTP configuration if credentials are provided and not using placeholder
        if (process.env.SMTP_USER && process.env.SMTP_PASS && process.env.SMTP_PASS !== 'REPLACE_WITH_NEW_APP_PASSWORD') {
            console.log('📧 Using real SMTP configuration for email sending');
            
            // Special configuration for Gmail
            const isGmail = (process.env.SMTP_HOST || '').includes('gmail.com');
            
            this.transporter = nodemailer.createTransport({
                host: process.env.SMTP_HOST || 'smtp.gmail.com',
                port: parseInt(process.env.SMTP_PORT || '587'),
                secure: false, // true for 465, false for other ports
                auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS
                },
                // Additional options for Gmail
                ...(isGmail && {
                    requireTLS: true,
                    tls: {
                        rejectUnauthorized: false
                    }
                })
            });
        } else {
            // Development: Use Ethereal Email for testing
            console.log('📧 Using Ethereal Email for testing (no real emails sent)');
            this.createTestAccount();
        }
    }

    /**
     * Create test account for development
     */
    private static async createTestAccount() {
        try {
            const testAccount = await nodemailer.createTestAccount();
            
            this.transporter = nodemailer.createTransport({
                host: 'smtp.ethereal.email',
                port: 587,
                secure: false,
                auth: {
                    user: testAccount.user,
                    pass: testAccount.pass
                }
            });

            console.log('📧 Test email account created:');
            console.log('   User:', testAccount.user);
            console.log('   Pass:', testAccount.pass);
        } catch (error) {
            console.error('Failed to create test email account:', error);
            // Fallback to a simpler configuration
            this.transporter = nodemailer.createTransport({
                host: 'localhost',
                port: 1025,
                secure: false,
                ignoreTLS: true
            });
        }
    }

    /**
     * Send email
     */
    static async sendEmail(options: EmailOptions): Promise<void> {
        try {
            if (!this.transporter) {
                this.initialize();
            }

            const info = await this.transporter.sendMail({
                from: `"YourSkopje" <${process.env.FROM_EMAIL || 'noreply@yourskopje.com'}>`,
                to: options.to,
                subject: options.subject,
                text: options.text,
                html: options.html
            });

            if (process.env.NODE_ENV !== 'production') {
                console.log('📧 Email sent:', info.messageId);
                console.log('📧 Preview URL:', nodemailer.getTestMessageUrl(info));
            }        } catch (error: any) {
            console.error('Failed to send email:', error);
            
            // Provide specific guidance for Gmail authentication errors
            if (error.code === 'EAUTH' && error.response?.includes('Username and Password not accepted')) {
                console.error('🚨 Gmail Authentication Error:');
                console.error('   This usually means you need to use an App Password instead of your regular Gmail password.');
                console.error('   Steps to fix:');
                console.error('   1. Enable 2-Factor Authentication on your Google Account');
                console.error('   2. Go to https://myaccount.google.com/apppasswords');
                console.error('   3. Generate a new App Password for "Mail"');
                console.error('   4. Update SMTP_PASS in your .env file with the new App Password');
                throw new Error('Gmail authentication failed. Please use an App Password instead of your regular password.');
            }
            
            throw new Error('Failed to send email');
        }
    }

    /**
     * Send email verification email
     */
    static async sendEmailVerification(email: string, token: string, firstName?: string): Promise<void> {
        const verificationUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/verify-email?token=${token}`;
        
        const html = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Verify Your Email - YourSkopje</title>
            <style>
                body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 0; background-color: #f8f9fa; }
                .container { max-width: 600px; margin: 0 auto; background-color: white; }
                .header { background: linear-gradient(135deg, #D72323, #ff6b6b); padding: 40px 20px; text-align: center; }
                .header h1 { color: white; margin: 0; font-size: 28px; }
                .content { padding: 40px 20px; }
                .button { display: inline-block; padding: 15px 30px; background: linear-gradient(135deg, #D72323, #ff6b6b); color: white; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 20px 0; }
                .footer { padding: 20px; text-align: center; color: #666; font-size: 14px; border-top: 1px solid #eee; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>Welcome to YourSkopje!</h1>
                </div>
                <div class="content">
                    <h2>Hi${firstName ? ` ${firstName}` : ''}! 👋</h2>
                    <p>Thank you for joining YourSkopje! We're excited to have you as part of our community.</p>
                    <p>To complete your registration and start exploring everything Skopje has to offer, please verify your email address by clicking the button below:</p>
                    <p style="text-align: center;">
                        <a href="${verificationUrl}" class="button">Verify Email Address</a>
                    </p>
                    <p>If the button doesn't work, you can copy and paste this link into your browser:</p>
                    <p style="word-break: break-all; color: #666; font-size: 14px;">${verificationUrl}</p>
                    <p><strong>This verification link will expire in 24 hours.</strong></p>
                    <p>If you didn't create an account with YourSkopje, you can safely ignore this email.</p>
                    <p>Best regards,<br>The YourSkopje Team</p>
                </div>
                <div class="footer">
                    <p>YourSkopje - Your Gateway to Skopje</p>
                    <p>This is an automated email. Please do not reply to this message.</p>
                </div>
            </div>
        </body>
        </html>
        `;

        const text = `
        Welcome to YourSkopje!
        
        Hi${firstName ? ` ${firstName}` : ''}! Thank you for joining YourSkopje.
        
        To complete your registration, please verify your email address by visiting:
        ${verificationUrl}
        
        This verification link will expire in 24 hours.
        
        If you didn't create an account with YourSkopje, you can safely ignore this email.
        
        Best regards,
        The YourSkopje Team
        `;

        await this.sendEmail({
            to: email,
            subject: 'Verify Your Email - YourSkopje',
            html,
            text
        });
    }

    /**
     * Send password reset email
     */
    static async sendPasswordReset(email: string, token: string, firstName?: string): Promise<void> {
        const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/reset-password?token=${token}`;
        
        const html = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Reset Your Password - YourSkopje</title>
            <style>
                body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 0; background-color: #f8f9fa; }
                .container { max-width: 600px; margin: 0 auto; background-color: white; }
                .header { background: linear-gradient(135deg, #D72323, #ff6b6b); padding: 40px 20px; text-align: center; }
                .header h1 { color: white; margin: 0; font-size: 28px; }
                .content { padding: 40px 20px; }
                .button { display: inline-block; padding: 15px 30px; background: linear-gradient(135deg, #D72323, #ff6b6b); color: white; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 20px 0; }
                .footer { padding: 20px; text-align: center; color: #666; font-size: 14px; border-top: 1px solid #eee; }
                .warning { background-color: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin: 20px 0; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>Password Reset Request</h1>
                </div>
                <div class="content">
                    <h2>Hi${firstName ? ` ${firstName}` : ''}! 🔐</h2>
                    <p>We received a request to reset your password for your YourSkopje account.</p>
                    <p>Click the button below to create a new password:</p>
                    <p style="text-align: center;">
                        <a href="${resetUrl}" class="button">Reset Password</a>
                    </p>
                    <p>If the button doesn't work, you can copy and paste this link into your browser:</p>
                    <p style="word-break: break-all; color: #666; font-size: 14px;">${resetUrl}</p>
                    <div class="warning">
                        <strong>⚠️ Important Security Information:</strong>
                        <ul>
                            <li>This password reset link will expire in 1 hour</li>
                            <li>If you didn't request a password reset, please ignore this email</li>
                            <li>Your password remains unchanged until you complete the reset process</li>
                        </ul>
                    </div>
                    <p>For your security, we recommend using a strong, unique password that you don't use for other accounts.</p>
                    <p>Best regards,<br>The YourSkopje Team</p>
                </div>
                <div class="footer">
                    <p>YourSkopje - Your Gateway to Skopje</p>
                    <p>This is an automated email. Please do not reply to this message.</p>
                </div>
            </div>
        </body>
        </html>
        `;

        const text = `
        Password Reset Request - YourSkopje
        
        Hi${firstName ? ` ${firstName}` : ''}! We received a request to reset your password.
        
        Click this link to reset your password:
        ${resetUrl}
        
        IMPORTANT:
        - This link expires in 1 hour
        - If you didn't request this reset, ignore this email
        - Your current password remains active until you complete the reset
        
        Best regards,
        The YourSkopje Team
        `;

        await this.sendEmail({
            to: email,
            subject: 'Reset Your Password - YourSkopje',
            html,
            text
        });
    }

    /**
     * Send welcome email after successful verification
     */
    static async sendWelcomeEmail(email: string, firstName?: string): Promise<void> {
        const html = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Welcome to YourSkopje!</title>
            <style>
                body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 0; background-color: #f8f9fa; }
                .container { max-width: 600px; margin: 0 auto; background-color: white; }
                .header { background: linear-gradient(135deg, #D72323, #ff6b6b); padding: 40px 20px; text-align: center; }
                .header h1 { color: white; margin: 0; font-size: 28px; }
                .content { padding: 40px 20px; }
                .feature { padding: 20px 0; border-bottom: 1px solid #eee; }
                .feature:last-child { border-bottom: none; }
                .footer { padding: 20px; text-align: center; color: #666; font-size: 14px; border-top: 1px solid #eee; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🎉 Welcome to YourSkopje!</h1>
                </div>
                <div class="content">
                    <h2>Hi${firstName ? ` ${firstName}` : ''}! Your email has been verified! ✅</h2>
                    <p>Welcome to YourSkopje! You can now access all the features our platform has to offer.</p>
                    
                    <div class="feature">
                        <h3>🗓️ Discover Events</h3>
                        <p>Explore exciting events happening in Skopje, from cultural festivals to tech conferences.</p>
                    </div>
                    
                    <div class="feature">
                        <h3>🏛️ Explore the City</h3>
                        <p>Find the best places to visit, eat, and experience authentic Skopje culture.</p>
                    </div>
                    
                    <div class="feature">
                        <h3>📅 Create Events</h3>
                        <p>Share your own events with the community and help others discover amazing experiences.</p>
                    </div>
                    
                    <p>Ready to get started? <a href="${process.env.FRONTEND_URL || 'http://localhost:3000'}" style="color: #D72323; font-weight: bold;">Visit YourSkopje now!</a></p>
                    
                    <p>If you have any questions, feel free to reach out to our support team.</p>
                    
                    <p>Best regards,<br>The YourSkopje Team</p>
                </div>
                <div class="footer">
                    <p>YourSkopje - Your Gateway to Skopje</p>
                </div>
            </div>
        </body>
        </html>
        `;

        await this.sendEmail({
            to: email,
            subject: '🎉 Welcome to YourSkopje! Your account is ready',
            html
        });
    }
}

// Initialize email service
EmailService.initialize();
