import React, { useState, useEffect, useRef } from 'react';
import { sanitizeInput } from '../utils/security';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { expertService } from '../services/expertService';
import type { Expert } from '../types';
import { Send, Lock, ArrowLeft, ShieldCheck, Phone, FileText, X, Mic, Video, Play } from 'lucide-react';

const Chat: React.FC = () => {
    const { expertId } = useParams<{ expertId: string }>();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [expert, setExpert] = useState<Expert | null>(null);
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState<{ id: number; text?: string; audio?: boolean; sender: 'user' | 'expert'; time: string }[]>([
        { id: 1, text: "Bienvenue. Veuillez choisir votre langue d'échange :", sender: 'expert', time: 'Automatique' }
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // New Features State
    const [showCall, setShowCall] = useState(false);
    const [callDuration, setCallDuration] = useState(0);
    const [showDossier, setShowDossier] = useState(false);

    // Language Selection State
    const [language, setLanguage] = useState<'fr' | 'wo' | 'pu' | 'se' | null>(null);

    // Voice Message State
    const [isRecording, setIsRecording] = useState(false);
    const [recordingTime, setRecordingTime] = useState(0);

    useEffect(() => {
        if (expertId) {
            const data = expertService.getById(expertId);
            setExpert(data || null);
        }
    }, [expertId]);

    const handleLanguageSelect = (lang: 'fr' | 'wo' | 'pu' | 'se') => {
        setLanguage(lang);
        let userText = "";
        let expertResponse = "";

        switch (lang) {
            case 'wo':
                userText = "Wolof";
                expertResponse = "Jamm nga am! Nanga def? Lo beugua xam tey? Mangi fi ngir dimbali la.";
                break;
            case 'pu':
                userText = "Pulaar";
                expertResponse = "No mbada? Jam tan? Mido woodi do ngam wallude ma.";
                break;
            case 'se':
                userText = "Sérère";
                expertResponse = "Nam nio? Mba jam? Refam o jegou o jem.";
                break;
            default: // fr
                userText = "Français";
                expertResponse = "Bonjour. Je suis à votre écoute. Comment puis-je vous aider aujourd'hui ?";
        }

        setMessages(prev => [...prev, {
            id: Date.now(),
            text: userText,
            sender: 'user',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);

        setIsTyping(true);
        setTimeout(() => {
            setIsTyping(false);
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                text: expertResponse,
                sender: 'expert',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);

            // Check for booking intent after language selection
            const bookingSlot = searchParams.get('booking');
            if (bookingSlot) {
                setTimeout(() => handleBookingIntent(bookingSlot, lang), 1000);
            }

        }, 1000);
    };

    const handleBookingIntent = (slot: string, lang: string) => {
        let confirmText = `📅 Je souhaite confirmer mon rendez-vous pour : ${slot}`;
        let responseText = `C'est noté ! Je te confirme le créneau de ${slot}.`;

        if (lang === 'wo') {
            confirmText = `📅 Dama bëgg confirmer sama rdv : ${slot}`;
            responseText = `Waaw, d'accord ! Bind na rdv bi pour ${slot}.`;
        } else if (lang === 'pu') {
            confirmText = `📅 Mido yidi confirmer rdv am : ${slot}`;
            responseText = `Awa, winndii ma rdv : ${slot}.`;
        } else if (lang === 'se') {
            confirmText = `📅 O bëga confirmer rdv es : ${slot}`;
            responseText = `Iyo, bindu na rdv : ${slot}.`;
        }

        const bookingMsg = {
            id: Date.now(),
            text: confirmText,
            sender: 'user' as const,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, bookingMsg]);

        setIsTyping(true);
        setTimeout(() => {
            setIsTyping(false);
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                text: responseText,
                sender: 'expert',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
        }, 1500);
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages, isTyping]);

    // Call Timer Logic
    useEffect(() => {
        let interval: any;
        if (showCall) {
            interval = setInterval(() => {
                setCallDuration(prev => prev + 1);
            }, 1000);
        } else {
            setCallDuration(0);
        }
        return () => clearInterval(interval);
    }, [showCall]);

    // Recording Timer Logic
    useEffect(() => {
        let interval: any;
        if (isRecording) {
            interval = setInterval(() => {
                setRecordingTime(prev => prev + 1);
            }, 1000);
        } else {
            setRecordingTime(0);
        }
        return () => clearInterval(interval);
    }, [isRecording]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const getSmartResponse = (input: string) => {
        const lowerInput = input.toLowerCase();

        // Detect Intent first
        const isBooking = lowerInput.includes('rdv') || lowerInput.includes('rendez-vous') || lowerInput.includes('dispo') || lowerInput.includes('daje') || lowerInput.includes('seetsi') || lowerInput.includes('yiide');
        const isDistress = lowerInput.includes('mal') || lowerInput.includes('triste') || lowerInput.includes('souffre') || lowerInput.includes('metti') || lowerInput.includes('sonn') || lowerInput.includes('dimbali') || lowerInput.includes('moussi') || lowerInput.includes('metina');
        const isGreeting = lowerInput.includes('salam') || lowerInput.includes('bonjour') || lowerInput.includes('nanga def') || lowerInput.includes('no mbada') || lowerInput.includes('nam nio');
        const isPrice = lowerInput.includes('prix') || lowerInput.includes('combien') || lowerInput.includes('coute') || lowerInput.includes('niata') || lowerInput.includes('xalis') || lowerInput.includes('jelu');
        const isThanks = lowerInput.includes('merci') || lowerInput.includes('jerejef') || lowerInput.includes('contane') || lowerInput.includes('jaaraama') || lowerInput.includes('jokanjal');

        // Respond based on Language Context
        if (language === 'wo') {
            if (isBooking) return "Bëgg nga ma gis? Utilise bouton 'Dossier' wala 'Prendre RDV' ci sama profil. Dinaa ko valider légui.";
            if (isDistress) return "Li metti na, waaw. Mangi lay dégg. Yaa ngi ci jamm fi. Dama la mëna wo légui sakh ngir gën ko waxtané?";
            if (isGreeting) return "Malaikum Salam! Nanga def? Lu bees? Mangi fi pour dimbali la.";
            if (isPrice) return "Fi xalis du problème. Wole bi dafa gratuic. Soin yi mom, dina depand ci li nga mën.";
            if (isThanks) return "Amul solo, ñoo ko bokk. Balla ayla.";
            return "Waaw, dégg naa. Waxal ma, ban kote laa la mëna dimbale?";
        }

        if (language === 'pu') {
            if (isBooking) return "Ada yidi yiide lam? Bafat bouton 'Dossier' walla 'Prendre RDV'. Mido confirme ma jooni.";
            if (isDistress) return "Ena moussi, mido faami. Ada e nder kisal doo. Mido waawi noddude ma jooni?";
            if (isGreeting) return "Malaikum Salam! No mbada? Jam tan? Mido woodi doo.";
            if (isPrice) return "Doo kaalis wonaa caadeele. Noddude ko gratis. Safaara on, en mbadat no pawaa.";
            if (isThanks) return "A jaaraama. Ko golle am.";
            return "Eey, mido faami. Hol no mballir ma-mi?";
        }

        if (language === 'se') {
            if (isBooking) return "O buga u jik? Utiliser bouton 'Dossier' ou 'Prendre RDV'. Me valider num tolo.";
            if (isDistress) return "Metina, i ande. O yengou jam. O buga ret xel?";
            if (isGreeting) return "Nam nio? Mba jam? Refam o jegou o jem.";
            if (isPrice) return "Xalis ten fa laye. Deglou o faye leng.";
            if (isThanks) return "Jokanjal. I yengou jam.";
            return "Iyo, i ande. Nam nio?";
        }

        // Default to French
        if (isBooking) return "Pour prendre rendez-vous, le mieux est d'utiliser le bouton 'Dossier' ou 'Prendre RDV' sur mon profil.";
        if (isDistress) return "Je sens que c'est difficile pour toi. Respire. Tu es en sécurité ici. Veux-tu qu'on s'appelle ?";
        if (isGreeting) return "Bonjour ! Comment puis-je t'aider aujourd'hui ?";
        if (isPrice) return "Ici, on ne parle pas d'argent avant la santé. L'écoute est toujours disponible.";
        if (isThanks) return "Je t'en prie. C'est mon devoir d'être là pour la communauté.";

        return "Je t'écoute. Peux-tu m'en dire un peu plus ? Sache que tu n'es pas seul(e).";
    };

    const handleSend = () => {
        if (!message.trim()) return;

        const safeMessage = sanitizeInput(message);

        const newMessage = {
            id: Date.now(),
            text: safeMessage,
            sender: 'user' as const,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, newMessage]);
        const userText = message;
        setMessage('');
        setIsTyping(true);

        setTimeout(() => {
            setIsTyping(false);
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                text: getSmartResponse(userText),
                sender: 'expert',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
        }, 1500);
    };

    const handleStartRecording = () => {
        setIsRecording(true);
    };

    const handleStopRecording = () => {
        setIsRecording(false);
        const newAudioMsg = {
            id: Date.now(),
            audio: true,
            text: "Message Vocal (14s)",
            sender: 'user' as const,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, newAudioMsg]);

        setIsTyping(true);
        setTimeout(() => {
            setIsTyping(false);

            let response = "J'ai bien écouté ton message. Je te réponds tout de suite.";
            if (language === 'wo') response = "Dégg naa sa message. Mangi lay tontu légui.";
            if (language === 'pu') response = "Mido nani message ma. Mido jaabe jooni.";
            if (language === 'se') response = "I ande message of. Me tontu num tolo.";

            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                text: response,
                sender: 'expert',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
        }, 2000);
    };

    if (!expert) return <div className="p-4 text-center">Chargement...</div>;

    return (
        <div className="flex flex-col h-[calc(100vh-80px)] bg-gray-100 -m-4 sm:-m-0 relative">
            {/* Secure Header */}
            <div className="bg-indigo-800 text-white p-4 shadow-md flex items-center justify-between z-10">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate(-1)} className="p-1 hover:bg-indigo-700 rounded-full">
                        <ArrowLeft size={24} />
                    </button>
                    <div className="relative">
                        <img src={expert.image} alt={expert.name} className="w-10 h-10 rounded-full object-cover border-2 border-indigo-400" />
                        <div className="absolute bottom-0 right-0 bg-blue-500 w-3 h-3 rounded-full border-2 border-indigo-800"></div>
                    </div>
                    <div>
                        <h2 className="font-bold text-sm leading-tight">{expert.name}</h2>
                        <div className="flex items-center gap-1 text-indigo-200 text-xs">
                            <Lock size={10} />
                            <span>Espace Sécurisé</span>
                            {language === 'wo' && <span className="ml-1 opacity-75">| Wolof</span>}
                            {language === 'pu' && <span className="ml-1 opacity-75">| Pulaar</span>}
                            {language === 'se' && <span className="ml-1 opacity-75">| Sérère</span>}
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <button onClick={() => setShowCall(true)} className="p-2 bg-indigo-700 rounded-full hover:bg-indigo-600 transition" title="Appel Anonyme"><Phone size={20} /></button>
                    <button onClick={() => setShowDossier(true)} className="p-2 bg-indigo-700 rounded-full hover:bg-indigo-600 transition" title="Dossier de Suivi"><FileText size={20} /></button>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#e5ddd5]">
                <div className="flex justify-center my-4">
                    <span className="bg-indigo-100 text-indigo-800 text-xs px-3 py-1 rounded-full flex items-center gap-2 shadow-sm text-center">
                        <ShieldCheck size={12} />
                        Conversation Chiffrée
                    </span>
                </div>

                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm relative ${msg.sender === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white text-gray-800 rounded-tl-none'}`}>
                            {msg.audio ? (
                                <div className="flex items-center gap-3 min-w-[150px]">
                                    <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition"><Play size={20} fill="currentColor" /></button>
                                    <div className="flex-1 space-y-1">
                                        <div className="h-1 bg-white/30 rounded-full w-full overflow-hidden"><div className="h-full bg-white w-1/3"></div></div>
                                        <div className="flex justify-between text-[10px] opacity-80"><span>0:14</span><span>Voice Note</span></div>
                                    </div>
                                </div>
                            ) : (
                                <p className="text-sm">{msg.text}</p>
                            )}
                            <span className={`text-[10px] block text-right mt-1 ${msg.sender === 'user' ? 'text-indigo-200' : 'text-gray-400'}`}>{msg.time}</span>
                        </div>
                    </div>
                ))}

                {/* Language Selection Buttons (Only if no language selected) */}
                {!language && (
                    <div className="grid grid-cols-2 gap-3 mt-4">
                        <button onClick={() => handleLanguageSelect('wo')} className="bg-white p-3 rounded-xl border-2 border-indigo-100 hover:border-indigo-500 hover:bg-indigo-50 transition text-left group">
                            <span className="text-sm font-bold block mb-1">WO</span>
                            <span className="font-bold text-gray-800 group-hover:text-indigo-700">Wolof</span>
                            <span className="text-xs text-gray-500 block">Bienvenue</span>
                        </button>
                        <button onClick={() => handleLanguageSelect('fr')} className="bg-white p-3 rounded-xl border-2 border-indigo-100 hover:border-indigo-500 hover:bg-indigo-50 transition text-left group">
                            <span className="text-sm font-bold block mb-1">FR</span>
                            <span className="font-bold text-gray-800 group-hover:text-indigo-700">Français</span>
                            <span className="text-xs text-gray-500 block">Bienvenue</span>
                        </button>
                        <button onClick={() => handleLanguageSelect('pu')} className="bg-white p-3 rounded-xl border-2 border-indigo-100 hover:border-indigo-500 hover:bg-indigo-50 transition text-left group">
                            <span className="text-sm font-bold block mb-1">PU</span>
                            <span className="font-bold text-gray-800 group-hover:text-indigo-700">Pulaar</span>
                            <span className="text-xs text-gray-500 block">Bienvenue</span>
                        </button>
                        <button onClick={() => handleLanguageSelect('se')} className="bg-white p-3 rounded-xl border-2 border-indigo-100 hover:border-indigo-500 hover:bg-indigo-50 transition text-left group">
                            <span className="text-sm font-bold block mb-1">SE</span>
                            <span className="font-bold text-gray-800 group-hover:text-indigo-700">Sérère</span>
                            <span className="text-xs text-gray-500 block">Bienvenue</span>
                        </button>
                    </div>
                )}

                {isTyping && (
                    <div className="flex justify-start">
                        <div className="bg-white rounded-2xl rounded-tl-none px-4 py-3 shadow-sm">
                            <div className="flex gap-1">
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="bg-white p-3 shadow-lg border-t border-gray-200 flex items-center gap-2">
                {isRecording ? (
                    <div className="flex-1 bg-red-50 text-red-600 rounded-full px-4 py-3 flex items-center justify-between animate-pulse border border-red-200">
                        <div className="flex items-center gap-2 font-bold text-sm"><div className="w-3 h-3 bg-red-600 rounded-full"></div> Enregistrement... {formatTime(recordingTime)}</div>
                        <button onClick={handleStopRecording} className="text-red-600 hover:text-red-800 font-bold text-sm">ENVOYER</button>
                    </div>
                ) : (
                    <>
                        <button onClick={handleStartRecording} className="bg-gray-100 text-gray-500 p-3 rounded-full hover:bg-indigo-100 hover:text-indigo-600 transition"><Mic size={24} /></button>
                        <input
                            type="text"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder={language ? "Écrivez votre message..." : "Choisissez d'abord une langue 👆"}
                            className="flex-1 bg-gray-100 rounded-full px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                        />
                        <button onClick={handleSend} disabled={!message.trim()} className="bg-indigo-600 text-white p-3 rounded-full hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"><Send size={20} /></button>
                    </>
                )}
            </div>

            {/* MODAL: Dossier de Suivi */}
            {showDossier && (
                <div className="absolute inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center">
                    <div className="bg-white w-full sm:w-11/12 max-w-md h-[80%] sm:h-auto sm:rounded-2xl rounded-t-2xl shadow-2xl flex flex-col animate-slide-up sm:animate-fade-in">
                        <div className="flex justify-between items-center p-4 border-b border-gray-100">
                            <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2"><FileText className="text-indigo-600" /> Dossier de Suivi</h3>
                            <button onClick={() => setShowDossier(false)} className="p-2 hover:bg-gray-100 rounded-full"><X size={20} className="text-gray-500" /></button>
                        </div>
                        <div className="p-6 space-y-6 overflow-y-auto">
                            <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                                <div className="flex justify-between text-sm mb-2"><span className="text-gray-500">Identifiant Unique</span><span className="font-mono font-bold text-indigo-800">#SN-8829-X</span></div>
                                <div className="flex justify-between text-sm"><span className="text-gray-500">Statut</span><span className="bg-indigo-200 text-indigo-800 text-xs px-2 py-0.5 rounded-full font-bold">ACTIF</span></div>
                            </div>
                            <div><label className="block text-sm font-medium text-gray-700 mb-2">Notes Privées (Médecin/Marraine)</label><textarea className="w-full h-32 p-3 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Notes de suivi, observations..." defaultValue="- Premier contact établi.\n- Le patient exprime un besoin d'écoute.\n- RDV téléphonique programmé."></textarea></div>
                            <div><label className="block text-sm font-medium text-gray-700 mb-2">Prochain RDV Anonyme</label><input type="date" className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 text-sm" /></div>
                            <button onClick={() => setShowDossier(false)} className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700">Enregistrer</button>
                        </div>
                    </div>
                </div>
            )}

            {/* MODAL: Appel Vocal */}
            {showCall && (
                <div className="fixed inset-0 z-[60] bg-indigo-950 flex flex-col items-center justify-center text-white">
                    <div className="absolute top-8 left-8"><span className="bg-white/20 px-3 py-1 rounded-full text-xs font-mono">🔒 Chiffré de bout en bout</span></div>
                    <div className="flex flex-col items-center space-y-8">
                        <div className="relative">
                            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-indigo-500 shadow-2xl animate-pulse"><img src={expert.image} alt={expert.name} className="w-full h-full object-cover" /></div>
                            <div className="absolute bottom-2 right-2 bg-blue-500 w-6 h-6 rounded-full border-4 border-indigo-950"></div>
                        </div>
                        <div className="text-center space-y-2">
                            <h2 className="text-3xl font-bold">{expert.name}</h2>
                            <p className="text-indigo-200 text-lg animate-pulse">{callDuration > 0 ? "Appel en cours..." : "Connexion..."}</p>
                            <p className="font-mono text-2xl font-light tracking-widest">{formatTime(callDuration)}</p>
                        </div>
                        <div className="flex items-center gap-8 mt-12">
                            <button className="p-4 bg-white/10 rounded-full hover:bg-white/20 transition backdrop-blur-md"><Mic size={28} /></button>
                            <button onClick={() => setShowCall(false)} className="p-6 bg-red-600 rounded-full hover:bg-red-700 shadow-lg transition transform hover:scale-110"><Phone size={32} className="rotate-[135deg]" /></button>
                            <button className="p-4 bg-white/10 rounded-full hover:bg-white/20 transition backdrop-blur-md"><Video size={28} /></button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Chat;
