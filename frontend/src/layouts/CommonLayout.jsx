import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export function CommonLayout({ children }) {
  const { auth } = useAuth();
  const location = useLocation();

  // Si ya está autenticado y trata de ir a login o registro, redirigir al Dashboard
  if (auth && (location.pathname === '/login' || location.pathname === '/register')) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="common-layout">
      {children}
    </div>
  );
}

