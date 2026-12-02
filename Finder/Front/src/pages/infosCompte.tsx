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
        <FicheCompte compte={compte} />
        </div>
    );
}