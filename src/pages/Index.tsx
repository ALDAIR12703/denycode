
import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { matchPath, useNavigate, useLocation } from 'react-router-dom';
import LoginForm from '../components/Auth/LoginForm';
import RegisterForm from '../components/Auth/RegisterForm';
import Dashboard from '../components/Dashboard/Dashboard';
import LessonView from '../components/Lesson/LessonView';
import CodeGame from '../components/Game/CodeGame';
import { User } from '../types';
import AppFooter from '@/components/Layout/AppFooter';
import { PageLayout } from '@/components/Layout/PageLayout';
import { authUtils } from '../utils/auth';
import { getLessonById, getNextLesson } from '../data/lessons';

type AppState = 'home' | 'auth' | 'dashboard' | 'lesson' | 'game';

const getLessonIdFromPath = (path: string) => {
  const match = matchPath('/lesson/:lessonId', path);
  return match?.params.lessonId ?? null;
};

// Imagens locais (pasta public) para o carrossel da Home
const HOME_IMAGES = [
  '/1711492066607.jpg',
  '/image_1024.jpg',
  '/imag7es.jpg',
  '/programacao_00004.jpg',
  '/imagens-para-o-blog-padrao-1180x787-47.webp',
  '/12830353-codigo-html-em-um-monitor-de-computador-codigo-de-programacao-de-software-e-desenvolvedor-web-foto.jpg',
];

