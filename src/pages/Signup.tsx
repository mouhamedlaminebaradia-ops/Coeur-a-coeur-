import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, ArrowRight } from 'lucide-react';

const Signup: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [secretCode, setSecretCode] = useState('');
    const { signup } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const [step, setStep] = useState<'form' | 'verify'>('form');
    const [verificationCode, setVerificationCode] = useState('');
    const [userCode, setUserCode] = useState('');

    // ... handles ...

    const handleInitialSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !email || !password) {
            setError('Veuillez remplir tous les champs');
            return;
        }

        // Password Security Check
        const strongPasswordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])/;
        if (!strongPasswordRegex.test(password)) {
            setError('Le mot de passe doit contenir au moins une majuscule, un chiffre et un caractère spécial.');
            return;
        }

        // Generate Simulated Code
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        setVerificationCode(code);
        setStep('verify');

        // Simulate Email Delivery
        setTimeout(() => {
            alert(`[Simulation Email] Votre code de vérification est : ${code}`);
        }, 500);
    };

    const handleVerify = (e: React.FormEvent) => {
        e.preventDefault();
        if (userCode !== verificationCode) {
            setError('Code incorrect. Veuillez réessayer.');
            return;
        }

        // Success
        signup(name, email, secretCode);
        navigate('/');
    };

    if (step === 'verify') {
        return (
            <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-4">
                <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100 text-center">
                    <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                        <UserPlus size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800">Vérification Email</h2>
                    <p className="text-gray-500 mt-2 mb-6">
                        Un code à 6 chiffres a été envoyé à <strong>{email}</strong>.
                    </p>

                    {error && (
                        <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleVerify} className="space-y-6">
                        <input
                            type="text"
                            value={userCode}
                            onChange={(e) => setUserCode(e.target.value)}
                            className="w-full px-4 py-3 text-center text-2xl tracking-widest rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                            placeholder="000000"
                            maxLength={6}
                        />
                        <button
                            type="submit"
                            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition"
                        >
                            Valider mon compte
                        </button>
                    </form>

                    <button
                        onClick={() => setStep('form')}
                        className="mt-4 text-sm text-gray-400 hover:text-gray-600"
                    >
                        Retour
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
                <div className="text-center mb-8">
                    <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-600">
                        <UserPlus size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800">Inscription</h2>
                    <p className="text-gray-500 mt-2">Rejoignez la communauté Cœur à Cœur</p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleInitialSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Nom Complet</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                            placeholder="Fatou Diop"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                            placeholder="votre@email.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Mot de passe</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                            placeholder="••••••••"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Code Admin (Optionnel)</label>
                        <input
                            type="text"
                            value={secretCode}
                            onChange={(e) => setSecretCode(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                            placeholder="Pour les administrateurs"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition flex items-center justify-center gap-2"
                    >
                        S'inscrire <ArrowRight size={20} />
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-500">
                    Déjà un compte ?{' '}
                    <Link to="/login" className="text-indigo-600 font-bold hover:underline">
                        Se connecter
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Signup;
