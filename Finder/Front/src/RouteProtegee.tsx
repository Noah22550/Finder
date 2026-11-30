import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { jeton } from './auth';

interface RouteProtegeeProps {
  children: ReactNode;
}

export default function RouteProtegee({ children }: RouteProtegeeProps) {
  return jeton() ? children : <Navigate to="/Connexion" replace />;
}