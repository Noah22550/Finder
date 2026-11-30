import type { Chambre, Hotel } from '../types'

interface FicheHotelProps {
  hotel: Hotel | null;
}

export default function FicheHotel({ hotel }: FicheHotelProps) {
  if (!hotel) {
    return <p>Aucun hôtel sélectionné.</p>; 
  }

  return (
    <article>
      <h2>{hotel.nom}</h2>
      <p>{hotel.adresse}</p>
      <p>{hotel.codePostal} {hotel.ville}</p>
      {hotel.description && <p>{hotel.description}</p>}
    </article>
  );
}