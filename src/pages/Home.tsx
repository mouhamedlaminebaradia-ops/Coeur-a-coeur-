import React, { useState } from 'react';
import { Heart, Users2, Baby, GraduationCap, Info, Siren, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import CategoryButton from '../components/CategoryButton';

const Home: React.FC = () => {
    const [showHowItWorks, setShowHowItWorks] = useState(false);
    const [showEmergency, setShowEmergency] = useState(false);
    const [guideStep, setGuideStep] = useState(0); // 0=closed, 1=Q1, 2=Q2
    const [guideChoice1, setGuideChoice1] = useState<'health' | 'mind' | null>(null);
    const navigate = useNavigate();

    const handleGuideStart = () => setGuideStep(1);
    const handleGuideClose = () => {
        setGuideStep(0);
        setGuideChoice1(null);
    };

    const handleQ1Choice = (choice: 'health' | 'mind') => {
        setGuideChoice1(choice);
        setGuideStep(2);
    };

    const handleQ2Choice = (role: 'badianou' | 'pro') => {
        // Logic de redirection simple
        // Health -> Femmes (souvent médical) ou Education
        // Mind -> Couples ou Jeunes
        let targetCategory = '';
        if (guideChoice1 === 'health') targetCategory = 'femmes'; // Default mapping
        if (guideChoice1 === 'mind') targetCategory = 'jeunes'; // Default mapping

        navigate(`/experts?role=${role === 'pro' ? 'pro' : 'badianou'}&category=${targetCategory}`);
    };

    return (
        <div className="space-y-6 pb-20">
            <div className="relative -mx-4 sm:-mx-6 lg:-mx-8 mb-8">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/90 to-indigo-900/40 z-10"></div>
                <img
                    src="https://images.unsplash.com/photo-1576670159805-381a380e22f9?q=80&w=1200&h=600&fit=crop"
                    alt="Professionnels de santé et communauté"
                    className="w-full h-80 sm:h-96 object-cover"
                />
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center p-6 sm:p-12">
                    <span className="text-gold-500 font-bold tracking-widest text-sm uppercase mb-2">Initiative Citoyenne & Santé Publique</span>
                    <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight drop-shadow-xl mb-4">
                        Cœur à Cœur
                    </h1>
                    <p className="text-lg sm:text-2xl text-gray-100 font-medium max-w-2xl mx-auto drop-shadow-md leading-relaxed">
                        La première plateforme digitale reliant la <span className="text-gold-500 font-bold">jeunesse</span>, les <span className="text-gold-500 font-bold">communautés</span> et les <span className="text-gold-500 font-bold">professionnels de santé</span>.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row gap-4">
                        <button
                            onClick={handleGuideStart}
                            className="px-6 py-3 bg-indigo-500 text-white font-bold rounded-full hover:bg-indigo-400 transition shadow-lg flex items-center gap-2 animate-bounce"
                        >
                            <Info size={20} />
                            Je ne sais pas à qui parler
                        </button>
                        <button
                            onClick={() => setShowHowItWorks(true)}
                            className="px-6 py-3 bg-white/10 backdrop-blur-md text-white border-2 border-white/30 font-bold rounded-full hover:bg-white/20 transition shadow-lg"
                        >
                            Comment ça marche ?
                        </button>
                    </div>
                </div>
            </div>

            {/* Section Mission Institutionnelle */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-indigo-50 mb-8">
                <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="flex-1 space-y-3">
                        <h2 className="text-2xl font-bold text-indigo-900">Une réponse aux enjeux de santé publique</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Ce projet vise à démocratiser l'accès au soutien psychologique et social au Sénégal. En collaborant avec les <strong>Confidents</strong> et les structures de santé, nous créons un pont de confiance pour les populations vulnérables.
                        </p>
                    </div>
                    <div className="flex-shrink-0 grid grid-cols-2 gap-2">
                        <div className="bg-indigo-100 p-3 rounded-lg text-center w-24">
                            <span className="block text-xl font-bold text-indigo-900">Discrétion</span>
                            <span className="text-xs text-indigo-700 font-medium">100% Confidentiel</span>
                        </div>
                        <div className="bg-indigo-100 p-3 rounded-lg text-center w-24">
                            <span className="block text-xl font-bold text-indigo-900">Paix</span>
                            <span className="text-xs text-indigo-700 font-medium">Sérénité Totale</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 px-2">
                <CategoryButton
                    to="/experts?category=couples"
                    label="Couples & Mariage"
                    icon={Heart}
                    colorClass="bg-rose-100 text-rose-800 hover:bg-rose-200"
                    description="Gestion des conflits, communication"
                />
                <CategoryButton
                    to="/experts?category=femmes"
                    label="Femmes"
                    icon={Users2}
                    colorClass="bg-purple-100 text-purple-800 hover:bg-purple-200"
                    description="Écoute, soutien, santé"
                />
                <CategoryButton
                    to="/experts?category=jeunes"
                    label="Jeunes"
                    icon={Baby}
                    colorClass="bg-blue-100 text-blue-800 hover:bg-blue-200"
                    description="Traumatismes, addictions, avenir"
                />
                <CategoryButton
                    to="/experts?category=education"
                    label="Éducation Sexuelle"
                    icon={GraduationCap}
                    colorClass="bg-amber-100 text-amber-800 hover:bg-amber-200"
                    description="S'informer, se protéger"
                />
            </div>

            <div className="flex flex-col gap-3 pt-4">
                <Link
                    to="/reconfort"
                    className="bg-purple-600 text-white p-6 rounded-2xl font-bold flex flex-col items-center justify-center gap-2 hover:bg-purple-700 transition shadow-lg relative overflow-hidden group"
                >
                    <div className="absolute top-0 right-0 -mr-4 -mt-4 w-12 h-12 bg-white/20 rounded-full blur-lg group-hover:scale-150 transition duration-500"></div>
                    <Sparkles size={32} className="text-yellow-200" />
                    <div className="text-center">
                        <span className="block text-xl">Espace de Réconfort</span>
                        <span className="text-sm font-normal text-purple-100 italic">Échangez anonymement, consolez un voisin</span>
                    </div>
                </Link>

                <button
                    onClick={() => setShowHowItWorks(true)}
                    className="bg-white border-2 border-indigo-600 text-indigo-800 p-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-50 transition"
                >
                    <Info size={24} />
                    Comment ça marche ?
                </button>

                {/* Partenaires Institutionnels (Placeholder) */}
                <div className="text-center py-6 border-t border-gray-100">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-3 font-semibold">Vision soutenue par les acteurs du changement</p>
                    <div className="flex justify-center items-center gap-6 opacity-60 grayscale hover:grayscale-0 transition duration-500">
                        {/* Fake logos blocs for demo */}
                        <div className="h-8 w-24 bg-gray-200 rounded flex items-center justify-center text-[10px] font-bold text-gray-500">ONG SANTÉ</div>
                        <div className="h-8 w-24 bg-gray-200 rounded flex items-center justify-center text-[10px] font-bold text-gray-500">MINISTÈRE</div>
                        <div className="h-8 w-24 bg-gray-200 rounded flex items-center justify-center text-[10px] font-bold text-gray-500">UNICEF</div>
                    </div>
                </div>

                <Link
                    to="/signup"
                    className="bg-indigo-100 border-2 border-indigo-200 text-indigo-900 p-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-200 transition"
                >
                    <Users2 size={24} />
                    Devenir Confident(e)
                </Link>

                <button
                    onClick={() => setShowEmergency(true)}
                    className="bg-red-600 text-white p-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-red-700 shadow-md animate-pulse"
                >
                    <Siren size={24} />
                    URGENCE / DANGER
                </button>
            </div>

            {/* Guide Modal */}
            {guideStep > 0 && (
                <div className="fixed inset-0 bg-indigo-950/80 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl relative">
                        <button onClick={handleGuideClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                            ✕
                        </button>

                        {guideStep === 1 && (
                            <div className="space-y-6 text-center animate-fade-in">
                                <h2 className="text-2xl font-bold text-indigo-900">Dis-nous, ce qui t'amène...</h2>
                                <p className="text-gray-600">C'est pour apaiser quel besoin aujourd'hui ?</p>
                                <div className="grid gap-4">
                                    <button
                                        onClick={() => handleQ1Choice('health')}
                                        className="p-4 rounded-xl border-2 border-indigo-100 bg-indigo-50 hover:bg-indigo-100 hover:border-indigo-300 transition text-left flex items-center gap-4 group"
                                    >
                                        <span className="text-3xl group-hover:scale-110 transition">🏥</span>
                                        <div>
                                            <span className="block font-bold text-indigo-900">Un souci de santé / corps</span>
                                            <span className="text-sm text-indigo-700">Questions médicales, hygiène, grossesse...</span>
                                        </div>
                                    </button>
                                    <button
                                        onClick={() => handleQ1Choice('mind')}
                                        className="p-4 rounded-xl border-2 border-rose-100 bg-rose-50 hover:bg-rose-100 hover:border-rose-300 transition text-left flex items-center gap-4 group"
                                    >
                                        <span className="text-3xl group-hover:scale-110 transition">❤️</span>
                                        <div>
                                            <span className="block font-bold text-rose-900">Un poids sur le cœur</span>
                                            <span className="text-sm text-rose-700">Stress, conflits, solitude, besoin de parler...</span>
                                        </div>
                                    </button>
                                </div>
                            </div>
                        )}

                        {guideStep === 2 && (
                            <div className="space-y-6 text-center animate-fade-in">
                                <h2 className="text-2xl font-bold text-indigo-900">Avec qui serais-tu à l'aise ?</h2>
                                <p className="text-gray-600">Choisis la personne qui te rassure le plus.</p>
                                <div className="grid gap-4">
                                    <button
                                        onClick={() => handleQ2Choice('badianou')}
                                        className="p-4 rounded-xl border-2 border-indigo-100 bg-indigo-50 hover:bg-indigo-100 hover:border-indigo-300 transition text-left flex items-center gap-4 group"
                                    >
                                        <span className="text-3xl group-hover:scale-110 transition">🧕</span>
                                        <div>
                                            <span className="block font-bold text-indigo-900">Une Maman du Quartier</span>
                                            <span className="text-sm text-indigo-700">Cœur à Cœur (Gratuit, bienveillant)</span>
                                        </div>
                                    </button>
                                    <button
                                        onClick={() => handleQ2Choice('pro')}
                                        className="p-4 rounded-xl border-2 border-blue-100 bg-blue-50 hover:bg-blue-100 hover:border-blue-300 transition text-left flex items-center gap-4 group"
                                    >
                                        <span className="text-3xl group-hover:scale-110 transition">👨‍⚕️</span>
                                        <div>
                                            <span className="block font-bold text-blue-900">Un Professionnel</span>
                                            <span className="text-sm text-blue-700">Médecin, Psy, Spécialiste</span>
                                        </div>
                                    </button>
                                </div>
                                <button onClick={() => setGuideStep(1)} className="text-sm text-gray-400 hover:text-gray-600 underline">Retour</button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Modals */}
            {
                showHowItWorks && (
                    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                        <div className="bg-white rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
                            <h2 className="text-2xl font-bold text-center">Comment ça marche ?</h2>
                            <div className="space-y-4 text-center">
                                <p>1. Choisissez un besoin.</p>
                                <p>2. Sélectionnez un expert.</p>
                                <p>3. Appelez ou envoyez un message WhatsApp.</p>
                                <p>4. C'est gratuit et confidentiel.</p>
                            </div>
                            <button
                                onClick={() => setShowHowItWorks(false)}
                                className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold"
                            >
                                J'ai compris
                            </button>
                        </div>
                    </div>
                )
            }

            {
                showEmergency && (
                    <div className="fixed inset-0 bg-red-900/90 z-50 flex items-center justify-center p-4 text-center">
                        <div className="bg-white rounded-2xl p-6 max-w-sm w-full space-y-6 shadow-2xl border-4 border-red-500">
                            <Siren size={64} className="mx-auto text-red-600" />
                            <h2 className="text-2xl font-bold text-red-700">BESOIN D'AIDE IMMÉDIATE ?</h2>
                            <p className="text-gray-800 font-medium">Si vous êtes en danger, contactez la police ou les secours immédiatement.</p>

                            <div className="space-y-3">
                                <a href="tel:17" className="block w-full bg-red-600 text-white py-4 rounded-xl font-bold text-xl hover:bg-red-700">
                                    APPELER POLICE (17)
                                </a>
                                <a href="tel:15" className="block w-full bg-red-600 text-white py-4 rounded-xl font-bold text-xl hover:bg-red-700">
                                    APPELER SAMU (15)
                                </a>
                                <button
                                    onClick={() => setShowEmergency(false)}
                                    className="block w-full bg-gray-200 text-gray-800 py-3 rounded-xl font-medium mt-4"
                                >
                                    Fermer
                                </button>
                            </div>
                        </div>
                    </div>
                )
            }
        </div >
    );
};

export default Home;
