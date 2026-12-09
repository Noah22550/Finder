import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { jeton } from './auth';
import Recherche from './pages/recherche';
import Inscription from './pages/inscription';
import Connexion from './pages/connexion';
import Reserver from './pages/reserver';
import Mesreservations from './pages/mes-reservations';
import Accueil from './pages/accueil';
import RouteProtegee from './RouteProtegee';
import Deconnexion from './pages/deconnexion';
import InfosCompte from './pages/infosCompte';


export default function App() {
  const [connecte, setConnecte] = useState(Boolean(jeton()));

  return (
    <div>
      <BrowserRouter>
        <div className="flex flex-col items-center">
          <h1 className="text-6xl font-bold text-finder-primary">Finder</h1>
        </div>

        <nav className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <Link to="/accueil">Accueil</Link>
              <Link to="/recherche">Rechercher</Link>
              
              <Link to="/mes-reservations">Voir mes réservations</Link>

              {connecte ? (
                <>
                  <Link to="/infosCompte" className="hover:text-sky-600 transition">
                    Compte
                  </Link>
                  <Deconnexion onDeconnexion={() => setConnecte(false)} />
                </>
              ) : (
                <>
                  <Link to="/connexion" className="hover:text-sky-600 transition">
                    Connexion
                  </Link>
                  <Link to="/inscription">S'inscrire</Link>
                </>
              )}
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/recherche" element={<Recherche />} />
          <Route path="/inscription" element={<Inscription />} />
          <Route
            path="/connexion"
            element={<Connexion onConnexion={() => setConnecte(true)} />}
          />
          <Route
            path="/reserver/:id"
            element={<RouteProtegee><Reserver /></RouteProtegee>}
          />
          <Route
            path="/mes-reservations"
            element={<RouteProtegee><Mesreservations /></RouteProtegee>}
          />
          <Route path="*" element={<Accueil />} />
          <Route
              path="/infosCompte"
              element={<RouteProtegee><InfosCompte /></RouteProtegee>}
            />
        </Routes>
      </BrowserRouter>
    </div>
  );
}