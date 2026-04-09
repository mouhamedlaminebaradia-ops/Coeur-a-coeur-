import React, { useState, useRef } from 'react';
import { Mic, Square, Trash2 } from 'lucide-react';

interface VoiceRecorderProps {
    onRecordingComplete: (blob: Blob) => void;
}

const VoiceRecorder: React.FC<VoiceRecorderProps> = ({ onRecordingComplete }) => {
    const [isRecording, setIsRecording] = useState(false);
    const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<BlobPart[]>([]);

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorderRef.current = new MediaRecorder(stream);
            chunksRef.current = [];

            mediaRecorderRef.current.ondataavailable = (e) => {
                if (e.data.size > 0) {
                    chunksRef.current.push(e.data);
                }
            };

            mediaRecorderRef.current.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
                const url = URL.createObjectURL(blob);
                setRecordedUrl(url);
                onRecordingComplete(blob);

                // Stop all tracks
                stream.getTracks().forEach(track => track.stop());
            };

            mediaRecorderRef.current.start();
            setIsRecording(true);
        } catch (err) {
            console.error('Error accessing microphone:', err);
            alert("Impossible d'accéder au microphone. Vérifiez vos permissions.");
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
        }
    };

    const resetRecording = () => {
        setRecordedUrl(null);
        chunksRef.current = [];
    };

    return (
        <div className="p-4 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 flex flex-col items-center gap-3">
            {!recordedUrl ? (
                <button
                    onClick={isRecording ? stopRecording : startRecording}
                    className={`p-6 rounded-full transition-all duration-200 ${isRecording
                        ? 'bg-red-500 animate-pulse ring-4 ring-red-200'
                        : 'bg-indigo-500 hover:bg-indigo-600 shadow-lg'
                        } text-white`}
                >
                    {isRecording ? <Square size={32} /> : <Mic size={32} />}
                </button>
            ) : (
                <div className="w-full flex flex-col items-center gap-3">
                    <audio src={recordedUrl} controls className="w-full" />
                    <button
                        onClick={resetRecording}
                        className="flex items-center gap-2 text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg transition"
                    >
                        <Trash2 size={20} /> Recommencer
                    </button>
                </div>
            )}
            <p className="text-sm font-medium text-gray-600">
                {isRecording ? "Enregistrement en cours..." : (recordedUrl ? "Message enregistré !" : "Appuyez pour parler")}
            </p>
        </div>
    );
};

export default VoiceRecorder;
