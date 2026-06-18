
import React, { useState } from 'react';
import type { Lesson } from '../../types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Code, Code2, Layers, ChevronDown, Lock, Unlock, PlayCircle, ShieldCheck } from 'lucide-react';

interface Module {
  id: string;
  name: string;
}

interface ModuleNavigationProps {
  modules: Module[];
  selectedModule: string;
  onModuleSelect: (moduleId: string) => void;
  getModuleProgress: (moduleId: string) => number;
  getModuleCounts?: (moduleId: string) => { completed: number; total: number };
  getLessonsForModule?: (moduleId: string) => Lesson[];
  onLessonSelect?: (lessonId: string) => void;
  isLessonUnlocked?: (lesson: Lesson) => boolean;
  isModuleAccessible: (moduleId: string) => boolean;
  canUnlockModule: (moduleId: string) => boolean;
  onUnlockModule: (moduleId: string) => void;
  isLogicCompleted: boolean;
  paidModules: string[];
}

const ModuleNavigation: React.FC<ModuleNavigationProps> = ({
  modules,
  selectedModule,
  onModuleSelect,
  getModuleProgress,
  getModuleCounts,
  getLessonsForModule,
  onLessonSelect,
  isLessonUnlocked,
  isModuleAccessible,
  canUnlockModule,
  onUnlockModule,
  isLogicCompleted,
  paidModules
}) => {
  const [openId, setOpenId] = useState<string | null>(null);

  const getModuleIcon = (moduleId: string) => {
    switch (moduleId) {
      case 'logic':
        return BookOpen;
      case 'javascript':
        return Code;
      case 'php':
        return Code;
      case 'python':
        return Code2;
      default:
        return Layers;
    }
  };

  const getModuleColor = (moduleId: string) => {
    switch (moduleId) {
      case 'logic':
        return 'from-green-500 via-emerald-500 to-green-600';
      case 'javascript':
        return 'from-yellow-500 via-amber-500 to-orange-600';
      case 'php':
        return 'from-indigo-500 via-purple-500 to-violet-600';
      case 'python':
        return 'from-blue-500 via-cyan-500 to-teal-600';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const getModuleDescription = (moduleId: string) => {
    switch (moduleId) {
      case 'logic':
        return 'Fundamentos de programação';
      case 'javascript':
        return 'Linguagem web dinâmica';
      case 'php':
        return 'Desenvolvimento web server-side';
      case 'python':
        return 'Linguagem versátil e poderosa';
      default:
        return 'Módulo de aprendizado';
    }
  };

  const getModuleLogoDataUrl = (moduleId: string) => {
    const svgByModule: Record<string, string> = {
      logic: `
        <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#34d399"/>
              <stop offset="100%" stop-color="#059669"/>
            </linearGradient>
          </defs>
          <rect width="120" height="120" rx="24" fill="url(#g)"/>
          <rect x="25" y="28" width="70" height="50" rx="10" fill="rgba(255,255,255,0.18)"/>
          <path d="M42 92V52M78 92V52M42 52C42 44 48 38 56 38H64C72 38 78 44 78 52" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
        </svg>
      `,
      javascript: `
        <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#facc15"/>
              <stop offset="100%" stop-color="#f59e0b"/>
            </linearGradient>
          </defs>
          <rect width="120" height="120" rx="24" fill="url(#g)"/>
          <text x="60" y="72" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="40" font-weight="700" fill="#111827">JS</text>
        </svg>
      `,
      php: `
        <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#818cf8"/>
              <stop offset="100%" stop-color="#7c3aed"/>
            </linearGradient>
          </defs>
          <rect width="120" height="120" rx="24" fill="url(#g)"/>
          <ellipse cx="60" cy="60" rx="38" ry="24" fill="rgba(255,255,255,0.18)"/>
          <text x="60" y="68" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="700" fill="#ffffff">PHP</text>
        </svg>
      `,
      python: `
        <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#60a5fa"/>
              <stop offset="100%" stop-color="#2563eb"/>
            </linearGradient>
          </defs>
          <rect width="120" height="120" rx="24" fill="url(#g)"/>
          <path d="M36 48c0-10 8-18 18-18h12c10 0 18 8 18 18v8H48c-6 0-12 5-12 12v4H24v-6c0-10 8-18 18-18h18v-4H36z" fill="#fde047"/>
          <path d="M84 72c0 10-8 18-18 18H54c-10 0-18-8-18-18v-8h36c6 0 12-5 12-12v-4h12v6c0 10-8 18-18 18H60v4h24z" fill="#ffffff"/>
        </svg>
      `
    };

    return `data:image/svg+xml;utf8,${encodeURIComponent(svgByModule[moduleId] ?? svgByModule.logic)}`;
  };

  const getPublishedLessons = (moduleId: string) =>
    getLessonsForModule ? getLessonsForModule(moduleId).filter((lesson) => !lesson.isLocked) : [];

  const getPublishedCount = (moduleId: string) => getPublishedLessons(moduleId).length;

  return (
    <Card className="overflow-hidden rounded-none border-0 bg-gradient-to-br from-white via-slate-50 to-blue-50 shadow-xl ring-1 ring-slate-200/60 transition-all duration-500 hover:shadow-2xl">
      <CardHeader className="relative pb-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-none bg-white blur-2xl" />
          <div className="absolute -bottom-12 -left-10 h-52 w-52 rounded-none bg-cyan-300 blur-3xl" />
        </div>
        <div className="relative">
          <CardTitle className="text-base flex items-center gap-2">
            <div className="bg-white/20 p-1.5 backdrop-blur-sm shadow-sm">
              <Layers className="w-4 h-4" />
            </div>
            Módulos de Estudo
          </CardTitle>
          <p className="text-blue-100 text-xs mt-1">Escolha sua jornada de aprendizado</p>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 p-4">
        {modules.map(module => {
          const IconComponent = getModuleIcon(module.id);
          const gradientColor = getModuleColor(module.id);
          const progress = getModuleProgress(module.id);
          const isSelected = selectedModule === module.id;
          const description = getModuleDescription(module.id);
          const moduleAccessible = isModuleAccessible(module.id);
          const modulePaid = paidModules.includes(module.id);
          const publishedLessons = getPublishedLessons(module.id);
          const publishedCount = publishedLessons.length;
          const hasPublishedContent = publishedCount > 0;
          const fullyAvailable = moduleAccessible && hasPublishedContent;
          const status = !moduleAccessible
            ? 'Bloqueado'
            : !hasPublishedContent
            ? 'Admin'
            : progress >= 100
            ? 'Concluido'
            : progress === 0
            ? 'Comecar'
            : 'Em progresso';
          const counts = getModuleCounts ? getModuleCounts(module.id) : undefined;
          
          return (
            <div key={module.id} className="relative group">
              <Button
                variant={isSelected ? "default" : "outline"}
                className={`relative h-auto w-full overflow-hidden rounded-[18px] p-0 transition-all duration-300 ${
                  isSelected 
                    ? `bg-gradient-to-r ${gradientColor} border-0 text-white shadow-xl ring-1 ring-white/20 transform scale-[1.02]` 
                    : 'border-slate-200 bg-[#f3f6fb] backdrop-blur hover:bg-white hover:shadow-xl hover:border-blue-200'
                }`}
                onClick={() => {
                  onModuleSelect(module.id);
                  setOpenId((prev) => (prev === module.id ? null : module.id));
                }}
              >
                {/* Background pattern */}
                <div className={`absolute inset-0 opacity-10 ${isSelected ? 'bg-white' : 'bg-blue-500'}`} 
                     style={{
                       backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
                       backgroundSize: '20px 20px'
                     }} 
                />
                
                <div className="relative z-10 flex w-full items-stretch justify-between">
                  <div className="flex min-w-0 flex-1 items-center gap-4 p-4">
                    <div className={`grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-[14px] border transition-all duration-300 ${
                      isSelected
                        ? 'border-white/30 bg-white/15 shadow-lg'
                        : 'border-slate-200 bg-white shadow-sm'
                    }`}>
                      <img
                        src={getModuleLogoDataUrl(module.id)}
                        alt={`Logo ${module.name}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 text-left">
                      <div className="flex items-center gap-2">
                        <div className="font-bold text-[1.05rem]">{module.name}</div>
                        {isSelected && (
                          <span className="border border-white/30 bg-white/20 px-1.5 py-0.5 text-[9px] text-white">Selecionado</span>
                        )}
                        {!moduleAccessible && (
                          <span className="inline-flex items-center gap-1 border border-white/20 bg-slate-950/20 px-1.5 py-0.5 text-[9px] text-white">
                            <Lock className="h-2.5 w-2.5" /> Cadeado
                          </span>
                        )}
                      </div>
                      <div className={`text-xs ${isSelected ? 'text-white/90' : 'text-gray-600'}`}>
                        {description}
                      </div>
                      <div className={`text-[10px] mt-0.5 ${isSelected ? 'text-white/80' : 'text-gray-500'}`}>
                        {module.id === 'logic'
                          ? `${Math.round(progress)}% concluido${counts ? ` · ${counts.completed}/${counts.total} licoes` : ''}`
                          : !moduleAccessible
                          ? isLogicCompleted
                            ? modulePaid
                              ? 'Modulo pago aguardando liberacao'
                              : 'Pague 1000 Kz para desbloquear'
                            : 'Conclua Logica primeiro'
                          : !hasPublishedContent
                          ? 'Conteudos serao adicionados pelo admin'
                          : `${Math.round(progress)}% concluido${counts ? ` · ${counts.completed}/${counts.total} licoes` : ''}`}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex min-w-[108px] flex-col items-end justify-center gap-1.5 p-4">
                    <Badge 
                      variant={isSelected ? "secondary" : "secondary"} 
                      className={`px-2 py-0.5 text-[10px] font-semibold tracking-wide ${
                        isSelected 
                          ? 'bg-white/20 text-white border-white/30' 
                          : status === 'Bloqueado'
                          ? 'bg-slate-700 text-white border-0 shadow-md'
                          : status === 'Admin'
                          ? 'bg-violet-600 text-white border-0 shadow-md'
                          : 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-0 shadow-md'
                      }`}
                    >
                      {status}
                    </Badge>
                    
                    {/* Progress bar */}
                    <div className="h-1.5 w-20 overflow-hidden rounded-none bg-black/10">
                      <div 
                        className={`h-full transition-all duration-500 ${
                          isSelected ? 'bg-white' : 'bg-gradient-to-r from-blue-400 to-indigo-500'
                        }`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    {fullyAvailable && (progress > 0 && progress < 100) && (
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); onModuleSelect(module.id); setOpenId(module.id); }}
                        className={`mt-0.5 inline-flex items-center gap-1.5 border px-1.5 py-0.5 text-[10px] transition-colors ${
                          isSelected ? 'border-white/40 text-white/90 hover:bg-white/10' : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        Continuar
                      </button>
                    )}
                  </div>
                </div>
              </Button>

              {/* Dropdown de detalhes */}
              <div className={`grid transition-all duration-300 ease-in-out ${openId === module.id ? 'grid-rows-[1fr] opacity-100 mt-1.5' : 'grid-rows-[0fr] opacity-0'} `}>
                <div className="overflow-hidden">
                  <div className="rounded-none border border-slate-200 bg-white/90 p-3 backdrop-blur">
                    <div className="text-xs text-slate-700 flex items-start justify-between gap-3">
                      <div className="flex-1">
                      {fullyAvailable && counts ? (
                        <>
                          <div><span className="font-medium">Progresso:</span> {Math.round(progress)}% ({counts.completed}/{counts.total} licoes)</div>
                          <div className="text-slate-500 text-[10px]">Clique em Continuar para voltar de onde parou.</div>
                        </>
                      ) : moduleAccessible && !hasPublishedContent ? (
                        <div className="space-y-1.5">
                          <div className="inline-flex items-center gap-1.5 font-medium text-slate-900 text-xs">
                            <ShieldCheck className="h-3.5 w-3.5 text-violet-600" />
                            Conteudo controlado pelo admin
                          </div>
                          <div className="text-slate-600 text-[10px]">Este curso existe, mas os conteudos ainda estao bloqueados.</div>
                          <div className="text-slate-600 text-[10px]">Quando o admin publicar as licoes, elas passam a aparecer aqui.</div>
                        </div>
                      ) : (
                        <div className="space-y-1.5">
                          <div className="font-medium text-slate-900 text-xs">Regras de desbloqueio</div>
                          <div className="text-slate-600 text-[10px]">1. Conclua todo o modulo de Logica.</div>
                          <div className="text-slate-600 text-[10px]">2. Pague a taxa de 1000 Kz para este modulo.</div>
                          <div className="text-slate-600 text-[10px]">3. Depois disso, o modulo sera liberado para estudo.</div>
                        </div>
                      )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setOpenId(null)}
                        className="inline-flex items-center gap-1 border border-slate-300 px-1.5 py-0.5 text-[10px] text-slate-600 hover:bg-slate-50"
                      >
                        Recolher <ChevronDown className={`h-2.5 w-2.5 transition-transform ${openId === module.id ? 'rotate-180' : ''}`} />
                      </button>
                    </div>
                    {!moduleAccessible && module.id !== 'logic' && (
                      <div className="mt-3 flex flex-col gap-2 border-t border-slate-200 pt-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-xs font-semibold text-slate-900">Desbloqueio do modulo</p>
                          <p className="text-[10px] text-slate-500">
                            {isLogicCompleted
                              ? 'Taxa de desbloqueio: 1000 Kz por modulo.'
                              : 'Finalize o modulo de Logica para habilitar o pagamento.'}
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={!canUnlockModule(module.id)}
                          onClick={(e) => {
                            e.stopPropagation();
                            onUnlockModule(module.id);
                          }}
                          className={`inline-flex items-center justify-center gap-1.5 border px-3 py-1.5 text-xs font-semibold transition ${
                            canUnlockModule(module.id)
                              ? 'border-emerald-500 bg-emerald-500 text-white hover:bg-emerald-600'
                              : 'border-slate-300 bg-slate-100 text-slate-400 cursor-not-allowed'
                          }`}
                        >
                          <Unlock className="h-3.5 w-3.5" />
                          {isLogicCompleted ? 'Pagar 1000 Kz' : 'Aguardando Logica'}
                        </button>
                      </div>
                    )}
                    {/* Lista de lições (dropdown) */}
                    {getLessonsForModule && moduleAccessible && (
                      <div className="mt-2.5 space-y-1.5">
                        {getLessonsForModule(module.id).map((lesson) => {
                          const adminPublished = !lesson.isLocked;
                          const unlocked = adminPublished && (isLessonUnlocked ? !!isLessonUnlocked(lesson) : true);
                          return (
                            <div key={lesson.id} className="flex items-center justify-between border border-slate-200 bg-white/70 px-2.5 py-1.5">
                              <div className="flex items-center gap-1.5">
                                {unlocked ? (
                                  <Unlock className="h-3.5 w-3.5 text-emerald-600" />
                                ) : (
                                  <Lock className="h-3.5 w-3.5 text-slate-400" />
                                )}
                                <div className="text-xs text-slate-800">{lesson.title}</div>
                              </div>
                              <button
                                type="button"
                                disabled={!unlocked || !onLessonSelect}
                                onClick={(e) => { e.stopPropagation(); onLessonSelect && onLessonSelect(lesson.id); }}
                                className={`inline-flex items-center gap-1 border px-1.5 py-0.5 text-[10px] transition-colors ${
                                  unlocked ? 'border-emerald-300 text-emerald-700 hover:bg-emerald-50' : 'border-slate-200 text-slate-400 cursor-not-allowed'
                                }`}
                              >
                                <PlayCircle className="h-3.5 w-3.5" /> {unlocked ? 'Abrir' : adminPublished ? 'Bloqueado' : 'Admin'}
                              </button>
                            </div>
                          );
                        })}
                        {moduleAccessible && publishedCount === 0 && (
                          <div className="rounded-none border border-dashed border-slate-300 bg-slate-50 px-3 py-2 text-[10px] text-slate-500">
                            Nenhuma licao foi publicada ainda para este curso.
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};

export default ModuleNavigation;
