import expertsData from '../data/experts.json';
import { encryptData, decryptData } from '../utils/security';
import type { Expert, Category } from '../types';

// Initialize storage with default data if empty
const STORAGE_KEY = 'marraine_experts_v2';
const APPLICATIONS_KEY = 'marraine_applications_v2';

const initializeStorage = () => {
    if (!localStorage.getItem(STORAGE_KEY)) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(expertsData));
    }
    if (!localStorage.getItem(APPLICATIONS_KEY)) {
        localStorage.setItem(APPLICATIONS_KEY, JSON.stringify([]));
    }
};

initializeStorage();

export interface Application {
    id: string;
    name: string;
    role: string;
    experience: string;
    motivation: string;
    status: 'pending' | 'approved' | 'rejected';
    date: string;
}

export const expertService = {
    getAll: (): Expert[] => {
        const stored = localStorage.getItem(STORAGE_KEY);
        return (stored ? JSON.parse(stored) : expertsData) as any[];
    },

    getById: (id: string): Expert | undefined => {
        const experts = expertService.getAll();
        return experts.find((expert) => expert.id === id);
    },

    getByCategory: (category: Category): Expert[] => {
        const experts = expertService.getAll();
        return experts.filter((expert) => expert.categories.includes(category));
    },

    // Admin / Application features
    submitApplication: (app: Omit<Application, 'id' | 'status' | 'date'>) => {
        const encryptedApps = localStorage.getItem(APPLICATIONS_KEY);
        const applications = encryptedApps ? decryptData(encryptedApps) : [];

        const newApp: Application = {
            ...app,
            id: Date.now().toString(),
            status: 'pending',
            date: new Date().toLocaleDateString()
        };
        applications.push(newApp);
        localStorage.setItem(APPLICATIONS_KEY, encryptData(applications));
    },

    getApplications: (): Application[] => {
        const encryptedApps = localStorage.getItem(APPLICATIONS_KEY);
        return encryptedApps ? decryptData(encryptedApps) : [];
    },

    approveApplication: (appId: string) => {
        // 1. Get Application
        const apps = expertService.getApplications();
        const appIndex = apps.findIndex(a => a.id === appId);
        if (appIndex === -1) return;

        const app = apps[appIndex];

        // 2. Create new Expert
        const newExpert: Expert = {
            id: app.id,
            name: app.name,
            title: app.role, // Use title for role description
            role: app.role as any,
            price: "Gratuit",
            image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=200",
            categories: (app.role.toLowerCase().includes('psy') ? ['Health', 'Psychology'] : ['Community', 'Support']) as any[],
            languages: ["Français", "Wolof"],
            bio: app.motivation,
            availabilitySlots: ["Lundi 9h-17h"], // Match interface
            isVerified: true, // Match interface
            phone: "+221 33 000 00 00", // Default
            whatsapp: "+221 77 000 00 00" // Default
        };

        // 3. Add to Experts list
        const experts = expertService.getAll();
        experts.push(newExpert);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(experts));

        // 4. Remove from Applications (or mark approved)
        apps.splice(appIndex, 1);
        localStorage.setItem(APPLICATIONS_KEY, encryptData(apps));
    },

    rejectApplication: (appId: string) => {
        const apps = expertService.getApplications();
        const newApps = apps.filter(a => a.id !== appId);
        localStorage.setItem(APPLICATIONS_KEY, encryptData(newApps));
    }
};
