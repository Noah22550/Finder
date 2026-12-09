import { useEffect, useState } from 'react';
import { API } from '../config';
import { jeton } from '../auth';
import FicheCompte from '../composants/FicheCompte';
import type { Utilisateur } from '../types'


export default function infoComptes() {
    
    const [compte, setCompte] = useState<Utilisateur | null>(null);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState<string | null>(null);
   useEffect(() => {
    let annule = false;

    fetch(`${API}/voyageurs/me`, {
        headers: { Authorization: `Bearer ${jeton()}` },
    })
        .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
        })
        .then((data: Utilisateur) => {
        if (!annule) setCompte(data);
        })
        .catch(() => {
        if (!annule) setErreur('Impossible de charger les informations du compte.');
        })
        .finally(() => {
        if (!annule) setChargement(false);
        });

    return () => {
        annule = true;
    };
    }, []);
    if (chargement) return <p>Chargement du compte...</p>;
    if (erreur) return <p>{erreur}</p>;
    return (
        <div>
        <article className="text-wrap text-center">
            <FicheCompte compte={compte} />
        </article>

        <div className="max-w-md mx-auto mt-12 px-4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <form className="space-y-4">
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nom
                </label>
                <input
                    type="text"
                    name="nom"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
                />
                </div>

                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Prénom
                </label>
                <input
                    type="text"
                    name="prenom"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
                />
                </div>

                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                </label>
                <input
                    type="email"
                    name="email"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
                />
                </div>

                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mot de passe
                </label>
                <input
                    type="password"
                    name="motDePasse"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
                />
                </div>

                <button
                type="submit"
                className="w-full bg-sky-700 hover:bg-sky-800 text-white font-semibold px-4 py-2.5 rounded-lg shadow-sm transition duration-200 mt-2"
                >
                Modifier mes informations
                </button>
            </form>
            </div>
        </div>
        </div>
    );
}