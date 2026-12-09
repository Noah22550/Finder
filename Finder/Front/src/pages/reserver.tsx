import { useState, useEffect, type ChangeEvent, type FormEvent } from 'react';
import './recherche.css';
import { data, useNavigate, useParams } from 'react-router-dom';
import FicheChambre from '../composants/FicheChambre';
import type { Chambre } from '../types';
import { API } from '../config';
import { jeton } from '../auth';

export default function Reserver() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [chambre, setChambre] = useState<Chambre | null>(null);
  const [chargement, setChargement] = useState(true);
  const [criteres, setCriteres] = useState({
    dateArrivee: '',
    dateDepart: '',
    nbPersonnes: '1',
    demandeSpeciale: '',
  });
  const [erreur, setErreur] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);

  useEffect(() => {
    fetch(`${API}/chambres/${id}`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data: Chambre) => setChambre(data))
      .catch(() => setErreur('Impossible de charger la chambre.'))
      .finally(() => setChargement(false));
  }, [id]);

  function changer(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setCriteres({ ...criteres, [e.target.name]: e.target.value });
  }

  async function reserver(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErreur(null);
    setEnvoi(true);

    try {
      const reponse = await fetch(`${API}/reservations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${jeton()}`,
        },
        body: JSON.stringify({
          chambreId: Number(id),
          dateArrivee: criteres.dateArrivee,
          dateDepart: criteres.dateDepart,
          nbPersonnes: Number(criteres.nbPersonnes),
          demandeSpeciale: criteres.demandeSpeciale || undefined,
        }),
      });

      if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
      navigate('/mes-reservations');
    } catch {
      setErreur('Réservation refusée.');
    } finally {
      setEnvoi(false);
    }
  }

  const INPUT =
    'w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-500';

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {chargement && <p className="text-gray-500 mb-4">Chargement de la chambre...</p>}
      {chambre && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <FicheChambre chambre={chambre} hotel={chambre.hotel} />
        </div>
      )}

      <form
        onSubmit={reserver}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
      >
        <h2 className="text-xl font-bold text-gray-900 mb-4">Réserver</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          <label className="text-sm font-medium text-gray-700">
            Arrivée
            <input
              type="date"
              name="dateArrivee"
              value={criteres.dateArrivee}
              min={new Date().toLocaleDateString("sv-SE")}
              onChange={changer}
              required
              className={INPUT}
            />
          </label>

          <label className="text-sm font-medium text-gray-700">
            Départ
            <input
              type="date"
              name="dateDepart"
              min={criteres.dateArrivee}
              value={criteres.dateDepart}
              onChange={changer}
              required
              className={INPUT}
            />
          </label>

          <label className="text-sm font-medium text-gray-700">
            Personnes
            <input
              type="number"
              name="nbPersonnes"
              value={criteres.nbPersonnes}
              onChange={changer}
              min="1"
              max={chambre?.capacite}
              required
              className={INPUT}
            />
            {chambre?.capacite && Number(criteres.nbPersonnes) > chambre.capacite && (
              <span className="text-sm text-red-500">
                Maximum {chambre.capacite} personnes pour cette chambre.
              </span>
            )}
          </label>
        </div>

        <div className="mb-5">
          <label htmlFor="message" className="block text-sm font-medium text-gray-700">
            Demande spéciale (optionnel)
          </label>
          <textarea
            id="message"
            name="demandeSpeciale"
            value={criteres.demandeSpeciale}
            onChange={changer}
            rows={2}
            placeholder="Ex: Arrivée tardive, lit bébé..."
            className={INPUT}
          />
        </div>

        {erreur && (
          <p role="alert" className="mb-4 text-sm text-red-600 bg-red-50 p-3 rounded-lg">
            {erreur}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={envoi}
            className="bg-sky-700 hover:bg-sky-800 disabled:opacity-50 text-white font-semibold px-6 py-2.5 rounded-lg transition cursor-pointer"
          >
            {envoi ? 'Envoi...' : 'Réserver'}
          </button>
        </div>
      </form>
    </div>
  );
}