import nodemailer from 'nodemailer';

/**
 * Email service for sending transactional emails
 * Configure with your SMTP provider in production
 */

interface EmailOptions {
    to: string;
    subject: string;
    html: string;
    text?: string;
}

// Create transporter (configure with real SMTP in production)
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false, // true for 465, false for other ports
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

// Fallback to console in development
const isDevelopment = process.env.NODE_ENV === 'development';

export async function sendEmail({ to, subject, html, text }: EmailOptions): Promise<boolean> {
    try {
        if (isDevelopment && !process.env.SMTP_USER) {
            console.log('📧 EMAIL (Dev Mode - Not Sent):');
            console.log(`To: ${to}`);
            console.log(`Subject: ${subject}`);
            console.log(`Body:\n${text || html}`);
            return true;
        }

        const info = await transporter.sendMail({
            from: process.env.SMTP_FROM || '"MutualLink" <noreply@mutuallink.com>',
            to,
            subject,
            text,
            html,
        });

        console.log('✅ Email sent:', info.messageId);
        return true;
    } catch (error) {
        console.error('❌ Email sending failed:', error);
        return false;
    }
}

// Email templates
export const emailTemplates = {
    verifyEmail: (name: string, verificationLink: string) => ({
        subject: 'Verify your MutualLink account',
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #00965e;">Welcome to MutualLink!</h2>
        <p>Hi ${name},</p>
        <p>Thank you for signing up. Please verify your email address by clicking the button below:</p>
        <a href="${verificationLink}" style="display: inline-block; padding: 12px 24px; background-color: #00965e; color: white; text-decoration: none; border-radius: 4px; margin: 16px 0;">Verify Email</a>
        <p>Or copy and paste this link into your browser:</p>
        <p style="color: #666; font-size: 12px;">${verificationLink}</p>
        <p>This link will expire in 24 hours.</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;">
        <p style="color: #999; font-size: 12px;">If you didn't create this account, please ignore this email.</p>
      </div>
    `,
        text: `Welcome to MutualLink!\n\nHi ${name},\n\nPlease verify your email by visiting: ${verificationLink}\n\nThis link expires in 24 hours.`,
    }),

    resetPassword: (name: string, resetLink: string) => ({
        subject: 'Reset your MutualLink password',
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #00965e;">Password Reset Request</h2>
        <p>Hi ${name},</p>
        <p>We received a request to reset your password. Click the button below to create a new password:</p>
        <a href="${resetLink}" style="display: inline-block; padding: 12px 24px; background-color: #00965e; color: white; text-decoration: none; border-radius: 4px; margin: 16px 0;">Reset Password</a>
        <p>Or copy and paste this link into your browser:</p>
        <p style="color: #666; font-size: 12px;">${resetLink}</p>
        <p>This link will expire in 1 hour.</p>
        <p><strong>If you didn't request this, please ignore this email and your password will remain unchanged.</strong></p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;">
        <p style="color: #999; font-size: 12px;">For security, this link can only be used once.</p>
      </div>
    `,
        text: `Password Reset Request\n\nHi ${name},\n\nReset your password by visiting: ${resetLink}\n\nThis link expires in 1 hour.`,
    }),

    passwordChanged: (name: string) => ({
        subject: 'Your MutualLink password was changed',
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #00965e;">Password Changed</h2>
        <p>Hi ${name},</p>
        <p>Your password was successfully changed.</p>
        <p>If you didn't make this change, please contact support immediately.</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;">
        <p style="color: #999; font-size: 12px;">MutualLink Security Team</p>
      </div>
    `,
        text: `Your password was changed.\n\nIf you didn't make this change, contact support immediately.`,
    }),

    loginNotification: (name: string, ip: string, device: string) => ({
        subject: 'New login to your MutualLink account',
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #00965e;">New Login Detected</h2>
        <p>Hi ${name},</p>
        <p>A new login to your account was detected:</p>
        <ul>
          <li><strong>IP Address:</strong> ${ip}</li>
          <li><strong>Device:</strong> ${device}</li>
          <li><strong>Time:</strong> ${new Date().toLocaleString()}</li>
        </ul>
        <p>If this wasn't you, please change your password immediately.</p>
      </div>
    `,
        text: `New login detected\n\nIP: ${ip}\nDevice: ${device}\nTime: ${new Date().toLocaleString()}`,
    }),
};
