import React, { createContext, useContext, useState, useEffect } from 'react';
import { encryptData, decryptData } from '../utils/security';

interface User {
    name: string;
    email: string;
    role: 'user' | 'admin';
    date?: string;
}

interface AuthContextType {
    user: User | null;
    login: (email: string) => void;
    signup: (name: string, email: string, secretCode?: string) => void;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check localStorage on mount
        const storedUser = localStorage.getItem('marraine_v2_user');
        if (storedUser) {
            const decrypted = decryptData(storedUser);
            if (decrypted) {
                setUser(decrypted);
            }
        }
        setIsLoading(false);
    }, []);

    const login = (email: string) => {
        // 1. Try to find user in our "database"
        const encryptedUsers = localStorage.getItem('marraine_v2_all_users');
        const allUsers = encryptedUsers ? decryptData(encryptedUsers) : [];

        const existingUser = allUsers.find((u: any) => u.email === email);

        if (existingUser) {
            // Restore user with their specific role (admin or user)
            localStorage.setItem('marraine_v2_user', encryptData(existingUser));
            setUser(existingUser);
        } else {
            // Fallback for demo: Create new session
            const role = email === 'admin@marraine.sn' ? 'admin' : 'user';
            const newUser = { name: 'Utilisateur', email, role };

            localStorage.setItem('marraine_v2_user', encryptData(newUser));
            setUser(newUser as User);
        }
    };

    const signup = (name: string, email: string, secretCode?: string) => {
        const role = secretCode === 'ADMIN' ? 'admin' : 'user';

        const newUser = {
            name,
            email,
            role: role as 'user' | 'admin',
            date: new Date().toLocaleDateString() // Add date for admin visibility
        };

        // 1. Set as current user (Session)
        localStorage.setItem('marraine_v2_user', encryptData(newUser));
        setUser(newUser);

        // 2. Add to "Simulated Database" for Admin (Only if they are a regular user, or both? Let's add all)
        const encryptedUsers = localStorage.getItem('marraine_v2_all_users');
        const allUsers = encryptedUsers ? decryptData(encryptedUsers) : [];

        // Avoid duplicates based on email
        if (!allUsers.find((u: any) => u.email === email)) {
            allUsers.push(newUser);
            localStorage.setItem('marraine_v2_all_users', encryptData(allUsers));
        }
    };

    const logout = () => {
        localStorage.removeItem('marraine_v2_user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
