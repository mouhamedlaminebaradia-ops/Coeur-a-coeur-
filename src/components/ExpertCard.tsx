import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Clock, Globe } from 'lucide-react';
import type { Expert } from '../types';

interface ExpertCardProps {
    expert: Expert;
}

const ExpertCard: React.FC<ExpertCardProps> = ({ expert }) => {
    return (
        <div className="group bg-white rounded-2xl p-5 shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-start gap-5">
                <div className="relative">
                    <img
                        src={expert.image}
                        alt={expert.name}
                        className="w-20 h-20 rounded-2xl object-cover shadow-md group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow">
                        {expert.role === 'badianou' ? <span className="text-xl">👩🏾‍💼</span> : <span className="text-xl">🩺</span>}
                    </div>
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-bold text-lg text-gray-900 leading-tight group-hover:text-indigo-700 transition">{expert.name}</h3>
                            <p className="text-gray-500 text-sm font-medium mt-1">{expert.title}</p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-3">
                        {/* Ethical Badges: No Price, Just Status */}
                        {expert.role === 'badianou' ? (
                            <span className="bg-amber-50 text-amber-700 border border-amber-100 text-[10px] uppercase tracking-wider px-2 py-1 rounded-md font-bold">
                                Bénévole Communautaire
                            </span>
                        ) : (
                            <span className="bg-blue-50 text-blue-700 border border-blue-100 text-[10px] uppercase tracking-wider px-2 py-1 rounded-md font-bold">
                                Professionnel Agréé
                            </span>
                        )}
                    </div>

                    <div className="flex items-center gap-4 mt-4 text-xs text-gray-500 font-medium">
                        <div className="flex items-center gap-1.5">
                            <Globe size={14} className="text-gray-400" />
                            {expert.languages.slice(0, 2).join(', ')}
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Clock size={14} className="text-gray-400" />
                            Dispo
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
                <Link
                    to={`/expert/${expert.id}`}
                    className="py-2.5 px-4 rounded-xl bg-gray-50 text-indigo-800 font-bold text-sm text-center hover:bg-indigo-100 transition"
                >
                    Voir Profil
                </Link>
                <Link
                    to={`/chat/${expert.id}`}
                    className="py-2.5 px-4 rounded-xl bg-indigo-600 text-white font-bold text-sm text-center hover:bg-indigo-700 shadow-indigo-200 shadow-lg transition flex items-center justify-center gap-2"
                >
                    <Phone size={16} /> Discussion Sécurisée
                </Link>
            </div>
        </div>
    );
};

export default ExpertCard;
