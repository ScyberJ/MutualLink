import { validatePassword, getPasswordStrength } from '@/lib/passwordValidation';

describe('Password Validation', () => {
    describe('validatePassword', () => {
        it('should reject passwords shorter than 8 characters', () => {
            const result = validatePassword('Short1!');
            expect(result.valid).toBe(false);
            expect(result.errors).toContain('Password must be at least 8 characters long');
        });

        it('should reject passwords without uppercase', () => {
            const result = validatePassword('password123!');
            expect(result.valid).toBe(false);
            expect(result.errors).toContain('Password must contain at least one uppercase letter');
        });

        it('should reject passwords without lowercase', () => {
            const result = validatePassword('PASSWORD123!');
            expect(result.valid).toBe(false);
            expect(result.errors).toContain('Password must contain at least one lowercase letter');
        });

        it('should reject passwords without numbers', () => {
            const result = validatePassword('Password!');
            expect(result.valid).toBe(false);
            expect(result.errors).toContain('Password must contain at least one number');
        });

        it('should reject passwords without special characters', () => {
            const result = validatePassword('Password123');
            expect(result.valid).toBe(false);
            expect(result.errors).toContain('Password must contain at least one special character');
        });

        it('should reject common passwords', () => {
            const result = validatePassword('Password');
            expect(result.valid).toBe(false);
            expect(result.errors).toContain('Password is too common. Please choose a stronger password');
        });

        it('should accept valid strong passwords', () => {
            const result = validatePassword('MyP@ssw0rd!');
            expect(result.valid).toBe(true);
            expect(result.errors).toHaveLength(0);
        });
    });

    describe('getPasswordStrength', () => {
        it('should return weak for short simple passwords', () => {
            expect(getPasswordStrength('Pass1!')).toBe('weak');
        });

        it('should return fair for medium passwords', () => {
            expect(getPasswordStrength('Password1!')).toBe('fair');
        });

        it('should return good for decent passwords', () => {
            expect(getPasswordStrength('MyP@ssw0rd123')).toBe('good');
        });

        it('should return strong for very strong passwords', () => {
            expect(getPasswordStrength('MyV3ry$tr0ngP@ssw0rd!')).toBe('strong');
        });
    });
});
