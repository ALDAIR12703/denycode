
import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { 
  User as UserIcon, 
  LogOut, 
  Star, 
  Home, 
  Briefcase, 
  Users, 
  Search, 
  Bell, 
  MessageSquare,
  Menu,
  X
} from 'lucide-react';
import { User } from '../../types';
import { useNavigate } from 'react-router-dom';
import { socialUtils } from '@/utils/social';

interface DashboardHeaderProps {
  user: User;
  onLogout: () => void;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const notifications = socialUtils.getDashboardNotifications(user.id);
  const unreadCount = notifications.length;
  const messageCount = socialUtils.getMessageBadgeCount(user.id);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(`profile_${user.email}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.avatar_url) {
          setAvatarUrl(parsed.avatar_url as string);
        }
      }
    } catch {
      // ignora erros de leitura do localStorage
    }
  }, [user.email]);
  
  return (
    <div className="sticky top-0 z-30 border-b border-white/40 bg-white/70 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
        <div className="flex justify-between items-center gap-4">
          {/* Mobile menu button */}
          <div className="flex items-center sm:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Branding + Score */}
          <div className="flex items-center gap-4 md:gap-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-none bg-gradient-to-br from-emerald-500 via-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/25">
                <span className="text-sm font-black tracking-[0.28em] text-white">DC</span>
              </div>
              <div>
                <h1 className="bg-gradient-to-r from-slate-950 via-cyan-700 to-blue-700 bg-clip-text text-2xl font-black tracking-[0.18em] text-transparent sm:text-3xl">
                  DENYCODY
                </h1>
                <p className="hidden text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-400 sm:block">
                  Dashboard de aprendizagem
                </p>
              </div>
            </div>
            <Badge className="hidden border-0 bg-gradient-to-r from-emerald-500 to-cyan-600 text-white shadow-md sm:flex">
              <Star className="w-3 h-3 mr-1" />
              {user.progress.totalScore} pontos
            </Badge>
          </div>

          {/* Search */}
          <div className={`mx-4 flex-1 transition-all duration-200 ${isSearchFocused ? 'max-w-2xl' : 'max-w-xl'}`}>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Pesquisar cursos, trilhas, projetos e recursos..."
                className="block w-full rounded-none border border-white/50 bg-white/80 py-3 pl-10 pr-3 text-slate-900 placeholder-slate-500 shadow-sm backdrop-blur-md transition-all duration-200 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-emerald-500"
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
              />
            </div>
          </div>

          {/* Navigation and User Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Home (desktop) */}
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="hidden rounded-full border border-transparent p-2 text-slate-500 transition hover:border-slate-200 hover:bg-white hover:text-slate-700 sm:inline-flex"
              title="Home"
            >
              <Home className="h-5 w-5" />
            </button>
            {/* Notifications */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="relative rounded-none border border-transparent p-2 text-slate-500 transition hover:border-slate-200 hover:bg-white hover:text-slate-700">
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] rounded-full bg-red-500 text-white text-[10px] font-semibold flex items-center justify-center px-1 shadow-sm">
                      {unreadCount}
                    </span>
                  )}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="mr-2 w-80 border-white/50 bg-white/95 backdrop-blur-md">
                <DropdownMenuLabel>Notificações</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {notifications.length === 0 && (
                  <div className="px-2 py-3 text-sm text-gray-500">
                    Você não tem notificações novas.
                  </div>
                )}
                {notifications.map((n) => (
                    <DropdownMenuItem
                      key={n.id}
                      className="flex flex-col items-start gap-1 px-3 py-2 cursor-pointer"
                    >
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                          n.type === 'message'
                            ? 'bg-blue-50 text-blue-700'
                            : 'bg-purple-50 text-purple-700'
                        }`}
                      >
                        {n.type === 'message' && 'Mensagem'}
                        {n.type === 'invite' && 'Convite'}
                      </span>
                      <span className="text-xs text-gray-800 leading-snug">{n.text}</span>
                      <span className="text-[11px] text-gray-400">{n.createdAt}</span>
                    </DropdownMenuItem>
                  ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Messages */}
            <button
              type="button"
              onClick={() => navigate('/mensagens')}
              className="relative rounded-none border border-transparent p-2 text-slate-500 transition hover:border-slate-200 hover:bg-white hover:text-slate-700"
            >
              <MessageSquare className="h-5 w-5" />
              {messageCount > 0 && <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-blue-500"></span>}
            </button>

            {/* User Profile */}
            <button
              type="button"
              onClick={() => navigate('/perfil')}
              className="hidden cursor-pointer items-center gap-2 rounded-none border border-white/50 bg-white/80 px-3 py-1.5 shadow-sm backdrop-blur-md transition-colors hover:bg-white sm:flex"
            >
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={user.name}
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                />
              ) : (
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <UserIcon className="w-4 h-4 text-white" />
                </div>
              )}
              <span className="max-w-[100px] truncate text-sm font-medium text-slate-700">{user.name}</span>
            </button>

            {/* Logout Button */}
            <Button
              onClick={onLogout}
              variant="ghost"
              size="icon"
              className="text-slate-500 transition-colors hover:bg-white hover:text-red-600"
              title="Sair"
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="sm:hidden mt-4 pb-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-2 pt-4">
              <Button 
                variant="ghost" 
                onClick={() => {
                  navigate('/dashboard');
                  setIsMenuOpen(false);
                }} 
                className="w-full justify-start gap-3 text-gray-700 hover:bg-gray-100"
              >
                <Home className="w-4 h-4" />
                Home
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => {
                  navigate('/oportunidades');
                  setIsMenuOpen(false);
                }} 
                className="w-full justify-start gap-3 text-gray-700 hover:bg-gray-100"
              >
                <Briefcase className="w-4 h-4" />
                Oportunidades
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => {
                  navigate('/rede');
                  setIsMenuOpen(false);
                }} 
                className="w-full justify-start gap-3 text-gray-700 hover:bg-gray-100"
              >
                <Users className="w-4 h-4" />
                Minha rede
              </Button>
              <div className="pt-2 mt-2 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => {
                    navigate('/perfil');
                    setIsMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-3 px-4 py-2 hover:bg-gray-50"
                >
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                    />
                  ) : (
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <UserIcon className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                    <p className="text-xs text-gray-500">Ver perfil</p>
                  </div>
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardHeader;
