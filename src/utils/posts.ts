import type { Post, Comment, Author } from '@/types';
import { authUtils } from './auth';
import { socialUtils } from './social';

const POSTS_KEY = 'codelearn_posts';

// Generate a simple ID
const generateId = () => Math.random().toString(36).substring(2, 15);

// Get posts from local storage
export const getPosts = (): Post[] => {
  try {
    return JSON.parse(localStorage.getItem(POSTS_KEY) || '[]');
  } catch {
    return [];
  }
};

// Save posts to local storage
const savePosts = (posts: Post[]) => {
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
};

export async function fetchFeed(): Promise<Post[]> {
  const currentUser = authUtils.getCurrentUser();
  const posts = getPosts();

  if (!currentUser) {
    return posts;
  }

  return posts.filter((post) => socialUtils.canViewUserPosts(currentUser.id, String(post.author.id)));
}

export function getPostsByAuthorForViewer(authorId: string, viewerId: string): Post[] {
  return getPosts().filter(
    (post) => String(post.author.id) === authorId && socialUtils.canViewUserPosts(viewerId, authorId)
  );
}

export async function createPost(input: {
  content: string;
  video_url?: string;
  file?: File[] | File | null;
  type?: string;
  codeSnippet?: string;
  codeLanguage?: string;
  collaborationMode?: boolean;
}): Promise<Post> {
  const currentUser = authUtils.getCurrentUser();
  if (!currentUser) throw new Error('Usuário não autenticado');

  const newPost: Post = {
    id: generateId(),
    content: input.content,
    author: {
      id: currentUser.id,
      name: currentUser.name,
      email: currentUser.email,
      type: 'user',
    },
    likes: 0,
    likedBy: [],
    reactions: [],
    comments: [],
    video_url: input.video_url,
    file_url: null,
    created_at: new Date().toISOString(),
    postType: input.type as Post['postType'],
    codeSnippet: input.codeSnippet,
    codeLanguage: input.codeLanguage,
    collaborationMode: input.collaborationMode,
  };

  const posts = getPosts();
  posts.unshift(newPost);
  savePosts(posts);

  return newPost;
}

export async function likePost(postId: string | number): Promise<Post> {
  const currentUser = authUtils.getCurrentUser();
  if (!currentUser) throw new Error('Usuário não autenticado');

  const posts = getPosts();
  const postIndex = posts.findIndex(p => p.id === postId);
  if (postIndex === -1) throw new Error('Post não encontrado');

  const post = posts[postIndex];
  const isLiked = post.likedBy.includes(currentUser.id);

  if (isLiked) {
    post.likes = Math.max(0, post.likes - 1);
    post.likedBy = post.likedBy.filter(id => id !== currentUser.id);
  } else {
    post.likes += 1;
    post.likedBy.push(currentUser.id);
  }

  savePosts(posts);
  return post;
}

export async function addComment(
  postId: string | number,
  content: string,
  replyToId?: string | number,
  options?: {
    codeSnippet?: string;
    codeLanguage?: string;
    replyToAuthorName?: string;
    replyToExcerpt?: string;
  }
): Promise<Comment> {
  const currentUser = authUtils.getCurrentUser();
  if (!currentUser) throw new Error('Usuário não autenticado');

  const posts = getPosts();
  const postIndex = posts.findIndex(p => p.id === postId);
  if (postIndex === -1) throw new Error('Post não encontrado');

  const newComment: Comment = {
    id: generateId(),
    content,
    author: {
      id: currentUser.id,
      name: currentUser.name,
      email: currentUser.email,
      type: 'user',
    },
    created_at: new Date().toISOString(),
    replies: [],
    reactions: [],
    codeSnippet: options?.codeSnippet,
    codeLanguage: options?.codeLanguage,
    replyToCommentId: replyToId,
    replyToAuthorName: options?.replyToAuthorName,
    replyToExcerpt: options?.replyToExcerpt,
  };

  // Helper to add comment or reply
  const addCommentToTree = (comments: Comment[]): boolean => {
    if (replyToId !== undefined) {
      for (let i = 0; i < comments.length; i++) {
        if (comments[i].id === replyToId) {
          comments[i].replies.push(newComment);
          return true;
        }
        if (addCommentToTree(comments[i].replies)) return true;
      }
    }
    return false;
  };

  if (replyToId !== undefined && addCommentToTree(posts[postIndex].comments)) {
    // Added as reply
  } else {
    // Added as top-level comment
    posts[postIndex].comments.push(newComment);
  }

  savePosts(posts);
  return newComment;
}

