import React, { useMemo, useState } from 'react';
import { User } from '../../types';
import { lessons, getModules } from '../../data/lessons';
import { ArrowRight, BookCheck, Gamepad2, MessageSquareMore, ShieldEllipsis, Sparkles, Target, Trophy, UserPlus, Users } from 'lucide-react';
import { toast } from 'sonner';
import DashboardHeader from './DashboardHeader';
import ProgressCard from './ProgressCard';
import GameAccessCard from './GameAccessCard';
import ModuleNavigation from './ModuleNavigation';
import Feed from '../Feed/Feed';
import QuickSidebar from './QuickSidebar';
import ProfileCard from './ProfileCard';
import AppFooter from '@/components/Layout/AppFooter';
import { socialUtils } from '@/utils/social';
import { useNavigate } from 'react-router-dom';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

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
  const [socialRefreshKey, setSocialRefreshKey] = useState(0);
  const navigate = useNavigate();
  const paidModulesKey = `paid_modules_${user.email}`;
  const [paidModules, setPaidModules] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(paidModulesKey);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const modules = getModules().sort((a, b) => {
    if (a.id === 'logic') return -1;
    if (b.id === 'logic') return 1;
    return a.name.localeCompare(b.name);
  });
  const logicLessons = lessons.filter((lesson) => lesson.module === 'logic');
  const isLogicCompleted = logicLessons.length > 0 && logicLessons.every((lesson) => user.completedLessons.includes(lesson.id));

  const isModuleAccessible = (moduleId: string) => {
    if (moduleId === 'logic') return true;
    return isLogicCompleted && paidModules.includes(moduleId);
  };

  const canUnlockModule = (moduleId: string) => {
    if (moduleId === 'logic') return false;
    return isLogicCompleted && !paidModules.includes(moduleId);
  };

  const handleUnlockModule = (moduleId: string) => {
    if (!isLogicCompleted) {
      toast.error('Conclua o modulo de Logica primeiro para liberar novos modulos.');
      return;
    }
    if (paidModules.includes(moduleId)) {
      toast.success('Este modulo ja esta desbloqueado.');
      return;
    }
    const nextPaidModules = [...paidModules, moduleId];
    localStorage.setItem(paidModulesKey, JSON.stringify(nextPaidModules));
    setPaidModules(nextPaidModules);
    toast.success(`Modulo desbloqueado com sucesso por 1000 Kz: ${moduleId}.`);
  };
  
  const isLessonUnlocked = (lesson: any) => {
    if (lesson.isLocked) return false;
    if (!isModuleAccessible(lesson.module)) return false;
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

  const getModuleCounts = (moduleId: string) => {
    const moduleLessons = lessons.filter(lesson => lesson.module === moduleId);
    const completed = moduleLessons.filter(lesson => 
      user.completedLessons.includes(lesson.id)
    ).length;
    return { completed, total: moduleLessons.length };
  };

  const getLessonsForModule = (moduleId: string) => {
    return lessons.filter(l => l.module === moduleId);
  };

  const getTotalProgress = () => {
    return (user.completedLessons.length / lessons.length) * 100;
  };

  const currentModuleLessons = lessons.filter(l => l.module === selectedModule);
  const currentModuleCompleted = currentModuleLessons.filter(lesson => 
    user.completedLessons.includes(lesson.id)
  ).length;
  const selectedModuleMeta = modules.find((module) => module.id === selectedModule);
  const totalProgress = getTotalProgress();
  const studentSuggestions = useMemo(
    () => socialUtils.getPlatformStudents(user.id).slice(0, 8),
    [socialRefreshKey, user.id]
  );

  const handleInviteStudent = (studentId: string) => {
    socialUtils.sendInvite(user.id, studentId);
    setSocialRefreshKey((value) => value + 1);
    toast.success('Convite enviado para o estudante.');
  };

  const handleAcceptInvite = (studentId: string) => {
    socialUtils.acceptInvite(user.id, studentId);
    setSocialRefreshKey((value) => value + 1);
    toast.success('Convite aceito. Agora voces podem conversar.');
  };

  const openStudentChat = (studentId: string) => {
    socialUtils.startConversation(user.id, studentId);
    navigate('/mensagens');
  };

  const inviteToDuel = (studentId: string) => {
    socialUtils.inviteToStudyDuel(user.id, studentId);
    setSocialRefreshKey((value) => value + 1);
    toast.success('Convite para duelo de estudo enviado.');
  };

  const inviteToGroup = (studentId: string) => {
    socialUtils.inviteToStudyGroup(user.id, studentId);
    setSocialRefreshKey((value) => value + 1);
    toast.success('Convite para grupo de estudo enviado.');
  };

  const inviteToGame = (studentId: string) => {
    socialUtils.inviteToPlayOnPlatform(user.id, studentId);
    setSocialRefreshKey((value) => value + 1);
    toast.success('Convite para jogar na plataforma enviado.');
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_24%),radial-gradient(circle_at_top_right,_rgba(16,185,129,0.15),_transparent_20%),linear-gradient(180deg,_#f8fbff_0%,_#eef4ff_50%,_#f8fafc_100%)]">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-0 top-0 h-96 w-96 -translate-x-48 -translate-y-48 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 blur-2xl animate-pulse" />
        <div className="absolute bottom-0 right-0 h-80 w-80 translate-x-40 translate-y-40 rounded-full bg-gradient-to-tl from-green-400/20 to-cyan-400/20 blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-32 -translate-y-32 rounded-full bg-gradient-to-r from-yellow-400/10 to-orange-400/10 blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.18) 1px, transparent 1px)',
            backgroundSize: '42px 42px',
          }}
        />
      </div>

      <DashboardHeader user={user} onLogout={onLogout} />
      <QuickSidebar />

      <div className="relative z-10 mx-auto w-full max-w-[1920px] flex-1 px-1 py-4 sm:px-3 lg:px-4 2xl:px-5">
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[300px_minmax(0,1fr)]">
          {/* Sidebar */}
          <div className="space-y-6">
            <ProfileCard user={user} />
            <ProgressCard 
              user={user}
              totalProgress={totalProgress}
              totalLessons={lessons.length}
            />
            <GameAccessCard 
              user={user}
              onGameSelect={onGameSelect}
            />
            <ModuleNavigation
              modules={modules}
              selectedModule={selectedModule}
              onModuleSelect={setSelectedModule}
              getModuleProgress={getModuleProgress}
              getModuleCounts={getModuleCounts}
              getLessonsForModule={getLessonsForModule}
              onLessonSelect={onLessonSelect}
              isLessonUnlocked={isLessonUnlocked}
              isModuleAccessible={isModuleAccessible}
              canUnlockModule={canUnlockModule}
              onUnlockModule={handleUnlockModule}
              isLogicCompleted={isLogicCompleted}
              paidModules={paidModules}
            />
          </div>

          {/* Main Content */}
          <div className="min-w-0 space-y-6">
            <section className="overflow-hidden rounded-none border border-white/60 bg-slate-950 text-white shadow-[0_30px_100px_rgba(15,23,42,0.22)]">
              <div className="relative p-4 sm:p-6 lg:p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.3),_transparent_24%),radial-gradient(circle_at_bottom_left,_rgba(59,130,246,0.22),_transparent_28%)]" />
                <div className="relative grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-none border border-white/10 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-emerald-300 backdrop-blur-md">
                      <Sparkles className="h-3.5 w-3.5" />
                      Painel de aprendizagem
                    </div>
                    <h2 className="mt-4 text-2xl font-black leading-tight text-white sm:text-3xl">
                      Bem-vindo de volta, {user.name.split(' ')[0]}.
                    </h2>
                    <p className="mt-3 max-w-2xl text-xs leading-6 text-slate-300 sm:text-sm">
                      Continue seus estudos na plataforma DENYCODY, acompanhe sua evolucao e avance no modulo atual com uma experiencia mais clara e focada.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2.5">
                      <div className="rounded-none border border-white/10 bg-white/10 px-3 py-2 backdrop-blur-md">
                        <p className="text-[10px] uppercase tracking-[0.22em] text-slate-400">Modulo atual</p>
                        <p className="mt-1.5 text-base font-bold text-white">{selectedModuleMeta?.name || 'Trilha atual'}</p>
                      </div>
                      <div className="rounded-none border border-white/10 bg-white/10 px-3 py-2 backdrop-blur-md">
                        <p className="text-[10px] uppercase tracking-[0.22em] text-slate-400">Licoes concluidas</p>
                        <p className="mt-1.5 text-base font-bold text-white">{user.completedLessons.length} de {lessons.length}</p>
                      </div>
                      <div className="rounded-none border border-white/10 bg-white/10 px-3 py-2 backdrop-blur-md">
                        <p className="text-[10px] uppercase tracking-[0.22em] text-slate-400">Pontuacao</p>
                        <p className="mt-1.5 text-base font-bold text-white">{user.progress.totalScore} pontos</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                    <div className="rounded-none border border-white/10 bg-white/10 p-3.5 backdrop-blur-md">
                      <div className="flex items-center gap-2.5">
                        <div className="rounded-none bg-emerald-400/20 p-2 text-emerald-300">
                          <Target className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.22em] text-slate-400">Progresso geral</p>
                          <p className="text-xl font-black text-white">{Math.round(totalProgress)}%</p>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-none border border-white/10 bg-white/10 p-3.5 backdrop-blur-md">
                      <div className="flex items-center gap-2.5">
                        <div className="rounded-none bg-cyan-400/20 p-2 text-cyan-300">
                          <BookCheck className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.22em] text-slate-400">Neste modulo</p>
                          <p className="text-xl font-black text-white">{currentModuleCompleted}/{currentModuleLessons.length}</p>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-none border border-white/10 bg-white/10 p-3.5 backdrop-blur-md">
                      <div className="flex items-center gap-2.5">
                        <div className="rounded-none bg-amber-400/20 p-2 text-amber-300">
                          <Trophy className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.22em] text-slate-400">Proximo passo</p>
                          <p className="text-sm font-bold text-white">
                            {isLogicCompleted ? 'Desbloquear novo modulo' : 'Concluir Logica'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <div className="mb-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-none border border-slate-200/70 bg-white/80 p-5 shadow-sm backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Resumo</p>
                    <p className="mt-2 text-2xl font-black text-slate-900">{Math.round(totalProgress)}%</p>
                    <p className="mt-1 text-sm text-slate-600">do percurso concluido</p>
                  </div>
                  <div className="rounded-none bg-emerald-500/10 p-3 text-emerald-600">
                    <Target className="h-5 w-5" />
                  </div>
                </div>
              </div>
              <div className="rounded-none border border-slate-200/70 bg-white/80 p-5 shadow-sm backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Modulo ativo</p>
                    <p className="mt-2 text-xl font-black text-slate-900">{selectedModuleMeta?.name || 'Modulo'}</p>
                    <p className="mt-1 text-sm text-slate-600">{currentModuleCompleted} de {currentModuleLessons.length} licoes concluidas</p>
                  </div>
                  <div className="rounded-none bg-cyan-500/10 p-3 text-cyan-600">
                    <BookCheck className="h-5 w-5" />
                  </div>
                </div>
              </div>
              <div className="rounded-none border border-slate-200/70 bg-white/80 p-5 shadow-sm backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Acao recomendada</p>
                    <p className="mt-2 text-xl font-black text-slate-900">
                      {isLogicCompleted ? 'Pague 1000 Kz por modulo' : 'Finalize a Logica primeiro'}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-emerald-600">
                      {isLogicCompleted ? 'Desbloqueio individual dos modulos' : 'Depois disso voce podera desbloquear os modulos'} <ArrowRight className="h-4 w-4" />
                    </p>
                  </div>
                  <div className="rounded-none bg-amber-500/10 p-3 text-amber-600">
                    <Sparkles className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </div>

            <section className="rounded-none border border-[#d8e4ff] bg-white shadow-sm">
              <div className="border-b border-slate-200 bg-[#f0f2f5] px-5 py-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-full bg-[#1877f2] text-white">
                      <Users className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Convidar estudantes da plataforma</h3>
                      <p className="text-sm text-slate-500">Veja quem ja esta na DENYCODY e envie um convite estilo rede social.</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/mensagens')}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1877f2] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#166fe5]"
                  >
                    <MessageSquareMore className="h-4 w-4" />
                    Abrir mensagens
                  </button>
                </div>
              </div>

              <div className="p-5">
                {studentSuggestions.length === 0 && (
                  <div className="rounded-none border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-500">
                    Ainda nao ha outros estudantes cadastrados para convidar.
                  </div>
                )}

                {studentSuggestions.length > 0 && (
                  <div className="px-10">
                    <Carousel opts={{ align: 'start', loop: false }} className="w-full">
                      <CarouselContent>
                        {studentSuggestions.map((student) => (
                          <CarouselItem key={student.user.id} className="basis-full sm:basis-1/2 xl:basis-1/3 2xl:basis-1/4">
                            <article className="h-full rounded-[20px] border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                              <div className="flex items-start gap-3">
                                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#e7f3ff] text-base font-bold text-[#1877f2]">
                                  {student.user.name.slice(0, 1).toUpperCase()}
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-start justify-between gap-2">
                                    <div className="min-w-0">
                                      <h4 className="truncate text-sm font-bold text-slate-900">{student.user.name}</h4>
                                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">{student.subtitle}</p>
                                    </div>
                                    <span className="rounded-full bg-[#f0f2f5] px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-600">
                                      {student.user.progress.currentModule}
                                    </span>
                                  </div>
                                  <p className="mt-2 truncate text-[11px] text-slate-400">{student.user.email}</p>
                                </div>
                              </div>

                              <div className="mt-4 flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-2">
                                <span className="text-[11px] font-medium text-slate-500">Licoes concluidas</span>
                                <span className="text-xs font-bold text-slate-700">{student.completedLessons}</span>
                              </div>

                              {student.inviteStatus === 'connected' && (
                                <div className="mt-3">
                                  <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                                    <div
                                      className="h-full rounded-full bg-[#1877f2]"
                                      style={{ width: `${Math.min((student.completedLessons / lessons.length) * 100, 100)}%` }}
                                    />
                                  </div>
                                </div>
                              )}

                              <div className="mt-4 flex flex-wrap gap-2">
                                <button
                                  type="button"
                                  onClick={() => navigate(`/student/${student.user.id}`)}
                                  className="inline-flex w-full items-center justify-center rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                                >
                                  Ver perfil
                                </button>
                                {student.inviteStatus === 'available' && (
                                  <button
                                    type="button"
                                    onClick={() => handleInviteStudent(student.user.id)}
                                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1877f2] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#166fe5]"
                                  >
                                    <UserPlus className="h-4 w-4" />
                                    Convidar
                                  </button>
                                )}
                                {student.inviteStatus === 'received' && (
                                  <button
                                    type="button"
                                    onClick={() => handleAcceptInvite(student.user.id)}
                                    className="flex-1 rounded-full bg-[#16a34a] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#15803d]"
                                  >
                                    Aceitar
                                  </button>
                                )}
                                {student.inviteStatus === 'sent' && (
                                  <span className="inline-flex flex-1 items-center justify-center rounded-full bg-[#e7f3ff] px-3 py-2 text-xs font-semibold text-[#1877f2]">
                                    Pendente
                                  </span>
                                )}
                                {student.inviteStatus === 'connected' && (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => openStudentChat(student.user.id)}
                                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-200"
                                    >
                                      <MessageSquareMore className="h-4 w-4" />
                                      Mensagem
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => inviteToDuel(student.user.id)}
                                      className="inline-flex items-center justify-center rounded-full bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700 transition hover:bg-amber-100"
                                    >
                                      <ShieldEllipsis className="h-4 w-4" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => inviteToGroup(student.user.id)}
                                      className="inline-flex items-center justify-center rounded-full bg-cyan-50 px-3 py-2 text-xs font-semibold text-cyan-700 transition hover:bg-cyan-100"
                                    >
                                      <Users className="h-4 w-4" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => inviteToGame(student.user.id)}
                                      className="inline-flex items-center justify-center rounded-full bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700 transition hover:bg-violet-100"
                                    >
                                      <Gamepad2 className="h-4 w-4" />
                                    </button>
                                  </>
                                )}
                              </div>
                            </article>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                      <CarouselPrevious className="left-0 border-slate-200 bg-white text-slate-700 hover:bg-slate-50" />
                      <CarouselNext className="right-0 border-slate-200 bg-white text-slate-700 hover:bg-slate-50" />
                    </Carousel>
                  </div>
                )}
              </div>
            </section>

            {/* Social video feed */}
            <div className="mb-8">
              <Feed currentUser={user} />
            </div>
            {/* Home sem visão geral: apenas feed e demais cards laterais */}
          </div>
        </div>
      </div>
      <AppFooter />
    </div>
  );
};

export default Dashboard;
