import React, { useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';

interface AudioPlayerProps {
    src: string;
    label?: string;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ src, label }) => {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl flex items-center gap-4 my-2">
            <button
                onClick={togglePlay}
                className="bg-indigo-500 text-white p-3 rounded-full hover:bg-indigo-600 transition shadow-md"
            >
                {isPlaying ? <Pause size={24} /> : <Play size={24} />}
            </button>
            <div className="flex-1">
                <p className="font-medium text-indigo-900">{label || "Écouter l'explication"}</p>
                <audio
                    ref={audioRef}
                    src={src}
                    onEnded={() => setIsPlaying(false)}
                    className="hidden"
                />
            </div>
        </div>
    );
};

export default AudioPlayer;
