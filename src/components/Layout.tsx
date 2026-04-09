import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Volume2, LogIn, LogOut, User } from 'lucide-react';
import { ttsService } from '../services/ttsService';
import { useAuth } from '../context/AuthContext';

const Layout: React.FC = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const location = useLocation();

    const handleSpeak = () => {
        // Simple logic: read the text content of the main tag
        const mainContent = document.querySelector('main')?.innerText;
        if (mainContent) {
            ttsService.speak(mainContent);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            <header className="bg-indigo-600 text-white p-4 sticky top-0 z-50 shadow-md flex items-center justify-between">
                <div className="flex items-center gap-3">
                    {location.pathname !== '/' && (
                        <button
                            onClick={() => navigate(-1)}
                            className="p-2 rounded-full hover:bg-indigo-700 transition-colors"
                            aria-label="Retour"
                        >
                            <ArrowLeft size={24} />
                        </button>
                    )}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="bg-indigo-100 p-2 rounded-full group-hover:bg-indigo-200 transition">
                            <span className="text-2xl">🇸🇳</span>
                        </div>
                        <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-800 to-indigo-600 bg-clip-text text-transparent">
                            Cœur à Cœur
                        </h1>
                    </Link>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={handleSpeak}
                        className="hidden sm:flex items-center gap-2 bg-indigo-700 px-3 py-2 rounded-lg hover:bg-indigo-800 transition shadow-sm"
                        title="Lire la page"
                    >
                        <Volume2 size={20} />
                    </button>

                    {user ? (
                        <div className="flex items-center gap-2 bg-indigo-800/50 px-3 py-1.5 rounded-full border border-indigo-500/30">
                            <User size={16} />
                            <span className="text-xs font-bold truncate max-w-[80px] sm:max-w-none">{user.name}</span>

                            {user.role === 'admin' && (
                                <Link
                                    to="/admin"
                                    className="ml-1 bg-yellow-400 text-yellow-900 text-[10px] px-2 py-0.5 rounded font-bold uppercase hover:bg-yellow-300 transition flex items-center gap-1"
                                    title="Accéder au Tableau de bord"
                                >
                                    Admin
                                </Link>
                            )}

                            <button
                                onClick={logout}
                                className="ml-2 p-1 hover:bg-indigo-700 rounded-full text-indigo-100"
                                title="Déconnexion"
                            >
                                <LogOut size={16} />
                            </button>
                        </div>
                    ) : (
                        <Link
                            to="/login"
                            className="flex items-center gap-2 bg-white text-indigo-700 px-4 py-2 rounded-full font-bold shadow-sm hover:bg-indigo-50 transition text-sm"
                        >
                            <LogIn size={16} />
                            <span>Connexion</span>
                        </Link>
                    )}
                </div>
            </header>

            <main className="flex-1 p-4 max-w-3xl mx-auto w-full">
                <Outlet />
            </main>

            <footer className="bg-gray-900 text-gray-200 pt-10 pb-6">
                <div className="max-w-3xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 text-center md:text-left">
                    <div>
                        <h3 className="text-lg font-bold text-indigo-400 mb-2">Cœur à Cœur</h3>
                        <p className="text-sm text-gray-400">
                            La plateforme digitale qui connecte les cœurs et apaise les esprits. Une initiative pour le Sénégal.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-indigo-400 mb-2">Rejoignez-nous</h3>
                        <Link to="/reconfort" className="text-sm text-gray-400 hover:text-indigo-400 transition block mb-1">
                            Espace de Réconfort (Anonyme)
                        </Link>
                        <Link to="/join" className="text-sm text-gray-400 hover:text-indigo-400 transition block mb-1">
                            Devenir Expert / Cœur à Cœur
                        </Link>
                        <Link to="/admin" className="text-sm text-gray-600 hover:text-gray-400 transition block">
                            Administration
                        </Link>
                    </div>
                    <div className="flex flex-col items-center md:items-end gap-4">
                        <p className="text-sm font-bold text-white">Suivez notre impact :</p>
                        <div className="flex gap-4">
                            {/* Social Placeholders with explicit accessible names */}
                            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition" title="Facebook">F</a>
                            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition" title="Instagram">I</a>
                            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-black border border-gray-700 transition" title="TikTok">T</a>
                            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition" title="LinkedIn">in</a>
                        </div>
                    </div>
                </div>

                <div className="text-center text-sm text-gray-500 border-t border-gray-800 pt-6">
                    <p>© 2024 Cœur à Cœur - Fait avec ❤️ à Dakar</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
