import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { expertService } from '../services/expertService';
import { Briefcase, CheckCircle } from 'lucide-react';

const JoinNetwork: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        role: 'Cœur à Cœur',
        experience: '',
        motivation: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        expertService.submitApplication(formData);
        setSubmitted(true);
        setTimeout(() => {
            navigate('/');
        }, 3000);
    };

    if (submitted) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 p-4">
                <div className="text-center bg-white p-8 rounded-2xl shadow-xl max-w-md">
                    <div className="mx-auto bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mb-4 text-blue-600">
                        <CheckCircle size={40} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Candidature Envoyée !</h2>
                    <p className="text-gray-600">
                        Merci {formData.name}. Votre dossier a été transmis à l'équipe d'administration.
                        Vous serez contacté(e) bientôt.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto py-8 px-4">
            <div className="text-center mb-8">
                <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-600">
                    <Briefcase size={32} />
                </div>
                <h1 className="text-3xl font-bold text-gray-800">Rejoindre le Réseau</h1>
                <p className="text-gray-600 mt-2">
                    Vous êtes Psychologue, Assistant(e) Social(e) ou Cœur à Cœur ?
                    Mettez vos compétences au service de la communauté.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nom Complet</label>
                    <input
                        required
                        type="text"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Ex: Dr. Aissatou Sow"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Votre Rôle</label>
                    <select
                        value={formData.role}
                        onChange={e => setFormData({ ...formData, role: e.target.value })}
                        className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                        <option>Cœur à Cœur</option>
                        <option>Psychologue Clinicien</option>
                        <option>Assistant Social</option>
                        <option>Médiateur Familial</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Années d'Expérience</label>
                    <input
                        required
                        type="text"
                        value={formData.experience}
                        onChange={e => setFormData({ ...formData, experience: e.target.value })}
                        className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Ex: 10 ans"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Pourquoi rejoindre Cœur à Cœur ?</label>
                    <textarea
                        required
                        value={formData.motivation}
                        onChange={e => setFormData({ ...formData, motivation: e.target.value })}
                        className="w-full p-3 h-32 bg-gray-50 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Décrivez votre motivation..."
                    ></textarea>
                </div>

                <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg transform hover:scale-[1.02]"
                >
                    Envoyer ma Candidature
                </button>
            </form>
        </div>
    );
};

export default JoinNetwork;
