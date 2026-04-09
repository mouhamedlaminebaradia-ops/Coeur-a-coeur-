import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MessageCircle, Clock, Calendar, X, CheckCircle2 } from 'lucide-react';
import { expertService } from '../services/expertService';
import AudioPlayer from '../components/AudioPlayer';

const ExpertProfile: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const expert = id ? expertService.getById(id) : undefined;
    const [showBooking, setShowBooking] = useState(false);
    const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

    if (!expert) {
        return <div className="p-8 text-center">Expert non trouvé.</div>;
    }

    const handleBooking = () => {
        if (selectedSlot) {
            // Redirect to chat with pre-filled booking message intent
            navigate(`/chat/${expert.id}?booking=${encodeURIComponent(selectedSlot)}`);
        }
    };

    return (
        <div className="space-y-6 pb-20 relative">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden p-6 text-center space-y-4">
                <img
                    src={expert.image}
                    alt={expert.name}
                    className="w-32 h-32 rounded-full object-cover mx-auto bg-gray-100 border-4 border-indigo-50"
                />
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{expert.name}</h1>
                    <p className="text-indigo-600 font-medium text-lg">{expert.title}</p>
                </div>

                <div className="flex flex-wrap justify-center gap-2">
                    {expert.categories.map(cat => (
                        <span key={cat} className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                            {cat}
                        </span>
                    ))}
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
                <h3 className="font-bold text-lg text-gray-900">À propos</h3>
                <p className="text-gray-600 leading-relaxed text-lg">{expert.bio}</p>

                {expert.audioUrl && (
                    <div className="mt-4">
                        <AudioPlayer src={expert.audioUrl} label="Écouter sa présentation" />
                    </div>
                )}
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
                <div className="flex justify-between items-center">
                    <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                        <Clock size={20} /> Disponibilités
                    </h3>
                </div>
                <ul className="space-y-2">
                    {expert.availabilitySlots.map((slot, index) => (
                        <li key={index} className="flex items-center gap-3 text-gray-700 bg-gray-50 p-3 rounded-lg">
                            <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                            {slot}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4">
                <button
                    onClick={() => setShowBooking(true)}
                    className="bg-white border-2 border-indigo-600 text-indigo-800 p-4 rounded-xl font-bold text-sm sm:text-lg flex flex-col sm:flex-row items-center justify-center gap-2 hover:bg-indigo-50 transition"
                >
                    <Calendar size={24} />
                    Prendre RDV
                </button>
                <Link
                    to={`/chat/${expert.id}`}
                    className="bg-indigo-600 text-white p-4 rounded-xl font-bold text-sm sm:text-lg flex flex-col sm:flex-row items-center justify-center gap-2 shadow-lg hover:bg-indigo-700 transition"
                >
                    <MessageCircle size={24} />
                    Discuter
                </Link>
            </div>
            <div className="text-center">
                <span className="text-xs text-indigo-600 font-medium bg-indigo-50 px-3 py-1 rounded-full">
                    🔒 Anonymat garanti par l'Espace Sécurisé
                </span>
            </div>

            <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-lg text-amber-800 text-sm">
                <p className="font-bold mb-1">Confidentialité</p>
                <p>Vos échanges avec l'expert sont strictement privés. Cœur à Cœur ne les enregistre pas.</p>
            </div>

            {/* Booking Modal */}
            {showBooking && (
                <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
                    <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl animate-slide-up">
                        <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="font-bold text-lg text-gray-800">Choisir un créneau</h3>
                            <button onClick={() => setShowBooking(false)}><X size={24} className="text-gray-400" /></button>
                        </div>
                        <div className="p-4 space-y-3">
                            <p className="text-sm text-gray-500 mb-2">Sélectionnez une heure pour parler avec {expert.name}. Le RDV se fera via une connexion privée.</p>
                            <div className="grid grid-cols-1 gap-2">
                                {expert.availabilitySlots.map((slot, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedSlot(slot)}
                                        className={`p-4 rounded-xl border-2 text-left transition flex justify-between items-center ${selectedSlot === slot
                                                ? 'border-indigo-500 bg-indigo-50 text-indigo-900 font-bold'
                                                : 'border-gray-100 hover:border-indigo-200'
                                            }`}
                                    >
                                        <span>{slot}</span>
                                        {selectedSlot === slot && <CheckCircle2 size={20} className="text-indigo-600" />}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="p-4 border-t border-gray-100">
                            <button
                                onClick={handleBooking}
                                disabled={!selectedSlot}
                                className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Valider le Rendez-vous
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ExpertProfile;
