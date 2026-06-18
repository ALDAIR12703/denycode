import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../../types';
import { lessons, getModules } from '../../data/lessons';
import DashboardHeader from './DashboardHeader';
import ProgressCard from './ProgressCard';
import GameAccessCard from './GameAccessCard';
import ModuleNavigation from './ModuleNavigation';
import ModuleProgressCard from './ModuleProgressCard';
import LessonsGrid from './LessonsGrid';
import SidebarNav from './SidebarNav';
import Feed from '../Feed/Feed';
import type { SectionKey } from './SidebarNav';

interface DashboardProps {
  user: User;
  onLessonSelect: (lessonId: string) => void;
  onGameSelect: () => void;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  user, 
  onLessonSelect, 
  onGameSelect, 
  onLogout 
}) => {
  const [selectedModule, setSelectedModule] = useState('logic');
  const [section, setSection] = useState<SectionKey>('overview');
  const modules = getModules();
  const navigate = useNavigate();
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  
  const isLessonUnlocked = (lesson: any) => {
    if (lesson.prerequisites.length === 0) return true;
    return lesson.prerequisites.every((prereq: string) => 
      user.completedLessons.includes(prereq)
    );
  };

  const getModuleProgress = (moduleId: string) => {
    const moduleLessons = lessons.filter(lesson => lesson.module === moduleId);
    const completed = moduleLessons.filter(lesson => 
      user.completedLessons.includes(lesson.id)
    ).length;
    return (completed / moduleLessons.length) * 100;
  };

  const getTotalProgress = () => {
    return (user.completedLessons.length / lessons.length) * 100;
  };

  const currentModuleLessons = lessons.filter(l => l.module === selectedModule);
  const currentModuleCompleted = currentModuleLessons.filter(lesson => 
    user.completedLessons.includes(lesson.id)
  ).length;

  const hasLogicBasics = user.completedLessons.some(id => id.startsWith('logic'));
  const canSelectModule = (moduleId: string) => {
    if (moduleId !== 'logic' && !hasLogicBasics) {
      setSelectedModule('logic');
      setSection('languages');
      setInfoMessage('Antes de acessar outras linguagens, conclua primeiro Lógica de Programação. Direcionamos você para Lógica.');
      return false;
    }
    return true;
  };

  useEffect(() => {
    if (!hasLogicBasics) {
      setInfoMessage((msg) => msg ?? 'Comece por Lógica de Programação. As demais linguagens ficarão desbloqueadas após concluir os fundamentos.');
      setSection('languages');
      setSelectedModule('logic');
    }
  }, []);

  const handleSelectModule = (moduleId: string) => {
    if (!canSelectModule(moduleId)) return;
    setSelectedModule(moduleId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full -translate-x-48 -translate-y-48 animate-pulse" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-green-400/20 to-cyan-400/20 rounded-full translate-x-40 translate-y-40 animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r from-yellow-400/10 to-orange-400/10 rounded-full -translate-x-32 -translate-y-32 animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <DashboardHeader user={user} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-6 py-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="space-y-6">
            <SidebarNav 
              onLogout={onLogout} 
              onSelect={(s) => {
                setSection(s);
                if (s === 'games') {
                  onGameSelect();
                }
              }} 
            />
            <ProgressCard 
              user={user}
              totalProgress={getTotalProgress()}
              totalLessons={lessons.length}
            />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {infoMessage && (
              <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg text-blue-800 text-sm">
                {infoMessage}
                <button 
                  onClick={() => setInfoMessage(null)}
                  className="ml-2 text-blue-600 hover:text-blue-800 font-medium"
                >
                  ✕
                </button>
              </div>
            )}

            {section === 'overview' && (
              <div className="space-y-8">
                {/* Hero Section */}
                <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 rounded-2xl border border-gray-800 shadow-2xl">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%239C92AC%22 fill-opacity=%220.1%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
                  <div className="relative p-8 md:p-12">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                      <div className="flex-1 text-center md:text-left">
                        <div className="inline-flex items-center gap-2 bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full text-sm font-medium mb-4">
                          <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
                          Plataforma CodeLearn
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                          Bem-vindo, <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">{user.name}</span>! 👋
                        </h1>
                        <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                          Transforme sua paixão por tecnologia em expertise. Aprenda programação através de desafios interativos, jogos e projetos reais.
                        </p>
                        <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                            <span className="text-2xl">🔥</span>
                            <span className="text-white font-medium">Sequência: {user.completedLessons.length} dias</span>
                          </div>
                          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                            <span className="text-2xl">⭐</span>
                            <span className="text-white font-medium">Nível: {getTotalProgress() < 25 ? 'Iniciante' : getTotalProgress() < 75 ? 'Intermediário' : 'Avançado'}</span>
                          </div>
                          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                            <span className="text-2xl">🎯</span>
                            <span className="text-white font-medium">{Math.round(getTotalProgress())}% Completo</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex-shrink-0">
                        <div className="relative w-64 h-64 md:w-80 md:h-80">
                          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-full animate-pulse"></div>
                          <div className="absolute inset-4 bg-gradient-to-br from-blue-500/40 to-cyan-500/40 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                          <div className="absolute inset-8 bg-gradient-to-br from-green-500/50 to-emerald-500/50 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-6xl md:text-8xl animate-bounce">💻</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Platform Features */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="group bg-white/80 backdrop-blur rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl text-white">🎮</span>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Jogos Interativos</h3>
                    <p className="text-sm text-gray-600">Aprenda programação através de jogos e desafios divertidos</p>
                  </div>
                  
                  <div className="group bg-white/80 backdrop-blur rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl text-white">📚</span>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Lições Estruturadas</h3>
                    <p className="text-sm text-gray-600">Conteúdo organizado do básico ao avançado</p>
                  </div>
                  
                  <div className="group bg-white/80 backdrop-blur rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl text-white">🏆</span>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Sistema de Conquistas</h3>
                    <p className="text-sm text-gray-600">Ganhe pontos e desbloqueie novos conteúdos</p>
                  </div>
                  
                  <div className="group bg-white/80 backdrop-blur rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-2xl text-white">🚀</span>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Projetos Reais</h3>
                    <p className="text-sm text-gray-600">Construa aplicações do mundo real</p>
                  </div>
                </div>

                {/* Progress Overview */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <div className="bg-white/80 backdrop-blur rounded-xl border border-gray-200 p-6 shadow-sm">
                      <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-semibold text-gray-900">Seu Progresso</h2>
                        <div className="text-2xl">{Math.round(getTotalProgress())}%</div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Lições Concluídas</span>
                          <span className="font-medium">{user.completedLessons.length} / {lessons.length}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500 ease-out"
                            style={{ width: `${getTotalProgress()}%` }}
                          ></div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 mt-6">
                          <div className="text-center p-4 bg-blue-50 rounded-lg">
                            <div className="text-2xl font-bold text-blue-600">{user.completedLessons.length}</div>
                            <div className="text-sm text-blue-600">Lições Completas</div>
                          </div>
                          <div className="text-center p-4 bg-green-50 rounded-lg">
                            <div className="text-2xl font-bold text-green-600">{modules.length}</div>
                            <div className="text-sm text-green-600">Módulos Disponíveis</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <GameAccessCard 
                      user={user}
                      onGameSelect={onGameSelect}
                    />
                  </div>
                </div>

                {/* Language Modules */}
                <div className="bg-white/80 backdrop-blur rounded-xl border border-gray-200 p-6 shadow-sm">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Linguagens de Programação</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {modules.map((module) => {
                      const progress = getModuleProgress(module.id);
                      const isLocked = module.id !== 'logic' && !hasLogicBasics;
                      
                      return (
                        <button
                          key={module.id}
                          onClick={() => handleSelectModule(module.id)}
                          disabled={isLocked}
                          className={`group relative p-6 rounded-xl border-2 transition-all duration-300 text-left ${
                            selectedModule === module.id 
                              ? 'border-blue-500 bg-blue-50 shadow-lg' 
                              : isLocked
                              ? 'border-gray-200 bg-gray-50 opacity-50 cursor-not-allowed'
                              : 'border-gray-200 hover:border-gray-300 hover:shadow-md hover:-translate-y-1'
                          }`}
                        >
                          {isLocked && (
                            <div className="absolute top-2 right-2 text-gray-400">
                              🔒
                            </div>
                          )}
                          
                          <div className="flex items-center gap-3 mb-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl ${
                              selectedModule === module.id ? 'bg-blue-500 text-white' : 'bg-gray-100'
                            }`}>
                              {module.id === 'logic' ? '🧠' : 
                               module.id === 'python' ? '🐍' : 
                               module.id === 'javascript' ? '⚡' : '💻'}
                            </div>
                            <div>
                              <h3 className="font-semibold text-gray-900">{module.name}</h3>
                              <p className="text-sm text-gray-600">{Math.round(progress)}% completo</p>
                            </div>
                          </div>
                          
                          <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                            <div 
                              className={`h-2 rounded-full transition-all duration-500 ${
                                selectedModule === module.id ? 'bg-blue-500' : 'bg-gray-400'
                              }`}
                              style={{ width: `${progress}%` }}
                            ></div>
                          </div>
                          
                          <p className="text-xs text-gray-500">
                            {lessons.filter(l => l.module === module.id && user.completedLessons.includes(l.id)).length} / {lessons.filter(l => l.module === module.id).length} lições
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Current Module Details */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <ModuleProgressCard 
                    selectedModule={selectedModule}
                    modules={modules}
                    moduleProgress={getModuleProgress(selectedModule)}
                    completedLessons={currentModuleCompleted}
                    totalLessons={currentModuleLessons.length}
                  />
                  
                  <LessonsGrid 
                    lessons={currentModuleLessons}
                    selectedModule={selectedModule}
                    user={user}
                    onLessonSelect={onLessonSelect}
                    isLessonUnlocked={isLessonUnlocked}
                  />
                </div>
              </div>
            )}

            {/* Social Feed */}
            <div className="mb-8">
              <Feed currentUser={user} />
            </div>

            {section === 'home' && (
              <div className="space-y-6">
                <div className="bg-white/80 backdrop-blur rounded-xl border border-gray-200 p-6 shadow-sm">
                  <h2 className="text-xl font-semibold mb-4">Página Inicial</h2>
                  <p className="text-gray-600">Bem-vindo à sua página inicial personalizada.</p>
                </div>
              </div>
            )}

            {section === 'account' && (
              <div className="bg-white/80 backdrop-blur rounded-xl border border-gray-200 p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-4">Minha Conta</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-gray-500">Nome</div>
                    <div className="font-medium">{user.name}</div>
                  </div>
                  <div>
                    <div className="text-gray-500">Email</div>
                    <div className="font-medium">{user.email}</div>
                  </div>
                </div>
              </div>
            )}

            {section === 'about' && (
              <div className="bg-white/80 backdrop-blur rounded-xl border border-gray-200 p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-2">Sobre</h2>
                <p className="text-gray-600">Plataforma CodeLearn para estudar programação com desafios e jogos.</p>
              </div>
            )}

            {section === 'history' && (
              <div className="bg-white/80 backdrop-blur rounded-xl border border-gray-200 p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-4">Histórico</h2>
                <ul className="list-disc pl-6 space-y-1 text-sm">
                  {user.completedLessons.length === 0 && (
                    <li className="text-gray-500">Nenhuma lição concluída ainda.</li>
                  )}
                  {user.completedLessons.map((id) => (
                    <li key={id} className="text-gray-700">{id}</li>
                  ))}
                </ul>
              </div>
            )}

            {section === 'languages' && (
              <div className="bg-white/80 backdrop-blur rounded-xl border border-gray-200 p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-4">Linguagens / Módulos</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {modules.map((m) => (
                    <button
                      key={m.id}
                      className={`px-3 py-2 rounded-lg border text-sm ${selectedModule === m.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:bg-gray-50'}`}
                      onClick={() => handleSelectModule(m.id)}
                    >
                      {m.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {section === 'messages' && (
              <div className="bg-white/80 backdrop-blur rounded-xl border border-gray-200 p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-4">Mensagens</h2>
                <div className="text-gray-500 text-sm">Você não possui mensagens novas.</div>
              </div>
            )}

            {section === 'notifications' && (
              <div className="bg-white/80 backdrop-blur rounded-xl border border-gray-200 p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-4">Notificações</h2>
                <div className="space-y-2 text-sm">
                  <div className="p-3 border border-gray-200 rounded-lg">Bem-vindo(a) à plataforma!</div>
                </div>
              </div>
            )}

            {section === 'settings' && (
              <div className="bg-white/80 backdrop-blur rounded-xl border border-gray-200 p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-4">Configurações</h2>
                <div className="text-gray-500 text-sm">Configurações básicas em breve.</div>
              </div>
            )}

            {section === 'help' && (
              <div className="bg-white/80 backdrop-blur rounded-xl border border-gray-200 p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-2">Ajuda</h2>
                <p className="text-gray-600 text-sm">Precisa de ajuda? Entre em contato com o suporte.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
