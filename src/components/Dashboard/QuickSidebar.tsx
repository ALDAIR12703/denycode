import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, MessageSquare, Bell, Users } from 'lucide-react';
import { authUtils } from '@/utils/auth';
import { socialUtils } from '@/utils/social';

const QuickSidebar: React.FC = () => {
  const navigate = useNavigate();
  const currentUser = authUtils.getCurrentUser();
  const messageCount = currentUser ? socialUtils.getMessageBadgeCount(currentUser.id) : 0;
  const notificationCount = currentUser ? socialUtils.getDashboardNotifications(currentUser.id).length : 0;

  return (
    <aside className="fixed right-5 top-28 z-20 hidden xl:flex flex-col gap-3 rounded-none border border-white/60 bg-white/70 p-2 shadow-[0_20px_45px_rgba(15,23,42,0.10)] backdrop-blur-xl">
      {/* Home rápido */}
      <button
        title="Home"
        onClick={() => navigate('/dashboard')}
        className="relative rounded-none border border-transparent bg-white/80 p-3 shadow-sm transition hover:border-slate-200 hover:bg-white hover:shadow-md"
      >
        <Home className="h-5 w-5 text-slate-700" />
      </button>
      {/* Mensagens */}
      <button
        title="Mensagens"
        onClick={() => navigate('/mensagens')}
        className="relative rounded-none border border-transparent bg-white/80 p-3 shadow-sm transition hover:border-slate-200 hover:bg-white hover:shadow-md"
      >
        <MessageSquare className="h-5 w-5 text-slate-700" />
        {messageCount > 0 && (
          <span className="absolute -top-1 -right-1 h-5 min-w-[20px] px-1 rounded-full bg-emerald-500 text-white text-xs grid place-items-center">
            {messageCount}
          </span>
        )}
      </button>
      {/* Notificações */}
      <button
        title="Notificações"
        onClick={() => navigate('/notificacoes')}
        className="relative rounded-none border border-transparent bg-white/80 p-3 shadow-sm transition hover:border-slate-200 hover:bg-white hover:shadow-md"
      >
        <Bell className="h-5 w-5 text-slate-700" />
        {notificationCount > 0 && (
          <span className="absolute -top-1 -right-1 h-5 min-w-[20px] px-1 rounded-full bg-rose-500 text-white text-xs grid place-items-center">
            {notificationCount}
          </span>
        )}
      </button>
      {/* Rede/Conexões */}
      <button
        title="Conexões"
        onClick={() => navigate('/rede')}
        className="relative rounded-none border border-transparent bg-white/80 p-3 shadow-sm transition hover:border-slate-200 hover:bg-white hover:shadow-md"
      >
        <Users className="h-5 w-5 text-slate-700" />
      </button>
    </aside>
  );
}
;

export default QuickSidebar;
