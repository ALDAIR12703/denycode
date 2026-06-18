import React, { useMemo } from 'react';
import { ArrowLeft, Braces, CalendarDays } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { PageLayout } from '@/components/Layout/PageLayout';
import { authUtils } from '@/utils/auth';
import { getPosts } from '@/utils/posts';
import FeedCodeEditor from '@/components/Feed/CodeEditor';
import PlatformCodeEditor from '@/components/CodeEditor/CodeEditor';

const extractLegacyCode = (content: string) => {
  const match = content.match(/```([\w-]+)?\n([\s\S]*?)```/);
  if (!match) {
    return { text: content, codeSnippet: undefined, codeLanguage: undefined };
  }

  const text = content.replace(match[0], '').trim();
  return {
    text,
    codeSnippet: match[2].trim(),
    codeLanguage: match[1] || 'text',
  };
};

const timeAgo = (iso: string): string => {
  const diff = Date.now() - new Date(iso).getTime();
  const seconds = Math.floor(diff / 1000);
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  return `${days}d`;
};

const PostDetail: React.FC = () => {
  const user = authUtils.getCurrentUser();
  const navigate = useNavigate();
  const { id } = useParams();

  const post = useMemo(() => getPosts().find((item) => String(item.id) === String(id)), [id]);
  const legacyCode = useMemo(() => extractLegacyCode(post?.content || ''), [post?.content]);
  const postText = post ? (post.codeSnippet ? post.content : legacyCode.text) : '';
  const postCode = post?.codeSnippet || legacyCode.codeSnippet;
  const postCodeLanguage = post?.codeLanguage || legacyCode.codeLanguage || 'text';
  const isLogicCode = postCodeLanguage === 'logic';

  if (!user) {
    return null;
  }

  if (!post) {
    return (
      <PageLayout user={user}>
        <div className="mx-auto max-w-5xl space-y-4 px-2 py-4 sm:px-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </button>
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <h1 className="text-xl font-bold text-slate-900">Publicacao nao encontrada</h1>
            <p className="mt-2 text-sm text-slate-500">Esse post pode ter sido removido ou o link esta invalido.</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout user={user}>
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
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            <CalendarDays className="h-3.5 w-3.5" />
            Publicado ha {timeAgo(post.created_at)}
          </div>
        </div>

        <section className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 text-lg font-bold text-white">
                {post.author.name?.[0]?.toUpperCase() || 'U'}
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">{post.author.name}</h1>
                <p className="text-sm text-slate-500">{post.author.email}</p>
              </div>
            </div>
            {postCode && (
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <Braces className="h-3.5 w-3.5" />
                Codigo em {postCodeLanguage}
              </div>
            )}
          </div>

          {postText && (
            <div className="mt-5 whitespace-pre-wrap text-base leading-8 text-slate-800">
              {postText}
            </div>
          )}

          {post.video_url && (
            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-black">
              <iframe
                src={post.video_url}
                title={`video-${post.id}`}
                className="aspect-video w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
        </section>

        {postCode && (
          <section className="space-y-4 rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Codigo aberto na plataforma</h2>
              <p className="text-sm text-slate-500">A publicacao foi aberta no formato da linguagem informada pelo estudante.</p>
            </div>

            {isLogicCode ? (
              <PlatformCodeEditor initialCode={postCode} language={postCodeLanguage} readOnly />
            ) : (
              <FeedCodeEditor code={postCode} language={postCodeLanguage} maxHeight="720px" />
            )}
          </section>
        )}
      </div>
    </PageLayout>
  );
};

export default PostDetail;
