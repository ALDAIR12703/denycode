import React, { useMemo, useState } from 'react';
import { ArrowLeft, Ban, Lock, MapPin, MessageSquareMore, Shield, UserPlus, Users } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { PageLayout } from '@/components/Layout/PageLayout';
import { authUtils } from '@/utils/auth';
import { socialUtils } from '@/utils/social';
import { getPosts, getPostsByAuthorForViewer } from '@/utils/posts';
import PostCard from '@/components/Feed/PostCard';
import type { Comment } from '@/types';

type CommentSummary = {
  id: string | number;
  content: string;
  createdAt: string;
  postId: string | number;
  postAuthor: string;
};

const collectCommentsByAuthor = (
  comments: Comment[],
  authorId: string,
  postId: string | number,
  postAuthor: string
): CommentSummary[] => {
  const items: CommentSummary[] = [];

  for (const comment of comments) {
    if (String(comment.author.id) === authorId) {
      items.push({
        id: comment.id,
        content: comment.content || comment.replyToExcerpt || 'Comentario com codigo',
        createdAt: comment.created_at,
        postId,
        postAuthor,
      });
    }

    if (comment.replies.length > 0) {
      items.push(...collectCommentsByAuthor(comment.replies, authorId, postId, postAuthor));
    }
  }

  return items;
};

