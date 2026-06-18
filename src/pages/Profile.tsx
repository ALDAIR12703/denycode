import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import type { Post, User } from '@/types';
import { authUtils } from '@/utils/auth';
import { createPost, getPosts } from '@/utils/posts';
import { socialUtils, type SocialProfileSettings } from '@/utils/social';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Switch } from '@/components/ui/switch';
import {
  Camera,
  CheckCircle2,
  Edit3,
  EyeOff,
  Flame,
  Globe2,
  Lock,
  MapPin,
  Settings,
  Share2,
  Shield,
  Sparkles,
  Users,
  UserMinus,
  XCircle,
} from 'lucide-react';
import DashboardHeader from '@/components/Dashboard/DashboardHeader';
import QuickSidebar from '@/components/Dashboard/QuickSidebar';
import ProfileCard from '@/components/Dashboard/ProfileCard';
import AppFooter from '@/components/Layout/AppFooter';
import PostCard from '@/components/Feed/PostCard';

interface ProfileStats {
  postsCount: number;
  connectionsCount: number;
  blockedCount: number;
  level: number;
}

const parseSkills = (value: string) =>
  value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [activeTab, setActiveTab] = useState('timeline');
  const [showSettings, setShowSettings] = useState(false);
  const [shareLoading, setShareLoading] = useState(false);
  const [learningStatus, setLearningStatus] = useState(
    'Hoje revisei estruturas de repeticao, organizei meus estudos e avancei na primeira licao de logica.'
  );
  const [profileSettings, setProfileSettings] = useState<SocialProfileSettings>({
    bio: '',
    location: '',
    headline: '',
    skills: [],
    privateProfile: false,
    privatePosts: false,
  });
  const [skillsInput, setSkillsInput] = useState('');

  useEffect(() => {
    (async () => {
      const restoredUser = await authUtils.restoreSession();
      if (!restoredUser) {
        navigate('/login');
        return;
      }

      setUser(restoredUser);
    })();
  }, [navigate]);

  useEffect(() => {
    if (!user) return;

    const settings = socialUtils.getProfileSettings(user.id);
    setProfileSettings(settings);
    setSkillsInput(settings.skills.join(', '));

    try {
      const profileStr = localStorage.getItem(`profile_${user.email}`);
      if (!profileStr) return;
      const parsed = JSON.parse(profileStr);
      if (typeof parsed?.avatar_url === 'string') {
        setAvatarUrl(parsed.avatar_url);
      }
    } catch {
      // Mantem o perfil renderizando mesmo se o storage estiver corrompido.
    }
  }, [user]);

  useEffect(() => {
    if (!user) return;
    const mine = getPosts().filter((post) => String(post.author.id) === user.id);
    setPosts(mine);
  }, [user]);

  const networkStudents = useMemo(() => {
    if (!user) return [];
    return socialUtils.getPlatformStudents(user.id);
  }, [user, posts]);

  const connectedStudents = useMemo(
    () => networkStudents.filter((student) => student.inviteStatus === 'connected'),
    [networkStudents]
  );

  const blockedStudents = useMemo(() => {
    if (!user) return [];
    return socialUtils.getBlockedUsers(user.id);
  }, [user, posts, showSettings]);

  const stats: ProfileStats = useMemo(
    () => ({
      postsCount: posts.length,
      connectionsCount: connectedStudents.length,
      blockedCount: blockedStudents.length,
      level: 1 + Math.floor(posts.length / 4),
    }),
    [blockedStudents.length, connectedStudents.length, posts.length]
  );

  const refreshPosts = () => {
    if (!user) return;
    const mine = getPosts().filter((post) => String(post.author.id) === user.id);
    setPosts(mine);
  };

  const handleAvatarChange = (file: File | null) => {
    if (!file || !user) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl) return;

      setAvatarUrl(dataUrl);
      localStorage.setItem(`profile_${user.email}`, JSON.stringify({ avatar_url: dataUrl }));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfileSettings = () => {
    if (!user) return;

    const nextSettings: SocialProfileSettings = {
      ...profileSettings,
      skills: parseSkills(skillsInput),
    };

    socialUtils.updateProfileSettings(user.id, nextSettings);
    setProfileSettings(nextSettings);
    setShowSettings(false);
    toast.success('Configuracoes do perfil atualizadas.');
  };

  const handleQuickPrivacyChange = (updates: Partial<SocialProfileSettings>) => {
    if (!user) return;

    const nextSettings = {
      ...profileSettings,
      ...updates,
    };

    setProfileSettings(nextSettings);
    socialUtils.updateProfileSettings(user.id, nextSettings);
  };

  const handleShareLearningStatus = async () => {
    if (!user || !learningStatus.trim()) {
      toast.error('Escreva seu resumo de aprendizado antes de compartilhar.');
      return;
    }

    setShareLoading(true);
    try {
      await createPost({
        content: [
          'Atualizacao de aprendizado do dia',
          '',
          learningStatus.trim(),
          '',
          `Modulo atual: ${user.progress.currentModule}`,
          `Licao atual: ${user.progress.currentLesson}`,
        ].join('\n'),
        type: 'achievement',
      });

      refreshPosts();
      toast.success('Status compartilhado com a sua rede.');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Nao foi possivel compartilhar o status.');
    } finally {
      setShareLoading(false);
    }
  };

  const handleUnblock = (blockedUserId: string) => {
    if (!user) return;
    socialUtils.unblockUser(user.id, blockedUserId);
    toast.success('Perfil desbloqueado com sucesso.');
    setShowSettings(false);
    refreshPosts();
  };

  const handleLogout = () => {
    authUtils.logout();
    setUser(null);
    navigate('/login');
  };

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        Carregando perfil...
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-0 top-0 h-96 w-96 -translate-x-48 -translate-y-48 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 blur-2xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 translate-x-40 translate-y-40 rounded-full bg-gradient-to-tl from-green-400/20 to-cyan-400/20 blur-2xl" />
      </div>

      <DashboardHeader user={user} onLogout={handleLogout} />
      <QuickSidebar />

      <div className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-6 py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          <div className="space-y-6">
            <ProfileCard user={user} />

            <Card className="space-y-4 p-4">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-slate-700" />
                <h3 className="text-sm font-semibold text-slate-900">Privacidade rapida</h3>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 p-3">
                  <div>
                    <div className="text-sm font-medium text-slate-800">Perfil privado</div>
                    <div className="text-xs text-slate-500">Somente conexoes veem os detalhes do seu perfil.</div>
                  </div>
                  <Switch
                    checked={profileSettings.privateProfile}
                    onCheckedChange={(checked) => handleQuickPrivacyChange({ privateProfile: checked })}
                  />
                </div>

                <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 p-3">
                  <div>
                    <div className="text-sm font-medium text-slate-800">Posts privados</div>
                    <div className="text-xs text-slate-500">Somente conexoes veem suas publicacoes.</div>
                  </div>
                  <Switch
                    checked={profileSettings.privatePosts}
                    onCheckedChange={(checked) => handleQuickPrivacyChange({ privatePosts: checked })}
                  />
                </div>
              </div>
            </Card>
          </div>

          <div className="space-y-4 lg:col-span-3">
            <Card className="overflow-hidden">
              <div className="relative h-44 bg-gradient-to-r from-sky-500 via-indigo-500 to-fuchsia-500">
                <div className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/30 px-3 py-1 text-xs font-semibold text-white">
                  Estilo rede social
                </div>
              </div>

              <div className="px-5 pb-6 sm:px-6">
                <div className="-mt-14 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <div className="flex items-end gap-4">
                    <div className="relative">
                      <Avatar className="h-24 w-24 border-4 border-white shadow-lg">
                        {avatarUrl ? (
                          <AvatarImage src={avatarUrl} alt={user.name} />
                        ) : (
                          <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-sky-500 text-2xl font-bold text-white">
                            {user.name.slice(0, 1).toUpperCase()}
                          </AvatarFallback>
                        )}
                      </Avatar>
                      <label className="absolute bottom-0 right-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-900 text-white shadow-md">
                        <Camera className="h-4 w-4" />
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(event) => handleAvatarChange(event.target.files?.[0] || null)}
                        />
                      </label>
                    </div>

                    <div className="space-y-1 pb-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h1 className="text-2xl font-bold text-slate-900">{user.name}</h1>
                        <Badge className="bg-emerald-500 text-white">Nivel {stats.level}</Badge>
                        {profileSettings.privateProfile && (
                          <Badge variant="secondary" className="gap-1">
                            <Lock className="h-3.5 w-3.5" />
                            Perfil privado
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm font-medium text-slate-600">{profileSettings.headline}</p>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                        <span>@{user.email.split('@')[0]}</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {profileSettings.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm" onClick={() => setShowSettings((value) => !value)}>
                      <Edit3 className="mr-2 h-4 w-4" />
                      {showSettings ? 'Fechar edicao' : 'Editar perfil'}
                    </Button>
                  </div>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-4">
                  <div className="rounded-2xl bg-slate-50 p-3">
                    <div className="text-[11px] uppercase tracking-wide text-slate-500">Posts</div>
                    <div className="mt-1 text-lg font-bold text-slate-900">{stats.postsCount}</div>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-3">
                    <div className="text-[11px] uppercase tracking-wide text-slate-500">Conexoes</div>
                    <div className="mt-1 text-lg font-bold text-slate-900">{stats.connectionsCount}</div>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-3">
                    <div className="text-[11px] uppercase tracking-wide text-slate-500">Bloqueados</div>
                    <div className="mt-1 text-lg font-bold text-slate-900">{stats.blockedCount}</div>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-3">
                    <div className="text-[11px] uppercase tracking-wide text-slate-500">Licao atual</div>
                    <div className="mt-1 text-sm font-bold text-slate-900">{user.progress.currentLesson}</div>
                  </div>
                </div>

                <div className="mt-4 rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <Sparkles className="h-4 w-4 text-amber-500" />
                    Sobre mim
                  </div>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-slate-700">{profileSettings.bio}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {profileSettings.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {showSettings && (
                  <div className="mt-4 space-y-4 rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                      <Settings className="h-4 w-4" />
                      Configuracoes do perfil
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-slate-600">Headline</label>
                        <Input
                          value={profileSettings.headline}
                          onChange={(event) =>
                            setProfileSettings((value) => ({ ...value, headline: event.target.value }))
                          }
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-slate-600">Localizacao</label>
                        <Input
                          value={profileSettings.location}
                          onChange={(event) =>
                            setProfileSettings((value) => ({ ...value, location: event.target.value }))
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-600">Bio</label>
                      <Textarea
                        rows={4}
                        value={profileSettings.bio}
                        onChange={(event) =>
                          setProfileSettings((value) => ({ ...value, bio: event.target.value }))
                        }
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-600">Habilidades</label>
                      <Input
                        value={skillsInput}
                        onChange={(event) => setSkillsInput(event.target.value)}
                        placeholder="javascript, logica, react"
                      />
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3">
                        <div>
                          <div className="text-sm font-medium text-slate-800">Perfil privado</div>
                          <div className="text-xs text-slate-500">Esconde detalhes para quem nao e conexao.</div>
                        </div>
                        <Switch
                          checked={profileSettings.privateProfile}
                          onCheckedChange={(checked) =>
                            setProfileSettings((value) => ({ ...value, privateProfile: checked }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3">
                        <div>
                          <div className="text-sm font-medium text-slate-800">Posts privados</div>
                          <div className="text-xs text-slate-500">Mostra suas publicacoes so para conexoes.</div>
                        </div>
                        <Switch
                          checked={profileSettings.privatePosts}
                          onCheckedChange={(checked) =>
                            setProfileSettings((value) => ({ ...value, privatePosts: checked }))
                          }
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Button onClick={handleSaveProfileSettings} size="sm">
                        <CheckCircle2 className="mr-2 h-4 w-4" />
                        Salvar
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => setShowSettings(false)}>
                        <XCircle className="mr-2 h-4 w-4" />
                        Cancelar
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </Card>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
                <TabsTrigger value="rede">Minha rede</TabsTrigger>
                <TabsTrigger value="bloqueados">Bloqueados</TabsTrigger>
                <TabsTrigger value="mais">Mais</TabsTrigger>
              </TabsList>

              <TabsContent value="timeline" className="space-y-4">
                <Card className="overflow-hidden">
                  <div className="border-b border-slate-200 bg-gradient-to-r from-[#1877f2] to-cyan-500 px-5 py-4 text-white">
                    <div className="text-lg font-bold">Status do aprendizado (hoje)</div>
                    <div className="text-sm text-white/80">Resuma o que voce aprendeu e compartilhe com a sua rede.</div>
                  </div>

                  <div className="space-y-4 p-5">
                    <div className="grid gap-3 md:grid-cols-[1.3fr_0.7fr]">
                      <div className="space-y-3">
                        <Textarea
                          value={learningStatus}
                          onChange={(event) => setLearningStatus(event.target.value)}
                          className="min-h-[150px]"
                          placeholder="Exemplo: hoje aprendi sobre variaveis, estruturas de decisao e consegui resolver meu primeiro exercicio."
                        />
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="secondary">Modulo {user.progress.currentModule}</Badge>
                          <Badge variant="secondary">Licao {user.progress.currentLesson}</Badge>
                          <Badge variant="secondary">Foco do dia</Badge>
                        </div>
                      </div>

                      <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                        <div className="text-sm font-semibold text-slate-900">Como fica melhor</div>
                        <ul className="mt-3 space-y-2 text-sm text-slate-600">
                          <li>Fale o que voce estudou.</li>
                          <li>Mostre o que conseguiu fazer.</li>
                          <li>Conte a dificuldade que superou.</li>
                          <li>Diga qual sera o proximo passo.</li>
                        </ul>
                        <Button className="mt-4 w-full" onClick={handleShareLearningStatus} disabled={shareLoading}>
                          <Share2 className="mr-2 h-4 w-4" />
                          {shareLoading ? 'Compartilhando...' : 'Compartilhar com minha rede'}
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>

                <div className="space-y-4">
                  {posts.length === 0 && (
                    <Card className="p-8 text-center text-sm text-slate-500">
                      Nenhum post ainda. Compartilhe seu progresso para movimentar sua rede.
                    </Card>
                  )}
                  {posts.map((post) => (
                    <PostCard key={post.id} post={post} currentUser={user} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="rede" className="space-y-4">
                <Card className="p-5">
                  <div className="flex items-center gap-2 text-lg font-bold text-slate-900">
                    <Users className="h-5 w-5 text-[#1877f2]" />
                    Minha rede
                  </div>
                  <p className="mt-1 text-sm text-slate-500">
                    Clique em um estudante para ver o perfil, comentarios, conexoes e atividades visiveis.
                  </p>
                </Card>

                <div className="grid gap-4 md:grid-cols-2">
                  {networkStudents.length === 0 && (
                    <Card className="p-6 text-sm text-slate-500">Nenhum estudante disponivel no momento.</Card>
                  )}
                  {networkStudents.map((student) => (
                    <Card key={student.user.id} className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="grid h-12 w-12 place-items-center rounded-full bg-[#e7f3ff] font-bold text-[#1877f2]">
                          {student.user.name.slice(0, 1).toUpperCase()}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="truncate text-sm font-bold text-slate-900">{student.user.name}</h3>
                            <Badge variant="secondary">{student.inviteStatus}</Badge>
                          </div>
                          <p className="mt-1 text-xs leading-5 text-slate-500">{student.subtitle}</p>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-4 w-full"
                        onClick={() => navigate(`/student/${student.user.id}`)}
                      >
                        Ver perfil
                      </Button>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="bloqueados" className="space-y-4">
                <Card className="p-5">
                  <div className="flex items-center gap-2 text-lg font-bold text-slate-900">
                    <UserMinus className="h-5 w-5 text-rose-600" />
                    Perfis bloqueados
                  </div>
                  <p className="mt-1 text-sm text-slate-500">
                    Gerencie quem nao pode ver voce nem interagir com seu perfil.
                  </p>
                </Card>

                {blockedStudents.length === 0 && (
                  <Card className="p-6 text-sm text-slate-500">Voce ainda nao bloqueou nenhum estudante.</Card>
                )}

                {blockedStudents.map((blockedUser) => (
                  <Card key={blockedUser.id} className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <div className="grid h-11 w-11 place-items-center rounded-full bg-rose-50 font-bold text-rose-600">
                        {blockedUser.name.slice(0, 1).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900">{blockedUser.name}</div>
                        <div className="text-xs text-slate-500">{blockedUser.email}</div>
                      </div>
                    </div>
                    <Button variant="outline" onClick={() => handleUnblock(blockedUser.id)}>
                      Desbloquear
                    </Button>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="mais" className="space-y-4">
                <Card className="space-y-4 p-5">
                  <div className="flex items-center gap-2 text-lg font-bold text-slate-900">
                    <Shield className="h-5 w-5 text-slate-700" />
                    Configuracoes avancadas
                  </div>

                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                      <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
                        <Lock className="h-4 w-4" />
                        Perfil privado
                      </div>
                      <p className="mt-2 text-sm text-slate-600">
                        Quando ligado, somente suas conexoes podem ver os detalhes do seu perfil.
                      </p>
                    </div>

                    <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                      <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
                        <EyeOff className="h-4 w-4" />
                        Posts restritos
                      </div>
                      <p className="mt-2 text-sm text-slate-600">
                        Seus posts continuam publicados, mas ficam visiveis so para quem faz parte da sua rede.
                      </p>
                    </div>

                    <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                      <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
                        <Globe2 className="h-4 w-4" />
                        Presenca social
                      </div>
                      <p className="mt-2 text-sm text-slate-600">
                        Mantenha headline, bio, habilidades e atualizacoes frequentes para um perfil mais profissional.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[22px] border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                    <div className="inline-flex items-center gap-2 font-semibold">
                      <Flame className="h-4 w-4" />
                      Dica
                    </div>
                    <p className="mt-2">
                      Um perfil estilo Facebook/LinkedIn fica melhor quando voce compartilha progresso, organiza sua bio e controla quem pode ver seu conteudo.
                    </p>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      <AppFooter />
    </div>
  );
};

export default ProfilePage;
