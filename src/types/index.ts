export type Role = 'badianou' | 'psychologue' | 'specialiste';

export type Category = 'couples' | 'femmes' | 'jeunes' | 'education';

export interface Expert {
    id: string;
    name: string;
    title: string;
    role: Role;
    price: string; // e.g., "Gratuit", "1000 FCFA"
    isVerified: boolean;
    categories: Category[];
    languages: string[];
    phone: string;
    whatsapp: string;
    bio: string;
    audioUrl?: string; // URL to an audio presentation
    availabilitySlots: string[]; // e.g., "Mardi 14h-18h"
    image?: string; // URL or placeholder
}

export interface Feedback {
    id: string;
    date: string; // ISO string
    expertId?: string;
    expertName?: string;
    category?: Category;
    text?: string;
    audioUrl?: string; // URL to stored blob
    type: 'whatsapp' | 'call' | 'manual';
}
