import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchFeed, createPost } from '@/utils/posts';
import type { Post, User } from '@/types';
import { toast } from 'sonner';
import PostComposer from './PostComposer';
import PostCard from './PostCard';

interface FeedProps {
  currentUser: User;
}

const Feed: React.FC<FeedProps> = ({ currentUser }) => {
  const qc = useQueryClient();
  const { data, isLoading, isError, error } = useQuery<Post[], Error>({
    queryKey: ['feed'],
    queryFn: fetchFeed,
  });

  const createMutation = useMutation({
    mutationFn: createPost,
    onSuccess: (newPost) => {
      qc.setQueryData<Post[]>(['feed'], (old) => (old ? [newPost, ...old] : [newPost]));
      toast.success('Post publicado!');
    },
    onError: (err: any) => toast.error(err?.message || 'Falha ao publicar'),
  });

  const handlePublish = async (
    content: string,
    video_url?: string,
    files?: File[],
    type?: string,
    extra?: { codeSnippet?: string; codeLanguage?: string; collaborationMode?: boolean }
  ) => {
    createMutation.mutate({ content, video_url, file: files, type, ...extra });
  };

  return (
    <div className="space-y-6">
      {/* Composer */}
      <PostComposer user={currentUser} onPublish={handlePublish} loading={createMutation.isPending} />

      {/* Feed list */}
      {isLoading && (
        <div className="flex items-center gap-3 text-slate-500">
          <div className="h-5 w-5 rounded-none border-2 border-emerald-400/60 border-t-transparent animate-spin" />
          Carregando publicações...
        </div>
      )}
      {isError && (
        <div className="text-rose-600">Erro ao carregar feed: {error?.message}</div>
      )}
      {!isLoading && !isError && (
        <div className="grid w-full grid-cols-1 gap-6">
          {(data || []).map((post) => (
            <PostCard key={post.id} post={post} currentUser={currentUser} />
          ))}
          {(!data || data.length === 0) && (
            <div className="col-span-full text-center text-slate-500">Nenhuma publicação ainda. Seja o primeiro a postar! 🚀</div>
          )}
        </div>
      )}
    </div>
  );
};

export default Feed;
