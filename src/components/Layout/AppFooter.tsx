import React from 'react';

const AppFooter: React.FC = () => {
  return (
    <footer className="mt-8 border-t border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-400 sm:flex-row sm:px-6">
        <span>
          DENYCODY &copy; {new Date().getFullYear()} - Aprenda a programar com estilo e constancia.
        </span>
        <span className="flex gap-3 text-slate-500">
          <span>Perfil</span>
          <span>Dashboard</span>
          <span>Ajuda</span>
        </span>
      </div>
    </footer>
  );
};

export default AppFooter;
