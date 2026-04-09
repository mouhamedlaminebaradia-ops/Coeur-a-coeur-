import React, { useEffect, useState } from 'react';
import { expertService } from '../services/expertService';
import type { Application } from '../services/expertService';
import { Check, X, User } from 'lucide-react';
import { decryptData } from '../utils/security';

const AdminDashboard: React.FC = () => {
    const [applications, setApplications] = useState<Application[]>([]);
    const [users, setUsers] = useState<any[]>([]);

    useEffect(() => {
        refreshApps();
    }, []);

    const refreshApps = () => {
        setApplications(expertService.getApplications());

        // Fetch registered users (Decrypted)
        const encryptedUsers = localStorage.getItem('marraine_v2_all_users');
        const storedUsers = encryptedUsers ? decryptData(encryptedUsers) : [];
        setUsers(storedUsers);
    };

    const handleApprove = (id: string) => {
        expertService.approveApplication(id);
        refreshApps();
        alert("Candidature approuvée ! L'expert est désormais visible sur le site.");
    };

    const handleReject = (id: string) => {
        if (window.confirm("Êtes-vous sûr de vouloir refuser cette candidature ?")) {
            expertService.rejectApplication(id);
            refreshApps();
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-8 border-b pb-4">Tableau de Bord Administration</h1>

            <div className="mb-8">
                <h2 className="text-xl font-bold text-indigo-800 mb-4 flex items-center gap-2">
                    <User /> Candidatures en attente ({applications.length})
                </h2>

                {applications.length === 0 ? (
                    <div className="bg-white p-8 rounded-xl shadow-sm text-center text-gray-500 border border-dashed border-gray-300">
                        Aucune nouvelle candidature pour le moment.
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {applications.map(app => (
                            <div key={app.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <h3 className="font-bold text-lg">{app.name}</h3>
                                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">{app.date}</span>
                                    </div>
                                    <p className="text-indigo-600 font-medium">{app.role} - {app.experience}</p>
                                    <p className="text-gray-600 mt-2 text-sm bg-gray-50 p-3 rounded-lg border border-gray-100 italic">"{app.motivation}"</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => handleApprove(app.id)}
                                        className="flex items-center gap-1 bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200 font-bold transition"
                                    >
                                        <Check size={18} /> Valider
                                    </button>
                                    <button
                                        onClick={() => handleReject(app.id)}
                                        className="flex items-center gap-1 bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 font-bold transition"
                                    >
                                        <X size={18} /> Refuser
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="mb-8">
                <h2 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
                    <User /> Utilisateurs Inscrits (Patients/Visiteurs)
                </h2>

                {users.length === 0 ? (
                    <div className="bg-white p-6 rounded-xl shadow-sm text-center text-gray-500 border border-dashed border-gray-300">
                        Aucun utilisateur inscrit pour le moment.
                    </div>
                ) : (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-100">
                                <tr>
                                    <th className="p-4 font-bold text-gray-600">Nom</th>
                                    <th className="p-4 font-bold text-gray-600">Email</th>
                                    <th className="p-4 font-bold text-gray-600">Date d'inscription</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user, index) => (
                                    <tr key={index} className="border-b border-gray-50 hover:bg-gray-50">
                                        <td className="p-4 font-bold text-gray-800">{user.name}</td>
                                        <td className="p-4 text-gray-600">{user.email}</td>
                                        <td className="p-4 text-gray-500 text-sm">{user.date || 'N/A'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
