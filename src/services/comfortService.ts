export interface ComfortMessage {
    id: string;
    text: string;
    timestamp: number;
    comfortCount: number;
}

const STORAGE_KEY = 'marraine_comfort_messages';

export const comfortService = {
    getAll: (): ComfortMessage[] => {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    },

    add: (text: string): ComfortMessage => {
        const messages = comfortService.getAll();
        const newMessage: ComfortMessage = {
            id: Math.random().toString(36).substr(2, 9),
            text,
            timestamp: Date.now(),
            comfortCount: 0
        };
        messages.unshift(newMessage);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(0, 50))); // Keep last 50
        return newMessage;
    },

    addComfort: (id: string): void => {
        const messages = comfortService.getAll();
        const index = messages.findIndex(m => m.id === id);
        if (index !== -1) {
            messages[index].comfortCount += 1;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
        }
    }
};