const StudentProfile: React.FC = () => {
  const viewer = authUtils.getCurrentUser();
  const navigate = useNavigate();
  const { id } = useParams();
  const [refreshKey, setRefreshKey] = useState(0);

  const profile = useMemo(() => {
    if (!viewer || !id) return null;
    return socialUtils.getStudentProfile(viewer.id, String(id));
  }, [id, refreshKey, viewer]);

  const posts = useMemo(() => {
    if (!viewer || !profile || !profile.canViewPosts) return [];
    return getPostsByAuthorForViewer(profile.user.id, viewer.id);
  }, [profile, viewer]);

  const recentComments = useMemo(() => {
    if (!viewer || !profile || !profile.canViewProfile) return [];

    return getPosts()
      .filter((post) => socialUtils.canViewUserPosts(viewer.id, String(post.author.id)))
      .flatMap((post) => collectCommentsByAuthor(post.comments, profile.user.id, post.id, post.author.name))
      .sort((left, right) => new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime())
      .slice(0, 6);
  }, [profile, viewer, refreshKey]);

  if (!viewer) {
    return null;
  }

  if (!profile) {
    return (
      <PageLayout user={viewer}>
        <div className="mx-auto max-w-6xl space-y-4 px-2 py-4 sm:px-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </button>
          <div className="rounded-[24px] border border-slate-200 bg-white p-8 text-center shadow-sm">
            <h1 className="text-xl font-bold text-slate-900">Perfil nao encontrado</h1>
            <p className="mt-2 text-sm text-slate-500">Esse estudante pode nao existir mais na plataforma.</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  const handleInvite = () => {
    socialUtils.sendInvite(viewer.id, profile.user.id);
    toast.success('Convite enviado com sucesso.');
    setRefreshKey((value) => value + 1);
  };

  const handleAccept = () => {
    socialUtils.acceptInvite(viewer.id, profile.user.id);
    toast.success('Convite aceito.');
    setRefreshKey((value) => value + 1);
  };

  const handleMessage = () => {
    const threadId = socialUtils.startConversation(viewer.id, profile.user.id);
    if (!threadId) {
      toast.error('Nao e possivel conversar com este estudante agora.');
      return;
    }

    navigate('/mensagens');
  };

  const handleBlockToggle = () => {
    if (profile.blockedByMe) {
      socialUtils.unblockUser(viewer.id, profile.user.id);
      toast.success('Estudante desbloqueado.');
    } else {
      socialUtils.blockUser(viewer.id, profile.user.id);
      toast.success('Estudante bloqueado. Os posts deixam de aparecer para voce.');
    }

    setRefreshKey((value) => value + 1);
  };

  const isPrivacyRestricted = !profile.canViewProfile && !profile.blockedByMe && !profile.blockedMe;
  const canShowDetails = profile.canViewProfile && !profile.blockedByMe && !profile.blockedMe;

  return (
    <PageLayout user={viewer}>
      <div className="mx-auto max-w-6xl space-y-5 px-2 py-4 sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </button>
          <div className="flex flex-wrap items-center gap-2">
            {profile.inviteStatus === 'available' && !profile.blockedByMe && !profile.blockedMe && (
              <button
                type="button"
                onClick={handleInvite}
                className="inline-flex items-center gap-2 rounded-full bg-[#1877f2] px-4 py-2 text-sm font-semibold text-white hover:bg-[#166fe5]"
              >
                <UserPlus className="h-4 w-4" />
                Conectar
              </button>
            )}
            {profile.inviteStatus === 'received' && !profile.blockedByMe && !profile.blockedMe && (
              <button
                type="button"
                onClick={handleAccept}
                className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Aceitar convite
              </button>
            )}
            {profile.inviteStatus === 'connected' && !profile.blockedByMe && !profile.blockedMe && (
              <button
                type="button"
                onClick={handleMessage}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <MessageSquareMore className="h-4 w-4" />
                Mensagem
              </button>
            )}
            <button
              type="button"
              onClick={handleBlockToggle}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
                profile.blockedByMe
                  ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
              }`}
            >
              <Ban className="h-4 w-4" />
              {profile.blockedByMe ? 'Desbloquear estudante' : 'Bloquear estudante'}
            </button>
          </div>
        </div>

        <section className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
          <div className="h-44 bg-gradient-to-r from-[#1877f2] via-cyan-500 to-emerald-500" />
          <div className="px-5 pb-6 sm:px-6">
            <div className="-mt-16 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex items-end gap-4">
                <div className="grid h-28 w-28 place-items-center overflow-hidden rounded-full border-4 border-white bg-white text-3xl font-bold text-[#1877f2] shadow-lg">
                  {profile.avatarUrl ? (
                    <img src={profile.avatarUrl} alt={profile.user.name} className="h-full w-full object-cover" />
                  ) : (
                    profile.user.name.slice(0, 1).toUpperCase()
                  )}
                </div>
                <div className="space-y-1 pb-1">
                  <h1 className="text-2xl font-bold text-slate-900">{profile.user.name}</h1>
                  <p className="text-sm font-medium text-slate-600">{profile.settings.headline}</p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span>@{profile.user.email.split('@')[0]}</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {profile.settings.location}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  Modulo {profile.user.progress.currentModule}
                </span>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  {profile.completedLessons} licoes
                </span>
                <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">
                  {profile.connectionsCount} conexoes
                </span>
              </div>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
              <div className="space-y-5">
                <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                  <h2 className="text-sm font-semibold text-slate-900">Sobre</h2>
                  {canShowDetails ? (
                    <>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-slate-700">{profile.settings.bio}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {profile.settings.skills.map((skill) => (
                          <span key={skill} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </>
                  ) : (
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Este perfil esta com visualizacao restrita. Envie um convite para se conectar e desbloquear mais detalhes.
                    </p>
                  )}
                </div>

                {(profile.blockedByMe || profile.blockedMe) && (
                  <div className="rounded-[22px] border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
                    {profile.blockedByMe
                      ? 'Voce bloqueou este estudante. Os posts dele deixam de aparecer para voce.'
                      : 'Este estudante bloqueou o seu perfil. Algumas informacoes nao estao disponiveis.'}
                  </div>
                )}

                {isPrivacyRestricted && (
                  <div className="rounded-[22px] border border-sky-200 bg-sky-50 p-4 text-sm text-sky-700">
                    <div className="inline-flex items-center gap-2 font-semibold">
                      <Shield className="h-4 w-4" />
                      Perfil privado
                    </div>
                    <p className="mt-2">Este estudante deixou o perfil visivel apenas para conexoes.</p>
                  </div>
                )}

                {!profile.blockedByMe && !profile.blockedMe && !profile.canViewPosts && !isPrivacyRestricted && (
                  <div className="rounded-[22px] border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700">
                    <div className="inline-flex items-center gap-2 font-semibold">
                      <Lock className="h-4 w-4" />
                      Posts restritos
                    </div>
                    <p className="mt-2">Este estudante ativou a privacidade dos posts no perfil.</p>
                  </div>
                )}

                {profile.canViewPosts && posts.length > 0 && (
                  <div className="space-y-4">
                    {posts.map((post) => (
                      <PostCard key={post.id} post={post} currentUser={viewer} />
                    ))}
                  </div>
                )}

                {profile.canViewPosts && posts.length === 0 && (
                  <div className="rounded-[22px] border border-slate-200 bg-white p-5 text-sm text-slate-500 shadow-sm">
                    Este estudante ainda nao publicou nada.
                  </div>
                )}
              </div>

              <div className="space-y-5">
                <div className="rounded-[22px] border border-slate-200 bg-white p-4 shadow-sm">
                  <h2 className="text-sm font-semibold text-slate-900">Resumo</h2>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-slate-50 p-3">
                      <div className="text-[11px] uppercase tracking-wide text-slate-500">Posts</div>
                      <div className="mt-1 text-lg font-bold text-slate-900">{posts.length}</div>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-3">
                      <div className="text-[11px] uppercase tracking-wide text-slate-500">Comentarios</div>
                      <div className="mt-1 text-lg font-bold text-slate-900">{recentComments.length}</div>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-3">
                      <div className="text-[11px] uppercase tracking-wide text-slate-500">Pontos</div>
                      <div className="mt-1 text-lg font-bold text-slate-900">{profile.user.progress.totalScore}</div>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-3">
                      <div className="text-[11px] uppercase tracking-wide text-slate-500">Conexoes</div>
                      <div className="mt-1 text-lg font-bold text-slate-900">{profile.connectionsCount}</div>
                    </div>
                  </div>
                </div>

                <div className="rounded-[22px] border border-slate-200 bg-white p-4 shadow-sm">
                  <h2 className="text-sm font-semibold text-slate-900">Comentarios recentes</h2>
                  <div className="mt-3 space-y-3">
                    {!canShowDetails && (
                      <div className="text-sm text-slate-500">Comentarios protegidos pela privacidade do perfil.</div>
                    )}
                    {canShowDetails && recentComments.length === 0 && (
                      <div className="text-sm text-slate-500">Nenhum comentario recente visivel.</div>
                    )}
                    {canShowDetails && recentComments.map((comment) => (
                      <div key={comment.id} className="rounded-2xl bg-slate-50 p-3">
                        <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                          Em publicacao de {comment.postAuthor}
                        </div>
                        <div className="mt-1 line-clamp-3 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                          {comment.content}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
};

export default StudentProfile;
