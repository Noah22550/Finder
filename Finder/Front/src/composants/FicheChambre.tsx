import type { Chambre, Hotel } from '../types'

interface FicheChambreProps {
  chambre: Chambre;
  hotel?: Hotel | null;
}

export default function FicheChambre({ chambre, hotel }: FicheChambreProps) {
  return (
    <article>
      <h2>Chambre {chambre.numero}</h2>
      <p>{chambre.categorie}, {chambre.capacite} personnes</p>
      <p>{chambre.prix_nuit} € la nuit</p>
      <p>{chambre.description}</p>
      {hotel && <p>{hotel.nom}</p>}
    </article>
  );
}