export async function deleteComment(postId: string | number, commentId: string | number): Promise<void> {
  const posts = getPosts();
  const postIndex = posts.findIndex(p => p.id === postId);
  if (postIndex === -1) throw new Error('Post não encontrado');

  const deleteCommentFromTree = (comments: Comment[]): Comment[] => {
    return comments.filter(c => {
      if (c.id === commentId) return false;
      c.replies = deleteCommentFromTree(c.replies);
      return true;
    });
  };

  posts[postIndex].comments = deleteCommentFromTree(posts[postIndex].comments);
  savePosts(posts);
}

export async function sharePost(postId: string | number): Promise<{ id: string | number; shares_count: number }> {
  return { id: postId, shares_count: 0 };
}

export async function reactToPost(postId: string | number, emoji: string): Promise<Post> {
  const currentUser = authUtils.getCurrentUser();
  if (!currentUser) throw new Error('Usuário não autenticado');

  const posts = getPosts();
  const postIndex = posts.findIndex(p => p.id === postId);
  if (postIndex === -1) throw new Error('Post não encontrado');

  const post = posts[postIndex];
  const previousReaction = post.reactions.find((reaction) => reaction.userIds.includes(currentUser.id));
  const isTogglingSameReactionOff = previousReaction?.emoji === emoji;

  // Remove user from all other reactions
  post.reactions.forEach(r => {
    r.userIds = r.userIds.filter(id => id !== currentUser.id);
    r.count = r.userIds.length;
  });

  // Filter out empty reactions
  post.reactions = post.reactions.filter(r => r.count > 0);

  // Clicking the same emoji again removes the current reaction.
  if (!isTogglingSameReactionOff) {
    const existingReaction = post.reactions.find(r => r.emoji === emoji);
    if (existingReaction) {
      existingReaction.userIds.push(currentUser.id);
      existingReaction.count++;
    } else {
      post.reactions.push({
        emoji,
        count: 1,
        userIds: [currentUser.id],
      });
    }
  }

  // Update total likes
  post.likes = post.reactions.reduce((sum, r) => sum + r.count, 0);

  savePosts(posts);
  return post;
}

// Dummy for old import in Profile.tsx
export function getComments(postId: string | number) {
  return [];
}

export async function reactToComment(postId: string | number, commentId: string | number, emoji: string): Promise<Comment> {
  const currentUser = authUtils.getCurrentUser();
  if (!currentUser) throw new Error('Usuário não autenticado');

  const posts = getPosts();
  const postIndex = posts.findIndex(p => p.id === postId);
  if (postIndex === -1) throw new Error('Post não encontrado');

  let targetComment: Comment | undefined;
  const findAndReact = (comments: Comment[]): Comment | undefined => {
    for (let i = 0; i < comments.length; i++) {
      if (comments[i].id === commentId) {
        targetComment = comments[i];
        // Remove user from all other reactions
        comments[i].reactions.forEach(r => {
          r.userIds = r.userIds.filter(id => id !== currentUser.id);
          r.count = r.userIds.length;
        });
        // Filter out empty reactions
        comments[i].reactions = comments[i].reactions.filter(r => r.count > 0);
        // Add new reaction
        const existing = comments[i].reactions.find(r => r.emoji === emoji);
        if (existing) {
          existing.userIds.push(currentUser.id);
          existing.count++;
        } else {
          comments[i].reactions.push({
            emoji,
            count: 1,
            userIds: [currentUser.id],
          });
        }
        return comments[i];
      }
      const found = findAndReact(comments[i].replies);
      if (found) return found;
    }
    return undefined;
  };

  const comment = findAndReact(posts[postIndex].comments);
  if (!comment) throw new Error('Comment not found');
  savePosts(posts);
  return comment;
}
