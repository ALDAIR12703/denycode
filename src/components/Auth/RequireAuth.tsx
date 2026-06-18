import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { authUtils } from '@/utils/auth';

interface Props {
  children: React.ReactNode;
}

const RequireAuth: React.FC<Props> = ({ children }) => {
  const location = useLocation();
  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const user = authUtils.getCurrentUser();
      if (user) {
        if (!mounted) return;
        setAuthenticated(true);
        setChecking(false);
        return;
      }
      // tenta restaurar sessão com token
      const restored = await authUtils.restoreSession();
      if (!mounted) return;
      setAuthenticated(!!restored);
      setChecking(false);
    })();
    return () => { mounted = false; };
  }, [location.pathname]);

  if (checking) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-slate-200 bg-slate-950">
        <div className="h-10 w-10 rounded-full border-2 border-emerald-400/60 border-t-transparent animate-spin" />
        <div className="text-sm text-slate-400">Verificando sessão...</div>
      </div>
    );
  }

  if (!authenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <>{children}</>;
};

export default RequireAuth;
