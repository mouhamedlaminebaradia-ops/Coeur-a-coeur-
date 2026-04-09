import type { Feedback } from '../types';
import { encryptData, decryptData } from '../utils/security';

const STORAGE_KEY = 'badienou_feedbacks';

export const feedbackService = {
    saveFeedback: (feedback: Omit<Feedback, 'id' | 'date'>): Feedback => {
        const feedbacks = feedbackService.getAll();
        const newFeedback: Feedback = {
            ...feedback,
            id: crypto.randomUUID(),
            date: new Date().toISOString(),
        };

        feedbacks.push(newFeedback);
        localStorage.setItem(STORAGE_KEY, encryptData(feedbacks));
        return newFeedback;
    },

    getAll: (): Feedback[] => {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? decryptData(data) || [] : [];
    },

    exportFeedbacks: () => {
        const feedbacks = feedbackService.getAll();
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(feedbacks, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", "feedbacks_badienou.json");
        document.body.appendChild(downloadAnchorNode); // required for firefox
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
    }
};
