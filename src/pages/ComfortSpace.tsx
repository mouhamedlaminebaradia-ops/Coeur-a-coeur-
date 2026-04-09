import React, { useState, useEffect } from 'react';
import { Send, Heart, Shield, Users, Sparkles } from 'lucide-react';
import { comfortService, type ComfortMessage } from '../services/comfortService';

const ComfortSpace: React.FC = () => {
    const [messages, setMessages] = useState<ComfortMessage[]>([]);
    const [inputText, setInputText] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        setMessages(comfortService.getAll());
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputText.trim()) return;

        setIsSubmitting(true);
        setTimeout(() => {
            comfortService.add(inputText);
            setMessages(comfortService.getAll());
            setInputText('');
            setIsSubmitting(false);
        }, 600);
    };

    const handleComfort = (id: string) => {
        comfortService.addComfort(id);
        setMessages(comfortService.getAll());
    };

    return (
        <div className="space-y-6 pb-20">
            {/* Header / Intro */}
            <div className="bg-gradient-to-br from-purple-600 to-indigo-600 p-8 rounded-3xl text-white shadow-lg overflow-hidden relative">
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
                    <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-md">
                        <Sparkles size={40} className="text-yellow-200" />
                    </div>
                    <div className="text-center md:text-left">
                        <h1 className="text-3xl font-bold mb-2">Espace de Réconfort</h1>
                        <p className="text-purple-100 max-w-md">
                            Ici, vos mots sont anonymes. Partagez votre fardeau, trouvez de la chaleur et consolez vos voisins de quartier.
                        </p>
                    </div>
                </div>
            </div>

            {/* Privacy Badge */}
            <div className="flex justify-center">
                <div className="bg-white px-4 py-2 rounded-full shadow-sm border border-indigo-100 flex items-center gap-2 text-indigo-700 text-sm font-medium">
                    <Shield size={16} />
                    <span>Zéro identité, 100% Solidarité</span>
                </div>
            </div>

            {/* Message Input */}
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 ring-4 ring-indigo-50">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <textarea
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="Qu'avez-vous sur le cœur aujourd'hui ? (Votre message sera anonyme...)"
                        className="w-full h-32 p-4 bg-gray-50 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none text-lg resize-none placeholder:text-gray-400"
                        maxLength={280}
                    ></textarea>
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-400 font-medium">{inputText.length}/280</span>
                        <button
                            type="submit"
                            disabled={isSubmitting || !inputText.trim()}
                            className="bg-indigo-600 text-white px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-indigo-700 transition shadow-lg disabled:opacity-50 transform hover:scale-105 active:scale-95"
                        >
                            {isSubmitting ? 'Envoi...' : 'Confier mon secret'}
                            <Send size={18} />
                        </button>
                    </div>
                </form>
            </div>

            {/* Feed Section Title */}
            <div className="flex items-center gap-3 pt-4 px-2">
                <Users size={24} className="text-purple-600" />
                <h2 className="text-xl font-bold text-gray-800">Cœurs en partage</h2>
            </div>

            {/* Messages Feed */}
            <div className="space-y-4">
                {messages.length > 0 ? (
                    messages.map((msg) => (
                        <div key={msg.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition group">
                            <p className="text-gray-800 text-lg leading-relaxed mb-4 italic">
                                "{msg.text}"
                            </p>
                            <div className="flex justify-between items-center border-t border-gray-50 pt-4">
                                <span className="text-xs text-gray-400 font-medium">
                                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • Quelqu'un du quartier
                                </span>
                                <button
                                    onClick={() => handleComfort(msg.id)}
                                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-rose-50 text-rose-600 hover:bg-rose-100 transition group-active:scale-110"
                                >
                                    <Heart size={18} className={msg.comfortCount > 0 ? "fill-rose-600" : ""} />
                                    <span className="font-bold">{msg.comfortCount > 0 ? msg.comfortCount : ''} Consoler</span>
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                        <Sparkles size={48} className="mx-auto text-gray-300 mb-4" />
                        <p className="text-gray-500 font-medium">Soyez le premier à confier un secret ou un espoir.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ComfortSpace;
