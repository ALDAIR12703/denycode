import React, { useMemo, useState } from 'react';
import type { Post, Comment, User } from '@/types';
import { Braces, MessageCircle, Share2, Smile, Send, Users } from 'lucide-react';
import { toast } from 'sonner';
import { addComment, sharePost, reactToPost, reactToComment } from '@/utils/posts';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import CodeEditor from './CodeEditor';

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const s = Math.floor(diff / 1000);
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h`;
  const d = Math.floor(h / 24);
  return `${d}d`;
}

const REACTIONS = ['👍', '❤️', '😂', '😮', '😢', '🔥'];

interface Props {
  post: Post;
  currentUser: User;
}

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

const getCommentPreview = (comment: Comment) => {
  if (comment.content.trim()) {
    return comment.content.trim().slice(0, 120);
  }

  if (comment.codeSnippet?.trim()) {
    return `Codigo em ${comment.codeLanguage || 'texto'}`;
  }

  return 'Comentario selecionado';
};

interface CommentItemProps {
  postId: string | number;
  comment: Comment;
  depth?: number;
  onRefresh: () => void;
}

const CommentItem: React.FC<CommentItemProps> = ({ postId, comment, depth = 0, onRefresh }) => {
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [showReplyCode, setShowReplyCode] = useState(!!comment.codeSnippet);
  const [replyText, setReplyText] = useState('');
  const [replyCode, setReplyCode] = useState('');
  const [replyLanguage, setReplyLanguage] = useState('javascript');
  const [commentReactionPicker, setCommentReactionPicker] = useState(false);
  const qc = useQueryClient();

  const replyMutation = useMutation({
    mutationFn: () =>
      addComment(postId, replyText, comment.id, {
        codeSnippet: replyCode.trim() || undefined,
        codeLanguage: replyCode.trim() ? replyLanguage : undefined,
        replyToAuthorName: comment.author.name,
        replyToExcerpt: getCommentPreview(comment),
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['feed'] });
      setReplyText('');
      setReplyCode('');
      setShowReplyCode(!!comment.codeSnippet);
      setShowReplyBox(false);
      onRefresh();
    },
    onError: () => toast.error('Erro ao responder comentario'),
  });

  const reactCommentMutation = useMutation({
    mutationFn: (emoji: string) => reactToComment(postId, comment.id, emoji),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['feed'] });
      setCommentReactionPicker(false);
      onRefresh();
    },
    onError: () => toast.error('Erro ao reagir ao comentario'),
  });

  return (
    <div className={`space-y-2.5 ${depth > 0 ? 'ml-6 border-l border-slate-200 pl-3' : ''}`}>
      <div className="rounded-[16px] border border-slate-200 bg-white p-3 shadow-sm">
        <div className="text-xs font-medium text-slate-500">
          {comment.author.name} · {timeAgo(comment.created_at)}
        </div>
        {(comment.replyToAuthorName || comment.replyToExcerpt) && (
          <div className="mt-2.5 border-l-4 border-slate-300 bg-slate-50 px-2.5 py-2 text-xs text-slate-600">
            <div className="font-semibold text-slate-700">
              Respondendo a {comment.replyToAuthorName || 'comentario'}
            </div>
            {comment.replyToExcerpt && (
              <div className="mt-1 line-clamp-2 whitespace-pre-wrap text-slate-500">{comment.replyToExcerpt}</div>
            )}
          </div>
        )}
        {comment.content && (
          <div className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-800">{comment.content}</div>
        )}
        {comment.codeSnippet && (
          <div className="mt-2.5">
            <CodeEditor code={comment.codeSnippet} language={comment.codeLanguage || 'text'} maxHeight="260px" />
          </div>
        )}

        {comment.reactions.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            {comment.reactions.map((reaction) => (
              <span
                key={reaction.emoji}
                className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-700"
              >
                {reaction.emoji} {reaction.count}
              </span>
            ))}
          </div>
        )}

        <div className="mt-2.5 flex flex-wrap items-center gap-2.5 text-xs font-medium text-slate-600">
          <button
            type="button"
            onClick={() => {
              setShowReplyCode(!!comment.codeSnippet);
              setShowReplyBox((value) => !value);
            }}
            className="hover:text-slate-900"
          >
            Responder
          </button>
          {!comment.codeSnippet && (
            <button
              type="button"
              onClick={() => {
                setShowReplyCode(true);
                setShowReplyBox(true);
              }}
              className="hover:text-slate-900"
            >
              Responder com codigo
            </button>
          )}
          <div className="relative">
            <button
              type="button"
              onClick={() => setCommentReactionPicker((value) => !value)}
              className="flex items-center gap-1 hover:text-slate-900"
            >
              <Smile className="h-3.5 w-3.5" />
              Reagir
            </button>
            {commentReactionPicker && (
              <div className="absolute bottom-6 left-0 z-10 flex gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-lg">
                {REACTIONS.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => reactCommentMutation.mutate(emoji)}
                    className="rounded-full p-1 text-xl hover:bg-slate-100"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {showReplyBox && (
        <div className="space-y-2.5 border border-slate-200 bg-white p-3 shadow-sm">
          <div className="border-l-4 border-[#1877f2] bg-[#f0f2f5] px-2.5 py-2 text-sm">
            <div className="font-semibold text-[#1877f2]">Respondendo a {comment.author.name}</div>
            <div className="mt-1 line-clamp-2 whitespace-pre-wrap text-xs leading-5 text-slate-600">
              {getCommentPreview(comment)}
            </div>
          </div>
          <textarea
            value={replyText}
            onChange={(event) => setReplyText(event.target.value)}
            placeholder={`Responder a ${comment.author.name}...`}
            className="min-h-[72px] w-full resize-none border border-slate-300 bg-[#f0f2f5] p-2.5 text-sm outline-none focus:border-[#1877f2] focus:bg-white"
          />
          {!showReplyCode && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowReplyCode(true)}
                className="text-xs font-semibold text-[#1877f2] hover:underline"
              >
                Responder com codigo
              </button>
            </div>
          )}
          {showReplyCode && (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-500">Codigo opcional</span>
                <select
                  value={replyLanguage}
                  onChange={(event) => setReplyLanguage(event.target.value)}
                  className="border border-slate-300 bg-white px-2 py-1 text-xs"
                >
                  {['javascript', 'typescript', 'python', 'php', 'html', 'css', 'json'].map((language) => (
                    <option key={language} value={language}>
                      {language}
                    </option>
                  ))}
                </select>
              </div>
              <textarea
                value={replyCode}
                onChange={(event) => setReplyCode(event.target.value)}
                placeholder="Cole um trecho de codigo se quiser ajudar tecnicamente..."
                className="min-h-[90px] w-full resize-none border border-slate-300 bg-slate-950 p-2.5 font-mono text-sm text-slate-100 outline-none focus:border-[#1877f2]"
                spellCheck={false}
              />
            </>
          )}
          <div className="flex justify-between gap-2.5">
            <button
              type="button"
              onClick={() => {
                setShowReplyBox(false);
                setShowReplyCode(!!comment.codeSnippet);
              }}
              className="border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={() => replyMutation.mutate()}
              disabled={(!replyText.trim() && !replyCode.trim()) || replyMutation.isPending}
              className="inline-flex items-center gap-2 bg-[#1877f2] px-3 py-2 text-sm font-semibold text-white hover:bg-[#166fe5] disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <Send className="h-4 w-4" />
              Responder
            </button>
          </div>
        </div>
      )}

      {comment.replies.length > 0 && (
        <div className="space-y-3">
          {comment.replies.map((reply) => (
            <CommentItem key={reply.id} postId={postId} comment={reply} depth={depth + 1} onRefresh={onRefresh} />
          ))}
        </div>
      )}
    </div>
  );
};

const PostCard: React.FC<Props> = ({ post, currentUser }) => {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [commentCode, setCommentCode] = useState('');
  const [commentLanguage, setCommentLanguage] = useState('javascript');
  const [showReactions, setShowReactions] = useState(false);
  const [showCodeComment, setShowCodeComment] = useState(false);
  const qc = useQueryClient();
  const navigate = useNavigate();
  const legacyCode = useMemo(() => extractLegacyCode(post.content), [post.content]);
  const postText = post.codeSnippet ? post.content : legacyCode.text;
  const postCode = post.codeSnippet || legacyCode.codeSnippet;
  const postCodeLanguage = post.codeLanguage || legacyCode.codeLanguage;

  const reactMutation = useMutation({
    mutationFn: (emoji: string) => reactToPost(post.id, emoji),
    onSuccess: (updatedPost) => {
      qc.setQueryData(['feed'], (old: Post[] | undefined) =>
        old?.map(p => p.id === post.id ? updatedPost : p) || old
      );
      setShowReactions(false);
    },
    onError: () => toast.error('Erro ao reagir'),
  });

  const commentMutation = useMutation({
    mutationFn: (content: string) =>
      addComment(post.id, content, undefined, {
        codeSnippet: commentCode.trim() || undefined,
        codeLanguage: commentCode.trim() ? commentLanguage : undefined,
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['feed'] });
      setCommentText('');
      setCommentCode('');
      setShowCodeComment(false);
    },
    onError: () => toast.error('Erro ao comentar'),
  });

  const handleCommentSubmit = () => {
    const txt = commentText.trim();
    if (!txt || commentMutation.isPending) return;
    commentMutation.mutate(txt);
  };

  const userReaction = post.reactions.find(r =>
    r.userIds.includes(currentUser.id)
  );
  const totalReactions = post.reactions.reduce((sum, reaction) => sum + reaction.count, 0);
  const refreshComments = () => qc.invalidateQueries({ queryKey: ['feed'] });

  return (
    <article className="overflow-hidden rounded-none border border-slate-200 bg-white shadow-sm">
      <header className="flex items-center gap-3 border-b border-slate-200/60 bg-white/90 px-6 py-5">
        <div className="h-10 w-10 rounded-none bg-gradient-to-br from-emerald-400 to-cyan-400 text-white grid place-items-center font-semibold">
          {post.author.name?.[0]?.toUpperCase() || 'U'}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <div className="font-semibold text-slate-900 leading-tight">
              {post.author.name}
            </div>
            {(post.author.type === 'company' || post.author.isCompany) && (
              <span className="text-[10px] px-2 py-0.5 rounded-none bg-slate-100 text-slate-700 border border-slate-200">
                Empresa
              </span>
            )}
          </div>
          <div className="text-xs text-slate-500">
            {timeAgo(post.created_at)}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {post.postType && post.postType !== 'standard' && (
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-600">
              {post.postType === 'team' ? 'Equipe' : post.postType}
            </span>
          )}
          {post.collaborationMode && (
            <span className="inline-flex items-center gap-1 rounded-full bg-cyan-50 px-3 py-1 text-[11px] font-semibold text-cyan-700">
              <Users className="h-3.5 w-3.5" />
              Colaborativo
            </span>
          )}
        </div>
      </header>

      {/* Post content */}
      {(postText || postCode) && (
        <div className="space-y-5 px-6 py-6">
          {postText && (
            <p className="whitespace-pre-wrap leading-8 text-slate-800">
              {postText}
            </p>
          )}
          {postCode && (
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  <Braces className="h-3.5 w-3.5" />
                  Codigo compartilhado
                </div>
                <button
                  type="button"
                  onClick={() => navigate(`/post/${post.id}`)}
                  className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Abrir na plataforma
                </button>
              </div>
              <CodeEditor code={postCode} language={postCodeLanguage || 'text'} maxHeight="360px" />
            </div>
          )}
          {post.video_url && (
            <div className="overflow-hidden rounded-none border border-slate-200 bg-black">
              <iframe
                src={post.video_url}
                title={`video-${post.id}`}
                className="aspect-video w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
        </div>
      )}

      <div className="space-y-5 px-6 py-6">
        {/* Reactions summary */}
        {(post.reactions.length > 0 || post.comments.length > 0) && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-1">
            <div className="flex items-center gap-1">
            {post.reactions.slice(0, 3).map(r => (
              <span key={r.emoji} className="text-base">
                {r.emoji}
              </span>
            ))}
            {totalReactions > 0 && (
              <span className="text-sm text-slate-600">
                {totalReactions}
              </span>
            )}
            </div>
            <div className="text-sm text-slate-500">
              {post.comments.length} comentario{post.comments.length !== 1 ? 's' : ''}
            </div>
          </div>
        )}

        {/* Action bar */}
        <div className="grid grid-cols-3 gap-2 border-t border-slate-200 pt-2">
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowReactions((value) => !value)}
              className={`w-full inline-flex items-center justify-center gap-2 rounded-[14px] px-2 py-2 text-sm ${
                userReaction
                  ? 'bg-amber-50 text-amber-600'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {userReaction ? (
                <span className="text-lg">{userReaction.emoji}</span>
              ) : (
                <Smile className="h-4 w-4" />
              )}
              Reagir
            </button>
            {showReactions && (
              <div className="absolute bottom-full left-1/2 z-10 mb-2 flex -translate-x-1/2 gap-1 rounded-full border border-slate-300 bg-white p-1 shadow-lg">
                {REACTIONS.map(emoji => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      reactMutation.mutate(emoji);
                    }}
                    className="text-2xl hover:bg-slate-100 p-1"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowComments((v) => !v)}
            className="inline-flex items-center justify-center gap-2 rounded-[14px] px-2 py-2 text-sm hover:bg-slate-50"
          >
            <MessageCircle className="h-4 w-4" /> Comentar
          </button>

          <button
            type="button"
            onClick={() => {
              const url = `${window.location.origin}/post/${post.id}`;
              sharePost(post.id).catch(() => {});
              navigator.clipboard.writeText(url)
                .then(() => toast.success('Link copiado!'))
                .catch(() => toast.error('Falha ao copiar link'));
            }}
            className="inline-flex items-center justify-center gap-2 rounded-[14px] px-2 py-2 text-sm hover:bg-slate-50"
          >
            <Share2 className="h-4 w-4" /> Compartilhar
          </button>
        </div>

        {/* Comments section */}
        {showComments && (
          <div className="mt-4 space-y-4 rounded-none border border-slate-200 bg-slate-50 p-4 md:p-5">
            {/* Comment form */}
            <div className="space-y-2.5 border border-slate-200 bg-white p-3 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-slate-900">Adicionar comentario</h4>
                <button
                  type="button"
                  onClick={() => setShowCodeComment((value) => !value)}
                  className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
                >
                  {showCodeComment ? 'Ocultar codigo' : 'Comentar com codigo'}
                </button>
              </div>
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Escreva um comentario..."
                className="flex-1 min-h-[82px] w-full resize-none border border-slate-300 bg-[#f0f2f5] p-2.5 text-sm outline-none focus:border-[#1877f2] focus:bg-white"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleCommentSubmit();
                  }
                }}
              />

              {showCodeComment && (
                <div className="space-y-2.5 border border-slate-200 bg-[#f0f2f5] p-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-slate-500">Linguagem</span>
                    <select
                      value={commentLanguage}
                      onChange={(event) => setCommentLanguage(event.target.value)}
                      className="border border-slate-300 bg-white px-2 py-1 text-xs"
                    >
                      {['javascript', 'typescript', 'python', 'php', 'html', 'css', 'json'].map((language) => (
                        <option key={language} value={language}>
                          {language}
                        </option>
                      ))}
                    </select>
                  </div>
                  <textarea
                    value={commentCode}
                    onChange={(event) => setCommentCode(event.target.value)}
                    placeholder="Cole um trecho de codigo para comentar ou colaborar..."
                    className="min-h-[96px] w-full resize-none border border-slate-300 bg-slate-950 p-2.5 font-mono text-sm text-slate-100 outline-none focus:border-[#1877f2]"
                    spellCheck={false}
                  />
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleCommentSubmit}
                  disabled={(!commentText.trim() && !commentCode.trim()) || commentMutation.isPending}
                  className="bg-[#1877f2] px-3 py-2 text-sm font-semibold text-white hover:bg-[#166fe5] disabled:cursor-not-allowed disabled:bg-gray-300"
                >
                  {commentMutation.isPending ? 'Enviando...' : 'Comentar'}
                </button>
              </div>
            </div>

            {/* Comments list */}
            <div className="space-y-2">
              {post.comments.length > 0 && (
                <div className="px-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Respostas e comentarios
                </div>
              )}
              {post.comments.length === 0 ? (
                <div className="py-2 text-center text-xs text-slate-500">
                  Seja o primeiro a comentar.
                </div>
              ) : (
                post.comments.map((comment) => (
                  <CommentItem
                    key={comment.id}
                    postId={post.id}
                    comment={comment}
                    onRefresh={refreshComments}
                  />
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  );
};

export default PostCard;
