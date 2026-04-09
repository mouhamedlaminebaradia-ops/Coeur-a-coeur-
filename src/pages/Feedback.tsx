import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Save, Download, Home } from 'lucide-react';
import VoiceRecorder from '../components/VoiceRecorder';
import { feedbackService } from '../services/feedbackService';

const Feedback: React.FC = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const expertId = searchParams.get('expertId');
    const type = searchParams.get('type') as 'whatsapp' | 'call' | 'manual' || 'manual';

    const [text, setText] = useState('');
    const [hasRecorded, setHasRecorded] = useState(false);
    const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
    const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);

    const handleRecordingComplete = (blob: Blob) => {
        setAudioBlob(blob);
        setHasRecorded(true);
    };

    const handleSubmit = () => {
        // In a real app, we would upload the blob to a server.
        // For local MVP, we can convert blob to base64 or just store metadata.
        // Storing large blobs in localStorage is bad practice, but for MVP/Demo providing a download link is safer.
        // We'll just generate a fake URL for the blob to simulate storage or store small text.

        let audioUrl = '';
        if (audioBlob) {
            audioUrl = URL.createObjectURL(audioBlob);
            // Note: this URL is only valid for current session. 
            // Persistent storage would require IndexedDB. 
            // keeping it simple for MVP.
        }

        feedbackService.saveFeedback({
            expertId: expertId || undefined,
            type: type,
            text: text,
            audioUrl: audioUrl || undefined
        });

        setIsSubmitSuccess(true);
    };

    const handleExport = () => {
        feedbackService.exportFeedbacks();
    };

    if (isSubmitSuccess) {
        return (
            <div className="flex flex-col items-center justify-center p-8 space-y-6 text-center pt-20">
                <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-4">
                    <Save size={40} />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Merci !</h2>
                <p className="text-lg text-gray-600">Votre retour a bien été enregistré.</p>

                <div className="space-y-3 w-full max-w-xs">
                    <button
                        onClick={() => navigate('/')}
                        className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"
                    >
                        <Home size={20} />
                        Retour à l'accueil
                    </button>

                    <button
                        onClick={handleExport}
                        className="w-full bg-gray-200 text-gray-800 py-3 rounded-xl font-bold flex items-center justify-center gap-2"
                    >
                        <Download size={20} />
                        Exporter mes données
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 pb-20">
            <div className="space-y-2">
                <h1 className="text-2xl font-bold text-gray-900">Votre Avis</h1>
                <p className="text-gray-600">Comment s'est passé votre échange ? Votre retour nous aide à améliorer le service.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm space-y-6">
                <div className="space-y-2">
                    <label className="block text-gray-900 font-bold mb-2">Message vocal</label>
                    <VoiceRecorder onRecordingComplete={handleRecordingComplete} />
                </div>

                <div className="space-y-2">
                    <label className="block text-gray-900 font-bold mb-2">Ou message écrit</label>
                    <textarea
                        className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none min-h-[120px] text-lg bg-gray-50"
                        placeholder="Écrivez ici..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />
                </div>

                <button
                    onClick={handleSubmit}
                    disabled={!text && !hasRecorded}
                    className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition shadow-lg ${(!text && !hasRecorded)
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700'
                        }`}
                >
                    <Save size={24} />
                    Enregistrer
                </button>
            </div>

            <div className="text-center">
                <button
                    onClick={handleExport}
                    className="text-gray-500 underline text-sm flex items-center justify-center gap-1 mx-auto hover:text-indigo-600"
                >
                    <Download size={14} /> Gérer mes données locales
                </button>
            </div>
        </div>
    );
};

export default Feedback;
