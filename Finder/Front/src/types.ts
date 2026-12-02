export type Hotel = {
  id: number;
  nom: string;
  adresse: string;
  codePostal: string;
  ville: string;
  description?: string | null;
};

export type Chambre = {
  id: number;
  numero: string;
  categorie: string;
  capacite: number;
  prix_nuit: number;
  description?: string | null;
  hotelId?: number;
  hotel?: Hotel | null;
};

export type Utilisateur = {
  id: number;
  email: string;
  nom: string;
  prenom?: string;
  role?: string;
};


export type Reservation = {
  id: number;
  dateArrivee: string;
  dateDepart: string;
  nbPersonnes: number;
  demandeSpeciale?: string | null;
  statut?: string;
  chambreId: number;
  chambre?: Chambre;
  utilisateurId?: number;
};