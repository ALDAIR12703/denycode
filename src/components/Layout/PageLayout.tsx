
import React from 'react';
import DashboardHeader from '@/components/Dashboard/DashboardHeader';
import QuickSidebar from '@/components/Dashboard/QuickSidebar';
import ProfileCard from '@/components/Dashboard/ProfileCard';
import ProgressCard from '@/components/Dashboard/ProgressCard';
import GameAccessCard from '@/components/Dashboard/GameAccessCard';
import ModuleNavigation from '@/components/Dashboard/ModuleNavigation';
import AppFooter from '@/components/Layout/AppFooter';
import { User } from '@/types';
import { lessons, getModules } from '@/data/lessons';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

interface PageLayoutProps {
  user: User;
  children: React.ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({ user, children }) => {
  const [selectedModule, setSelectedModule] = React.useState('logic');
  const paidModulesKey = `paid_modules_${user.email}`;
  const [paidModules, setPaidModules] = React.useState<string[]>(() => {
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
  const navigate = useNavigate();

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

  const totalProgress = getTotalProgress();
  const onLessonSelect = (lessonId: string) => navigate(`/aula/${lessonId}`);
  const onGameSelect = () => navigate('/game');
  const onLogout = () => {
    localStorage.removeItem('codelearn_token');
    localStorage.removeItem('codelearn_current_user');
    navigate('/');
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_24%),radial-gradient(circle_at_top_right,_rgba(16,185,129,0.15),_transparent_20%),linear-gradient(180deg,_#f8fbff_0%,_#eef4ff_50%,_#f8fafc_100%)]">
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
            {children}
          </div>
        </div>
      </div>

      <AppFooter />
    </div>
  );
};
