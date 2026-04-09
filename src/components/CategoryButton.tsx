import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CategoryButtonProps {
    icon: LucideIcon;
    label: string;
    to: string;
    colorClass: string;
    description?: string;
}

const CategoryButton: React.FC<CategoryButtonProps> = ({ icon: Icon, label, to, colorClass, description }) => {
    return (
        <Link
            to={to}
            className={`${colorClass} p-6 rounded-2xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex flex-col items-center justify-center text-center gap-3 min-h-[160px]`}
        >
            <Icon size={48} className="mb-2" />
            <span className="text-xl font-bold">{label}</span>
            {description && <span className="text-sm opacity-90 font-medium">{description}</span>}
        </Link>
    );
};

export default CategoryButton;
