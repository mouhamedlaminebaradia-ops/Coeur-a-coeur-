/**
 * Security Utilities for Cœur à Cœur
 * Prevents XSS and Data Theft via Obfuscation
 */

// 1. Basic XSS Sanitization
export const sanitizeInput = (text: string): string => {
    if (!text) return '';
    // Replace < and > to prevent HTML tag injection
    return text.replace(/[<>]/g, (match) => {
        return match === '<' ? '&lt;' : '&gt;';
    });
};

// 2. Data Storage Encryption (Simulation)
// In a real app, this would use Web Crypto API. 
// Here we use Base64 + Salt to prevent casual reading of localStorage.
const SALT = "MARRAINE_DE_QUARTIER_SECURE_SALT_v1_";

export const encryptData = (data: any): string => {
    try {
        const jsonString = JSON.stringify(data);
        // Initial Base64
        const b64 = btoa(jsonString);
        // Add Salt and Reverse to make it look confusing
        const confusingString = b64.split('').reverse().join('') + SALT;
        return btoa(confusingString); // Double encode
    } catch (e) {
        console.error("Encryption failed", e);
        return '';
    }
};

export const decryptData = (encryptedString: string): any => {
    try {
        if (!encryptedString) return null;

        // 1. Decode outer layer
        const decoded1 = atob(encryptedString);

        // 2. Check for Salt
        if (!decoded1.endsWith(SALT)) {
            // Probably legacy (plain JSON) or tampered
            try {
                return JSON.parse(encryptedString); // Fallback try
            } catch {
                return null;
            }
        }

        const withoutSalt = decoded1.slice(0, -SALT.length);

        // 3. Reverse back
        const originalB64 = withoutSalt.split('').reverse().join('');

        // 4. Final Decode
        const jsonString = atob(originalB64);
        return JSON.parse(jsonString);
    } catch (e) {
        // Ultimate fallback: if it's already JSON or just invalid Base64
        try {
            return JSON.parse(encryptedString);
        } catch {
            console.error("Decryption failed", e);
            return null;
        }
    }
};
