import type { Utilisateur } from '../types'


interface FicheCompteProps {
    compte: Utilisateur | null  
}
     
export default function FicheCompte({ compte }: FicheCompteProps) {
  if (!compte) {
    return <p>Aucun utilisateur sélectionné.</p>; 
  }

  return (
    <article className="text-nowrap   ">
      <h2 > Bienvenue, {compte.nom} {compte.prenom}</h2>
    </article>
  );
}