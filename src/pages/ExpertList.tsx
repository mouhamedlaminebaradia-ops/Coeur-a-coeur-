import React, { useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { expertService } from '../services/expertService';
import ExpertCard from '../components/ExpertCard';
import type { Category } from '../types';

const ExpertList: React.FC = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const category = searchParams.get('category') as Category | null;
    const [roleFilter, setRoleFilter] = React.useState<'all' | 'badianou' | 'pro'>('all');

    const experts = useMemo(() => {
        let filtered = expertService.getAll();

        if (category) {
            filtered = expertService.getByCategory(category);
        }

        if (roleFilter === 'badianou') {
            filtered = filtered.filter(e => e.role === 'badianou');
        } else if (roleFilter === 'pro') {
            filtered = filtered.filter(e => e.role === 'psychologue' || e.role === 'specialiste');
        }

        return filtered;
    }, [category, roleFilter]);

    const getCategoryTitle = (cat: Category | null) => {
        switch (cat) {
            case 'couples': return 'Couples & Mariage';
            case 'femmes': return 'Femmes';
            case 'jeunes': return 'Jeunes';
            case 'education': return 'Éducation Sexuelle';
            default: return 'Tous les experts';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-900">{getCategoryTitle(category)}</h2>
                    <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                        {experts.length} expert{experts.length > 1 ? 's' : ''}
                    </span>
                </div>

                {/* Role Filter */}
                <div className="flex gap-2 overflow-x-auto pb-2">
                    <button
                        onClick={() => setRoleFilter('all')}
                        className={`px-4 py-2 rounded-full text-sm font-bold transition whitespace-nowrap ${roleFilter === 'all' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                        Tous
                    </button>
                    <button
                        onClick={() => setRoleFilter('badianou')}
                        className={`px-4 py-2 rounded-full text-sm font-bold transition whitespace-nowrap ${roleFilter === 'badianou' ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'}`}
                    >
                        Cœur à Cœur (Gratuit)
                    </button>
                    <button
                        onClick={() => setRoleFilter('pro')}
                        className={`px-4 py-2 rounded-full text-sm font-bold transition whitespace-nowrap ${roleFilter === 'pro' ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-700 hover:bg-blue-100'}`}
                    >
                        Professionnels
                    </button>
                </div>
            </div>

            <div className="space-y-4">
                {experts.length > 0 ? (
                    experts.map(expert => (
                        <ExpertCard key={expert.id} expert={expert} />
                    ))
                ) : (
                    <div className="text-center py-10 bg-white rounded-xl shadow-sm">
                        <p className="text-gray-500">Aucun expert trouvé pour ces critères.</p>
                        <button
                            onClick={() => navigate('/')}
                            className="mt-4 text-indigo-600 font-bold hover:underline"
                        >
                            Retour à l'accueil
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ExpertList;
