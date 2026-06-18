import React from 'react';
import { Home as HomeIcon, User, Info, History, Gamepad2, Code2, MessageSquare, Bell, Settings, HelpCircle, LogOut } from 'lucide-react';

type NavItem = {
  label: string;
  icon: React.ReactNode;
  section: SectionKey;
  badge?: string | number;
};

export type SectionKey =
  | 'overview'
  | 'home'
  | 'account'
  | 'about'
  | 'history'
  | 'games'
  | 'languages'
  | 'messages'
  | 'notifications'
  | 'settings'
  | 'help';

interface SidebarNavProps {
  onLogout?: () => void;
  onSelect?: (section: SectionKey) => void;
}

const SidebarNav: React.FC<SidebarNavProps> = ({ onLogout, onSelect }) => {
  const items: NavItem[] = [
    { label: 'Home', icon: <HomeIcon className="w-4 h-4" />, section: 'home' },
    { label: 'Minha Conta', icon: <User className="w-4 h-4" />, section: 'account' },
    { label: 'Sobre', icon: <Info className="w-4 h-4" />, section: 'about' },
    { label: 'Histórico', icon: <History className="w-4 h-4" />, section: 'history' },
    { label: 'Games', icon: <Gamepad2 className="w-4 h-4" />, section: 'games' },
    { label: 'Linguagens', icon: <Code2 className="w-4 h-4" />, section: 'languages' },
    { label: 'Mensagens', icon: <MessageSquare className="w-4 h-4" />, section: 'messages', badge: '3' },
    { label: 'Notificações', icon: <Bell className="w-4 h-4" />, section: 'notifications', badge: '5' },
  ];

  const secondary: NavItem[] = [
    { label: 'Configurações', icon: <Settings className="w-4 h-4" />, section: 'settings' },
    { label: 'Ajuda', icon: <HelpCircle className="w-4 h-4" />, section: 'help' },
  ];

  return (
    <aside className="bg-white/80 backdrop-blur rounded-xl border border-gray-200 shadow-sm p-3 sticky top-20">
      <nav className="flex flex-col gap-1">
        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => onSelect?.(item.section)}
            className="group flex items-center justify-between w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-200 transition"
          >
            <span className="flex items-center gap-2 text-gray-700">
              <span className="text-gray-500 group-hover:text-gray-700">{item.icon}</span>
              <span className="text-sm font-medium">{item.label}</span>
            </span>
            {item.badge ? (
              <span className="ml-2 inline-flex items-center justify-center rounded-full text-xs bg-blue-600 text-white h-5 min-w-[20px] px-1">
                {item.badge}
              </span>
            ) : null}
          </button>
        ))}
      </nav>

      <div className="my-3 h-px bg-gray-200" />

      <nav className="flex flex-col gap-1">
        {secondary.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => onSelect?.(item.section)}
            className="group flex items-center justify-between w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-200 transition"
          >
            <span className="flex items-center gap-2 text-gray-700">
              <span className="text-gray-500 group-hover:text-gray-700">{item.icon}</span>
              <span className="text-sm font-medium">{item.label}</span>
            </span>
          </button>
        ))}
      </nav>

      {onLogout ? (
        <button
          type="button"
          onClick={onLogout}
          className="mt-3 w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-sm font-medium"
        >
          <LogOut className="w-4 h-4" /> Sair
        </button>
      ) : null}
    </aside>
  );
};

export default SidebarNav;