const Index = () => {
  // Inicialização baseada na URL (suporte a HashRouter)
  const getInitialPath = () => {
    let p = window.location.pathname || '/';
    const h = window.location.hash || '';
    if (p === '/' && h.startsWith('#/')) {
      p = h.slice(1); // remove '#'
    }
    return p;
  };
  const initialPath = getInitialPath();
  const initialUser = authUtils.getCurrentUser();
  const [appState, setAppState] = useState<AppState>(
    initialPath.startsWith('/login') || initialPath.startsWith('/register') ? 'auth' :
    initialPath.startsWith('/lesson/') ? 'lesson' :
    initialPath.startsWith('/dashboard') ? 'dashboard' : 'home'
  );
  const [authMode, setAuthMode] = useState<'login' | 'register'>(
    initialPath.startsWith('/register') ? 'register' : 'login'
  );
  const [currentUser, setCurrentUser] = useState<User | null>(initialUser);
  const [isRestoringSession, setIsRestoringSession] = useState(
    initialPath.startsWith('/dashboard') && !initialUser
  );
  const [currentLessonId, setCurrentLessonId] = useState<string | null>(getLessonIdFromPath(initialPath));
  // Estado para o carrossel da Home
  const [homeCarouselIndex, setHomeCarouselIndex] = useState(0);
  // Carrossel de letras no título (Home)
  const letterCarouselWords = ["CODIGO", "PROJETOS", "CARREIRA", "IMPACTO"];
  const [letterWordIndex, setLetterWordIndex] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Restaura sessão do backend (se houver token)
    (async () => {
      if (initialUser) {
        setIsRestoringSession(false);
        return;
      }

      const user = await authUtils.restoreSession();
      if (user) {
        setCurrentUser(user);
        if (initialPath.startsWith('/lesson/')) {
          setCurrentLessonId(getLessonIdFromPath(initialPath));
          setAppState('lesson');
        } else if (initialPath.startsWith('/dashboard')) {
          setAppState('dashboard');
        }
      } else {
        if (initialPath.startsWith('/dashboard') || initialPath.startsWith('/lesson/')) {
          setAppState('auth');
          navigate('/login');
        }
      }
      setIsRestoringSession(false);
    })();
  }, [initialPath, initialUser, navigate]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setAppState('dashboard');
    navigate('/dashboard');
  };

  const handleRegister = (user: User) => {
    setCurrentUser(user);
    setAppState('dashboard');
    navigate('/dashboard');
    toast.success('Conta criada com sucesso!');
  };

  const handleLogout = () => {
    authUtils.logout();
    setCurrentUser(null);
    setAppState('auth');
    navigate('/login');
    toast.success('Você saiu da sua conta.');
  };

  const handleLessonSelect = (lessonId: string) => {
    if (currentUser) {
      const lesson = getLessonById(lessonId);
      const updatedUser = authUtils.updateUserProgress(currentUser.id, {
        currentLesson: lessonId,
        currentModule: lesson?.module ?? currentUser.progress.currentModule,
      });

      if (updatedUser) {
        setCurrentUser(updatedUser);
      }
    }

    setCurrentLessonId(lessonId);
    setAppState('lesson');
    navigate(`/lesson/${lessonId}`);
  };

  const handleGameSelect = () => {
    setAppState('game');
  };

  const handleLessonComplete = () => {
    if (currentUser && currentLessonId) {
      const storedUser = authUtils.getCurrentUser() ?? currentUser;
      const completedLessons = Array.from(new Set([...storedUser.completedLessons, currentLessonId]));
      const updatedUser = authUtils.updateCurrentUser(currentUser.id, { completedLessons });

      if (updatedUser) {
        setCurrentUser(updatedUser);
      }
    }
  };

  const handleNextLesson = () => {
    if (currentLessonId) {
      const nextLesson = getNextLesson(currentLessonId);
      if (nextLesson) {
        if (currentUser) {
          const updatedUser = authUtils.updateUserProgress(currentUser.id, {
            currentLesson: nextLesson.id,
            currentModule: nextLesson.module,
          });

          if (updatedUser) {
            setCurrentUser(updatedUser);
          }
        }

        setCurrentLessonId(nextLesson.id);
        navigate(`/lesson/${nextLesson.id}`);
      } else {
        navigate('/dashboard');
        setAppState('dashboard');
      }
    }
  };

  const handleBackToDashboard = () => {
    setAppState('dashboard');
    navigate('/dashboard');
  };

  // Navegação SPA para o "Home":
  // - Se logado, vai para o dashboard
  // - Se não logado, vai para uma landing simples (home)
  const goHome = () => {
    if (currentUser) {
      setAppState('dashboard');
      navigate('/dashboard');
    } else {
      setAppState('home');
      navigate('/');
    }
  };

  // Sincroniza estado com a URL atual (react-router)
  useEffect(() => {
    // Suporte a HashRouter: quando pathname for '/', usar o hash (ex.: #/login)
    let path = location.pathname;
    if (!path || path === '/') {
      const h = window.location.hash || '';
      if (h.startsWith('#/')) {
        path = h.slice(1); // remove '#'
      }
    }
    if (path.startsWith('/login')) {
      setAuthMode('login');
      setAppState('auth');
      return;
    }
    if (path.startsWith('/register')) {
      setAuthMode('register');
      setAppState('auth');
      return;
    }
    if (path.startsWith('/dashboard')) {
      if (currentUser) {
        setAppState('dashboard');
      } else if (isRestoringSession) {
        return;
      } else {
        setAuthMode('login');
        setAppState('auth');
      }
      return;
    }
    if (path.startsWith('/lesson/')) {
      if (currentUser) {
        setCurrentLessonId(getLessonIdFromPath(path));
        setAppState('lesson');
      } else if (isRestoringSession) {
        return;
      } else {
        setAuthMode('login');
        setAppState('auth');
      }
      return;
    }
    // default
    if (currentUser) {
      setAppState('dashboard');
    } else {
      setAppState('home');
    }
  }, [currentUser, isRestoringSession, location.pathname]);

  // Efeitos do carrossel da Home (precisam ficar no topo e serem condicionais ao estado)
  useEffect(() => {
    if (appState !== 'home') return;
    const id = setInterval(() => {
      setHomeCarouselIndex((i) => (i + 1) % HOME_IMAGES.length);
    }, 4000);
    return () => clearInterval(id);
  }, [appState]);

  // Troca de palavra do carrossel de letras (somente quando em Home)
  useEffect(() => {
    if (appState !== 'home') return;
    const id = setInterval(() => {
      setLetterWordIndex((i) => (i + 1) % letterCarouselWords.length);
    }, 1800);
    return () => clearInterval(id);
  }, [appState, letterCarouselWords.length]);

  // Render based on current state
  if (appState === 'home') {
    const prev = () => setHomeCarouselIndex((i) => (i - 1 + HOME_IMAGES.length) % HOME_IMAGES.length);
    const next = () => setHomeCarouselIndex((i) => (i + 1) % HOME_IMAGES.length);

    return (
      <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden flex flex-col">
        {/* Estilos para animações de fundo */}
        <style>{`
          @keyframes bgGlow { 0%{opacity:.3} 50%{opacity:.6} 100%{opacity:.3} }
          .glow { animation: bgGlow 6s ease-in-out infinite; }
          @keyframes kbZoom { 0% { transform: scale(1); } 100% { transform: scale(1.08); } }
          .kenburns { animation: kbZoom 12s ease-in-out infinite alternate; }
          @keyframes softFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
          }
          .soft-float { animation: softFloat 5.5s ease-in-out infinite; }
          @keyframes gridDrift {
            0% { transform: translate3d(0, 0, 0); }
            100% { transform: translate3d(24px, 24px, 0); }
          }
          .grid-drift { animation: gridDrift 18s linear infinite alternate; }

          /* Gradiente de fundo animado */
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .bg-animated {
            background: radial-gradient(1200px 1200px at 10% 10%, rgba(16,185,129,0.25), transparent 60%),
                        radial-gradient(1000px 1000px at 90% 20%, rgba(6,182,212,0.25), transparent 60%),
                        radial-gradient(1000px 1000px at 20% 90%, rgba(59,130,246,0.25), transparent 60%),
                        linear-gradient(-45deg, #0f172a, #0b1220, #0f172a, #0b1220);
            background-size: 400% 400%;
            animation: gradientShift 16s ease-in-out infinite;
          }

          /* Ícones gamer flutuando */
          @keyframes floatAcross {
            0% { transform: translateX(-10%) translateY(0) rotate(0deg); opacity: 0; }
            10% { opacity: .6; }
            50% { transform: translateX(50vw) translateY(-10px) rotate(10deg); }
            100% { transform: translateX(110%) translateY(0) rotate(0deg); opacity: 0; }
          }
          .icon-float {
            animation: floatAcross var(--dur, 18s) linear infinite;
          }

          /* Outras animações flutuantes */
          @keyframes floatUp {
            0% { transform: translateY(20px); opacity: 0; }
            10% { opacity: .5; }
            50% { transform: translateY(-10px); }
            100% { transform: translateY(-40px); opacity: 0; }
          }
          .float-up { animation: floatUp var(--dur, 10s) ease-in-out infinite; }

          @keyframes floatDiag {
            0% { transform: translate(-10px, 10px) rotate(0deg); }
            50% { transform: translate(10px, -10px) rotate(6deg); }
            100% { transform: translate(-10px, 10px) rotate(0deg); }
          }
          .float-diag { animation: floatDiag var(--dur, 8s) ease-in-out infinite; }

          @keyframes spinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          .spin-slow { animation: spinSlow var(--dur, 18s) linear infinite; }

          @keyframes zigzag {
            0% { transform: translateX(-10%) translateY(0); }
            25% { transform: translateX(-5%) translateY(-6px); }
            50% { transform: translateX(0%) translateY(0); }
            75% { transform: translateX(5%) translateY(6px); }
            100% { transform: translateX(10%) translateY(0); }
          }
          .zigzag { animation: zigzag var(--dur, 7s) ease-in-out infinite; }

          @keyframes pulseGlow { 0%, 100% { opacity: .15; transform: scale(1); } 50% { opacity: .45; transform: scale(1.08); } }
          .pulse { animation: pulseGlow var(--dur, 4.6s) ease-in-out infinite; }

          .particle { width: 8px; height: 8px; border-radius: 9999px; filter: blur(1px); }
          .particle-sm { width: 4px; height: 4px; }
          .particle-lg { width: 12px; height: 12px; filter: blur(2px); }

          /* Animação das letras do carrossel */
          @keyframes letterPopIn {
            0% { opacity: 0; transform: translateY(14px) scale(0.98); }
            100% { opacity: 1; transform: translateY(0) scale(1); }
          }
          .letter {
            display: inline-block;
            animation: letterPopIn 420ms ease forwards;
          }
        `}</style>

        {/* Fundo animado com gradiente e ícones */}
        <div className="absolute inset-0 -z-10 overflow-hidden bg-animated pointer-events-none">
          <div
            className="absolute inset-0 opacity-[0.14] grid-drift"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
              backgroundSize: '72px 72px',
            }}
          />
          {/* Ícones gamer distribuídos e animados */}
          <div className="absolute inset-0 pointer-events-none select-none">
            {/* Linha 1 - indo da esquerda para direita */}
            <span className="absolute top-[10%] left-[-8%] text-5xl text-white/25 icon-float" style={{ ['--dur' as any]: '22s' }}>🎮</span>
            <span className="absolute top-[28%] left-[-10%] text-4xl text-white/25 icon-float" style={{ ['--dur' as any]: '26s' }}>🕹️</span>
            <span className="absolute top-[70%] left-[-12%] text-5xl text-white/25 icon-float" style={{ ['--dur' as any]: '24s' }}>👾</span>
            <span className="absolute top-[85%] left-[-14%] text-4xl text-white/25 icon-float" style={{ ['--dur' as any]: '20s' }}>💾</span>

            {/* Símbolos de código flutuando sutilmente */}
            <span className="absolute left-[8%] top-[18%] text-white/30 text-3xl float-diag" style={{ ['--dur' as any]: '7s' }}>{`</>`}</span>
            <span className="absolute right-[12%] top-[24%] text-white/25 text-4xl float-diag" style={{ ['--dur' as any]: '9s' }}>{`{}`}</span>
            <span className="absolute left-[16%] bottom-[18%] text-white/25 text-3xl float-diag" style={{ ['--dur' as any]: '8s' }}>[ ]</span>
            <span className="absolute right-[18%] bottom-[22%] text-white/25 text-2xl float-diag" style={{ ['--dur' as any]: '6s' }}>( )</span>
            <span className="absolute left-[38%] top-[12%] text-white/30 text-2xl zigzag" style={{ ['--dur' as any]: '6.6s' }}>;</span>
            <span className="absolute left-[42%] bottom-[12%] text-white/25 text-2xl zigzag" style={{ ['--dur' as any]: '7.2s' }}>:</span>

            {/* Formas girando lentamente */}
            <span className="absolute left-[55%] top-[20%] text-white/15 text-6xl spin-slow" style={{ ['--dur' as any]: '28s' }}>✦</span>
            <span className="absolute left-[72%] top-[36%] text-white/15 text-5xl spin-slow" style={{ ['--dur' as any]: '32s' }}>✧</span>
            <span className="absolute left-[64%] bottom-[28%] text-white/15 text-6xl spin-slow" style={{ ['--dur' as any]: '30s' }}>✶</span>

            {/* Partículas brilhantes pulsando */}
            <span className="particle particle-sm absolute left-[12%] top-[30%] bg-emerald-400/60 pulse" style={{ ['--dur' as any]: '4s' }} />
            <span className="particle absolute left-[22%] top-[64%] bg-cyan-400/50 pulse" style={{ ['--dur' as any]: '5.2s' }} />
            <span className="particle particle-lg absolute left-[34%] top-[46%] bg-sky-400/40 pulse" style={{ ['--dur' as any]: '6s' }} />
            <span className="particle particle-sm absolute left-[46%] top-[22%] bg-emerald-400/50 pulse" style={{ ['--dur' as any]: '3.6s' }} />
            <span className="particle absolute left-[58%] top-[72%] bg-fuchsia-400/40 pulse" style={{ ['--dur' as any]: '5.6s' }} />
            <span className="particle particle-sm absolute left-[68%] top-[18%] bg-cyan-400/50 pulse" style={{ ['--dur' as any]: '4.8s' }} />
            <span className="particle absolute left-[78%] top-[42%] bg-emerald-400/50 pulse" style={{ ['--dur' as any]: '6.2s' }} />
            <span className="particle particle-lg absolute left-[88%] top-[60%] bg-sky-400/40 pulse" style={{ ['--dur' as any]: '7s' }} />

            {/* Itens subindo devagar */}
            <span className="absolute left-[8%] bottom-[8%] text-white/25 text-4xl float-up" style={{ ['--dur' as any]: '10s' }}>⚙️</span>
            <span className="absolute left-[26%] bottom-[14%] text-white/25 text-3xl float-up" style={{ ['--dur' as any]: '11s' }}>💡</span>
            <span className="absolute left-[50%] bottom-[10%] text-white/25 text-4xl float-up" style={{ ['--dur' as any]: '12s' }}>☕</span>
            <span className="absolute left-[74%] bottom-[16%] text-white/25 text-3xl float-up" style={{ ['--dur' as any]: '9s' }}>🧩</span>
          </div>
          {/* camada escura sutil */}
          <div className="absolute inset-0 bg-slate-950/50 pointer-events-none" />
        </div>

        {/* Blobs neon sutis */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl glow" />
          <div className="absolute bottom-0 -right-24 h-[28rem] w-[28rem] rounded-full bg-cyan-500/20 blur-3xl glow" />
        </div>

        {/* Header */}
        <header className="relative z-20 flex items-center justify-between px-6 md:px-10 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-none border border-emerald-400/40 bg-white/10 text-sm font-black tracking-[0.3em] text-emerald-300 shadow-[0_0_30px_rgba(16,185,129,0.25)] backdrop-blur-md">
              DC
            </div>
            <div>
              <span className="block text-xl font-semibold tracking-[0.25em] text-white">DENYCODY</span>
              <span className="block text-xs uppercase tracking-[0.35em] text-white/50">Code. Build. Evolve.</span>
            </div>
          </div>
          <nav className="flex items-center gap-3">
            {currentUser ? (
              <>
                <span className="text-sm md:text-base text-white/80">Olá, <span className="font-semibold">{currentUser.name}</span></span>
                <button
                  type="button"
                  onClick={() => { setAppState('dashboard'); navigate('/dashboard'); }}
                  className="px-4 py-2 rounded-none border border-white/20 hover:border-white/40 hover:bg-white/5 transition"
                >Dashboard</button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-none bg-rose-500 hover:bg-rose-600 text-white transition"
                >Sair</button>
              </>
            ) : (
              <>
                <button type="button"
                  onClick={() => { setAuthMode('login'); setAppState('auth'); navigate('/login'); }}
                  className="px-4 py-2 rounded-none border border-white/20 hover:border-white/40 hover:bg-white/5 transition"
                >Entrar</button>
                <button
                  type="button" onClick={() => { setAuthMode('register'); setAppState('auth'); navigate('/register'); }}
                  className="px-4 py-2 rounded-none bg-emerald-500 hover:bg-emerald-600 text-white transition"
                >Criar conta</button>
              </>
            )}
          </nav>
        </header>

        {/* Hero + Carrossel */}
        <main className="relative z-20 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-6 pb-14 pt-4 md:px-10 md:pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pt-10">
          <section className="text-left">
            <div className="inline-flex items-center gap-2 rounded-none border border-white/15 bg-white/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
              Sistema de ensino de programacao
            </div>

            <div className="mt-6 max-w-3xl">
              <h1 className="text-5xl font-black leading-none tracking-tight text-white sm:text-6xl xl:text-7xl">
                <span className="block bg-gradient-to-r from-white via-emerald-100 to-cyan-200 bg-clip-text text-transparent">
                  DENYCODY
                </span>
                <span className="mt-3 block text-2xl font-semibold leading-snug text-slate-200 sm:text-3xl xl:text-4xl">
                  Aprenda, pratique e construa seu
                  <span className="ml-3 inline-block text-emerald-400">
                    {letterCarouselWords[letterWordIndex].split("").map((ch, i) => (
                      <span key={`${letterWordIndex}-${i}`} className="letter" style={{ animationDelay: `${i * 60}ms` }}>{ch}</span>
                    ))}
                  </span>
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                O sistema DENYCODY foi desenvolvido para ajudar no aprendizado de programacao com uma experiencia pratica, organizada e acessivel, reunindo conteudos, desafios e recursos que apoiam sua evolucao passo a passo.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <button
                type="button"
                onClick={() => { setAuthMode('register'); setAppState('auth'); navigate('/register'); }}
                className="rounded-none bg-emerald-500 px-8 py-4 text-base font-bold text-white shadow-[0_20px_60px_rgba(16,185,129,0.35)] transition-all hover:-translate-y-1 hover:bg-emerald-400"
              >
                Entrar na DENYCODY
              </button>
              <button
                type="button"
                onClick={() => { setAuthMode('login'); setAppState('auth'); navigate('/login'); }}
                className="rounded-none border border-white/15 bg-white/6 px-8 py-4 text-base font-bold text-white backdrop-blur-md transition-all hover:-translate-y-1 hover:border-white/35 hover:bg-white/10"
              >
                Ja tenho conta
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-none border border-white/10 bg-white/8 p-5 backdrop-blur-md">
                <p className="text-sm uppercase tracking-[0.22em] text-white/45">Experiencia</p>
                <p className="mt-3 text-2xl font-bold text-white">Visual premium</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">Apresentacao visual mais forte para mostrar o sistema logo na primeira tela.</p>
              </div>
              <div className="rounded-none border border-white/10 bg-white/8 p-5 backdrop-blur-md">
                <p className="text-sm uppercase tracking-[0.22em] text-white/45">Aprendizado</p>
                <p className="mt-3 text-2xl font-bold text-white">Desafios reais</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">Conteudos, desafios e apoio continuo para aprender programacao com clareza.</p>
              </div>
              <div className="rounded-none border border-white/10 bg-white/8 p-5 backdrop-blur-md">
                <p className="text-sm uppercase tracking-[0.22em] text-white/45">Marca</p>
                <p className="mt-3 text-2xl font-bold text-white">DENYCODY</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">Marca forte e comunicacao mais clara sobre o objetivo do sistema.</p>
              </div>
            </div>
          </section>

          <section className="relative">
            <div className="absolute -left-10 top-10 h-36 w-36 rounded-full bg-emerald-400/20 blur-3xl" />
            <div className="absolute -right-6 bottom-0 h-44 w-44 rounded-full bg-cyan-400/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-none border border-white/10 bg-slate-900/65 p-4 shadow-[0_30px_120px_rgba(2,8,23,0.75)] backdrop-blur-xl">
              <div className="rounded-none border border-white/10 bg-slate-950/80 p-3">
                <div className="mb-3 flex items-center justify-between px-2">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-400" />
                    <span className="h-3 w-3 rounded-full bg-amber-300" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400" />
                  </div>
                  <span className="rounded-none border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-300">
                    Sistema DENYCODY
                  </span>
                </div>

                <div className="relative overflow-hidden rounded-none border border-white/10 bg-slate-900">
                  <img
                    src={HOME_IMAGES[homeCarouselIndex]}
                    alt="Apresentacao do sistema DENYCODY"
                    className="h-[420px] w-full object-cover kenburns opacity-70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-slate-950/10" />

                  <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
                    <div className="rounded-none border border-white/10 bg-slate-950/60 px-4 py-3 backdrop-blur-md">
                      <p className="text-xs uppercase tracking-[0.28em] text-white/45">Brand</p>
                      <p className="mt-2 text-xl font-bold text-white">DENYCODY</p>
                    </div>
                    <div className="soft-float rounded-none border border-white/10 bg-white/10 px-4 py-3 text-right backdrop-blur-md">
                      <p className="text-xs uppercase tracking-[0.28em] text-white/45">Destaque</p>
                      <p className="mt-2 text-sm font-semibold text-emerald-300">Interface mais bonita</p>
                    </div>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="rounded-none border border-white/10 bg-slate-950/70 p-5 backdrop-blur-md">
                      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                        <div>
                          <p className="text-xs uppercase tracking-[0.32em] text-emerald-300">Apresentacao do sistema</p>
                          <h2 className="mt-3 text-3xl font-black text-white">Conheca o sistema DENYCODY</h2>
                          <p className="mt-3 max-w-lg text-sm leading-6 text-slate-300">
                            Um sistema criado para ajudar no aprendizado de programacao com interface intuitiva, conteudo organizado e recursos que incentivam a pratica constante.
                          </p>
                        </div>
                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={prev}
                            className="rounded-none border border-white/10 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                          >
                            Anterior
                          </button>
                          <button
                            type="button"
                            onClick={next}
                            className="rounded-none bg-emerald-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
                          >
                            Proxima
                          </button>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-4">
                        <div className="flex gap-2">
                          {HOME_IMAGES.map((_, index) => (
                            <button
                              key={index}
                              type="button"
                              onClick={() => setHomeCarouselIndex(index)}
                              aria-label={`Ir para slide ${index + 1}`}
                              className={`h-2.5 rounded-none transition-all ${homeCarouselIndex === index ? 'w-8 bg-emerald-400' : 'w-2.5 bg-white/30 hover:bg-white/60'}`}
                            />
                          ))}
                        </div>
                        <div className="rounded-none border border-white/10 px-3 py-1 text-xs text-white/60">
                          Slide {homeCarouselIndex + 1} de {HOME_IMAGES.length}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pointer-events-none absolute -bottom-6 left-6 right-6 hidden rounded-none border border-cyan-400/15 bg-slate-950/75 p-4 shadow-[0_18px_50px_rgba(6,182,212,0.18)] backdrop-blur-md md:block">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-cyan-300">Snippet</p>
                    <p className="mt-2 text-sm text-white/75">Sistema pronto para apresentar sua proposta de ensino de programacao.</p>
                  </div>
                  <code className="text-sm text-emerald-300">const brand = "DENYCODY";</code>
                </div>
              </div>
            </div>
          </section>
        </main>
        <AppFooter />
      </div>
    );
  }
  if (appState === 'auth') {
    return (
      <div className="min-h-screen flex flex-col">
        {/* Estilos para animações do lado direito */}
        <style>{`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-gradient {
            background: linear-gradient( -45deg, #0ea5e9, #6366f1, #a855f7, #06b6d4 );
            background-size: 400% 400%;
            animation: gradientShift 12s ease infinite;
          }
          /* Lado esquerdo: gradiente gamer verde/azul */
          .animate-gradient-left {
            background: linear-gradient(-45deg, #22c55e, #10b981, #06b6d4, #0ea5e9, #1d4ed8);
            background-size: 400% 400%;
            animation: gradientShift 16s ease infinite;
          }
          @keyframes floatSlow {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
            100% { transform: translateY(0px); }
          }
          .float-slow { animation: floatSlow 6s ease-in-out infinite; }
        `}</style>
        {/* Conteúdo principal Auth */}
        <div className="flex flex-1">
        {/* Lado esquerdo: apresentação do sistema */}
        <div className="relative hidden md:flex w-1/2 overflow-hidden">
          {/* Fundo gamer com gradiente animado */}
          <div className="absolute inset-0 animate-gradient-left opacity-90" />
          {/* Blobs neon verdes/azuis */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-16 -left-10 h-64 w-64 rounded-full bg-emerald-400 blur-3xl opacity-30" />
            <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-400 blur-3xl opacity-30" />
            <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 h-72 w-72 rounded-full bg-sky-500 blur-3xl opacity-20" />
          </div>
          <div className="relative flex h-full w-full flex-col justify-between p-10">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-none border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-white/85 backdrop-blur-md">
                Sistema DENYCODY
              </div>
              <h2 className="mt-6 text-5xl font-black leading-tight text-white">
                Aprenda programacao em uma plataforma moderna, pratica e acessivel.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-7 text-white/80">
                Acesse cursos, videoaulas, desafios, projetos reais, editor online semelhante ao VS Code e recursos inteligentes para evoluir diretamente no navegador.
              </p>
            </div>

            <div className="grid max-w-xl grid-cols-1 gap-4 lg:grid-cols-3">
              <div className="rounded-none border border-white/15 bg-white/10 p-5 backdrop-blur-md">
                <p className="text-xs uppercase tracking-[0.22em] text-white/60">Recursos</p>
                <p className="mt-3 text-lg font-bold text-white">Cursos e trilhas</p>
              </div>
              <div className="rounded-none border border-white/15 bg-white/10 p-5 backdrop-blur-md">
                <p className="text-xs uppercase tracking-[0.22em] text-white/60">Pratica</p>
                <p className="mt-3 text-lg font-bold text-white">Editor online e desafios</p>
              </div>
              <div className="rounded-none border border-white/15 bg-white/10 p-5 backdrop-blur-md">
                <p className="text-xs uppercase tracking-[0.22em] text-white/60">Evolucao</p>
                <p className="mt-3 text-lg font-bold text-white">IA, progresso e certificados</p>
              </div>
            </div>
          </div>
        </div>

        {/* Lado direito: formulário de autenticação */}
        <div className="relative flex w-full items-center justify-center overflow-hidden p-4 md:w-1/2 md:p-8">
          {/* Camada de fundo com gradiente animado */}
          <div className="absolute inset-0 animate-gradient opacity-80" />
          {/* Shapes neon decorativos */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-10 -left-10 h-56 w-56 rounded-full bg-cyan-400 blur-3xl opacity-30" />
            <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-fuchsia-500 blur-3xl opacity-30" />
          </div>
          {/* Ícones/elementos flutuantes estilo dev/gamer */}
          <div className="pointer-events-none absolute inset-0">
            <span className="absolute left-10 top-16 text-white/70 text-3xl md:text-5xl float-slow">{`</>`}</span>
            <span className="absolute right-12 top-28 text-white/70 text-2xl md:text-4xl float-slow" style={{ animationDelay: '0.8s' }}>{`{}`}</span>
            <span className="absolute left-1/3 bottom-24 text-white/70 text-4xl md:text-6xl float-slow" style={{ animationDelay: '1.6s' }}>⚡</span>
            <span className="absolute right-1/4 bottom-10 text-white/70 text-3xl md:text-5xl float-slow" style={{ animationDelay: '2.2s' }}>🕹️</span>
            <span className="absolute left-1/5 top-1/2 text-white/70 text-2xl md:text-4xl float-slow" style={{ animationDelay: '3s' }}>☕</span>
          </div>

          {/* Botão Voltar ao Home */}
          <button
            onClick={goHome}
            className="absolute right-4 top-4 z-10 rounded-none bg-black/40 px-4 py-2 text-white backdrop-blur transition hover:bg-black/60"
          >
            ← Voltar ao Home
          </button>

          <div className="relative z-10 w-full max-w-md">
            <div className="mb-5 rounded-none border border-white/15 bg-black/25 px-5 py-4 text-white backdrop-blur-md">
              <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/80">
                {authMode === 'login' ? 'Acesso ao sistema' : 'Criacao de conta'}
              </p>
              <p className="mt-2 text-sm leading-6 text-white/80">
                {authMode === 'login'
                  ? 'Entre para continuar seus cursos, acompanhar seu progresso e usar os recursos da plataforma.'
                  : 'Crie sua conta para acessar cursos, editor online, desafios e recursos inteligentes da plataforma.'}
              </p>
            </div>
            {authMode === 'login' ? (
              <LoginForm
                onLogin={handleLogin}
                onSwitchToRegister={() => setAuthMode('register')}
              />
            ) : (
              <RegisterForm
                onRegister={handleRegister}
                onSwitchToLogin={() => setAuthMode('login')}
              />
            )}
          </div>
        </div>
        </div>
        <AppFooter />
      </div>
    );
  }

  if (appState === 'game' && currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <div className="p-4">
          <button
            onClick={handleBackToDashboard}
            className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            ← Voltar ao Dashboard
          </button>
        </div>
        <CodeGame />
        <AppFooter />
      </div>
    );
  }

  if (appState === 'lesson' && currentUser && currentLessonId) {
    const lesson = getLessonById(currentLessonId);
    if (!lesson) {
      return <div>Lição não encontrada</div>;
    }

    return (
      <PageLayout user={currentUser}>
        <LessonView
          lesson={lesson}
          user={currentUser}
          onComplete={handleLessonComplete}
          onNext={handleNextLesson}
        />
      </PageLayout>
    );
  }

  if (appState === 'dashboard' && currentUser) {
    return (
      <Dashboard
        user={currentUser}
        onLessonSelect={handleLessonSelect}
        onGameSelect={handleGameSelect}
        onLogout={handleLogout}
      />
    );
  }

  if (isRestoringSession && location.pathname.startsWith('/dashboard')) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-200">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 rounded-full border-2 border-emerald-400/60 border-t-transparent animate-spin" />
          <div className="text-sm text-slate-400">Restaurando sessao...</div>
        </div>
      </div>
    );
  }

  return <div>Carregando...</div>;
};

export default Index;
