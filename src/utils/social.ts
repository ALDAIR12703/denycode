import type { User } from '../types';
import { authUtils } from './auth';

const INVITES_KEY = 'codelearn_social_invites';
const THREADS_KEY = 'codelearn_social_threads';
const BLOCKS_KEY = 'codelearn_social_blocks';
const PROFILE_SETTINGS_KEY = 'codelearn_social_profile_settings';

type InviteStatus = 'pending' | 'accepted';

interface StoredInvite {
  id: string;
  fromUserId: string;
  toUserId: string;
  status: InviteStatus;
  createdAt: string;
}

interface StoredMessage {
  id: string;
  senderId: string;
  text: string;
  createdAt: string;
}

interface StoredThread {
  id: string;
  participantIds: [string, string];
  messages: StoredMessage[];
}

interface StoredBlock {
  id: string;
  blockerId: string;
  blockedId: string;
  createdAt: string;
}

export interface PlatformStudent {
  user: User;
  inviteStatus: 'available' | 'sent' | 'received' | 'connected';
  subtitle: string;
  completedLessons: number;
}

export interface SocialProfileSettings {
  bio: string;
  location: string;
  headline: string;
  skills: string[];
  privateProfile: boolean;
  privatePosts: boolean;
}

export interface StudentProfileSummary {
  user: User;
  subtitle: string;
  completedLessons: number;
  inviteStatus: PlatformStudent['inviteStatus'];
  connectionsCount: number;
  avatarUrl: string | null;
  settings: SocialProfileSettings;
  blockedByMe: boolean;
  blockedMe: boolean;
  canViewProfile: boolean;
  canViewPosts: boolean;
}

export interface SocialNotification {
  id: string;
  type: 'invite' | 'message' | 'challenge' | 'group' | 'game';
  text: string;
  createdAt: string;
}

export interface ThreadMessage {
  id: string;
  senderId: string;
  author: string;
  text: string;
  time: string;
  isMe: boolean;
}

export interface ThreadSummary {
  id: string;
  participant: User;
  lastMessage: string;
  lastMessageAt: string | null;
  unread: number;
  messages: ThreadMessage[];
}

const createId = () => Math.random().toString(36).slice(2, 12);

const readStorage = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const writeStorage = <T,>(key: string, value: T) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const getInvites = () => readStorage<StoredInvite[]>(INVITES_KEY, []);
const saveInvites = (invites: StoredInvite[]) => writeStorage(INVITES_KEY, invites);

const getThreads = () => readStorage<StoredThread[]>(THREADS_KEY, []);
const saveThreads = (threads: StoredThread[]) => writeStorage(THREADS_KEY, threads);
const getBlocks = () => readStorage<StoredBlock[]>(BLOCKS_KEY, []);
const saveBlocks = (blocks: StoredBlock[]) => writeStorage(BLOCKS_KEY, blocks);
const getProfileSettingsMap = () => readStorage<Record<string, SocialProfileSettings>>(PROFILE_SETTINGS_KEY, {});
const saveProfileSettingsMap = (settings: Record<string, SocialProfileSettings>) =>
  writeStorage(PROFILE_SETTINGS_KEY, settings);

const formatRelativeTime = (dateInput: string) => {
  const createdAt = new Date(dateInput).getTime();
  const diffMs = Date.now() - createdAt;
  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (diffMs < hour) {
    const minutes = Math.max(1, Math.floor(diffMs / minute));
    return `ha ${minutes} min`;
  }

  if (diffMs < day) {
    const hours = Math.max(1, Math.floor(diffMs / hour));
    return `ha ${hours} h`;
  }

  const days = Math.max(1, Math.floor(diffMs / day));
  return `ha ${days} dia${days > 1 ? 's' : ''}`;
};

const findOtherParticipantId = (thread: StoredThread, currentUserId: string) =>
  thread.participantIds.find((participantId) => participantId !== currentUserId) ?? currentUserId;

const getDefaultProfileSettings = (user: User): SocialProfileSettings => ({
  bio: 'Estudante da DENYCODY a evoluir em programacao todos os dias.',
  location: 'Angola',
  headline: 'Estudante de tecnologia na DENYCODY',
  skills: [user.progress.currentModule, 'aprendizado continuo'],
  privateProfile: false,
  privatePosts: false,
});

const getUserById = (userId: string) =>
  authUtils.getAllUsers().find((user) => user.id === userId) ?? null;

const getAvatarUrl = (email: string) => {
  try {
    const raw = localStorage.getItem(`profile_${email}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return typeof parsed?.avatar_url === 'string' ? parsed.avatar_url : null;
  } catch {
    return null;
  }
};

const isBlocked = (blockerId: string, blockedId: string) =>
  getBlocks().some((block) => block.blockerId === blockerId && block.blockedId === blockedId);

const areUsersConnected = (firstUserId: string, secondUserId: string) =>
  getInvites().some(
    (invite) =>
      invite.status === 'accepted' &&
      ((invite.fromUserId === firstUserId && invite.toUserId === secondUserId) ||
        (invite.fromUserId === secondUserId && invite.toUserId === firstUserId))
  );

const getConnectionCount = (userId: string) =>
  getInvites().filter(
    (invite) =>
      invite.status === 'accepted' && (invite.fromUserId === userId || invite.toUserId === userId)
  ).length;

const getInviteStatus = (currentUserId: string, targetUserId: string): PlatformStudent['inviteStatus'] => {
  const invites = getInvites();
  const relatedInvite = invites.find(
    (invite) =>
      ((invite.fromUserId === currentUserId && invite.toUserId === targetUserId) ||
        (invite.fromUserId === targetUserId && invite.toUserId === currentUserId)) &&
      invite.status === 'accepted'
  );

  if (relatedInvite) {
    return 'connected';
  }

  const sentInvite = invites.find(
    (invite) =>
      invite.fromUserId === currentUserId &&
      invite.toUserId === targetUserId &&
      invite.status === 'pending'
  );

  if (sentInvite) {
    return 'sent';
  }

  const receivedInvite = invites.find(
    (invite) =>
      invite.fromUserId === targetUserId &&
      invite.toUserId === currentUserId &&
      invite.status === 'pending'
  );

  if (receivedInvite) {
    return 'received';
  }

  return 'available';
};

const buildSubtitle = (student: User) => {
  const completedLessons = student.completedLessons.length;
  const currentModule = student.progress.currentModule;

  if (completedLessons > 0) {
    return `${completedLessons} licao${completedLessons > 1 ? 'oes' : ''} concluida${completedLessons > 1 ? 's' : ''} · modulo ${currentModule}`;
  }

  return `Novo estudante na plataforma · modulo ${currentModule}`;
};

const formatThreadMessage = (text: string) => {
  if (text.startsWith('DUEL:')) {
    return text.replace('DUEL:', 'Duelo de estudo:').trim();
  }

  if (text.startsWith('GROUP:')) {
    return text.replace('GROUP:', 'Grupo de estudo:').trim();
  }

  if (text.startsWith('GAME:')) {
    return text.replace('GAME:', 'Jogar na plataforma:').trim();
  }

  return text;
};

export const socialUtils = {
  getProfileSettings(userId: string): SocialProfileSettings {
    const user = getUserById(userId);
    const settingsMap = getProfileSettingsMap();
    if (!user) {
      return {
        bio: '',
        location: '',
        headline: 'Perfil indisponivel',
        skills: [],
        privateProfile: false,
        privatePosts: false,
      };
    }

    return {
      ...getDefaultProfileSettings(user),
      ...(settingsMap[userId] ?? {}),
    };
  },

  updateProfileSettings(userId: string, updates: Partial<SocialProfileSettings>) {
    const user = getUserById(userId);
    if (!user) return null;

    const settingsMap = getProfileSettingsMap();
    settingsMap[userId] = {
      ...getDefaultProfileSettings(user),
      ...(settingsMap[userId] ?? {}),
      ...updates,
    };
    saveProfileSettingsMap(settingsMap);
    return settingsMap[userId];
  },

  isBlocked(blockerId: string, blockedId: string) {
    return isBlocked(blockerId, blockedId);
  },

  areConnected(currentUserId: string, targetUserId: string) {
    if (currentUserId === targetUserId) return true;
    return areUsersConnected(currentUserId, targetUserId);
  },

  getBlockState(currentUserId: string, targetUserId: string) {
    return {
      blockedByMe: isBlocked(currentUserId, targetUserId),
      blockedMe: isBlocked(targetUserId, currentUserId),
    };
  },

  blockUser(blockerId: string, blockedId: string) {
    const blocks = getBlocks();
    const alreadyBlocked = blocks.find(
      (block) => block.blockerId === blockerId && block.blockedId === blockedId
    );
    if (alreadyBlocked) {
      return alreadyBlocked;
    }

    const block: StoredBlock = {
      id: createId(),
      blockerId,
      blockedId,
      createdAt: new Date().toISOString(),
    };
    blocks.unshift(block);
    saveBlocks(blocks);
    return block;
  },

  unblockUser(blockerId: string, blockedId: string) {
    const nextBlocks = getBlocks().filter(
      (block) => !(block.blockerId === blockerId && block.blockedId === blockedId)
    );
    saveBlocks(nextBlocks);
  },

  canViewUserProfile(viewerId: string, targetUserId: string) {
    if (viewerId === targetUserId) return true;
    if (isBlocked(viewerId, targetUserId) || isBlocked(targetUserId, viewerId)) {
      return false;
    }

    const settings = socialUtils.getProfileSettings(targetUserId);
    if (settings.privateProfile && !areUsersConnected(viewerId, targetUserId)) {
      return false;
    }

    return true;
  },

  canViewUserPosts(viewerId: string, targetUserId: string) {
    if (viewerId === targetUserId) return true;
    if (isBlocked(viewerId, targetUserId) || isBlocked(targetUserId, viewerId)) {
      return false;
    }

    const settings = socialUtils.getProfileSettings(targetUserId);
    const connected = areUsersConnected(viewerId, targetUserId);

    if (settings.privateProfile && !connected) {
      return false;
    }

    if (settings.privatePosts && !connected) {
      return false;
    }

    return true;
  },

  getStudentProfile(viewerId: string, targetUserId: string): StudentProfileSummary | null {
    const user = getUserById(targetUserId);
    if (!user) return null;

    const { blockedByMe, blockedMe } = socialUtils.getBlockState(viewerId, targetUserId);
    const settings = socialUtils.getProfileSettings(targetUserId);

    return {
      user,
      subtitle: buildSubtitle(user),
      completedLessons: user.completedLessons.length,
      inviteStatus: getInviteStatus(viewerId, targetUserId),
      connectionsCount: getConnectionCount(targetUserId),
      avatarUrl: getAvatarUrl(user.email),
      settings,
      blockedByMe,
      blockedMe,
      canViewProfile: socialUtils.canViewUserProfile(viewerId, targetUserId),
      canViewPosts: socialUtils.canViewUserPosts(viewerId, targetUserId),
    };
  },

  getPlatformStudents(currentUserId: string): PlatformStudent[] {
    return authUtils
      .getAllUsers()
      .filter((student) => student.id !== currentUserId)
      .filter(
        (student) =>
          !isBlocked(currentUserId, student.id) &&
          !isBlocked(student.id, currentUserId)
      )
      .map((student) => ({
        user: student,
        inviteStatus: getInviteStatus(currentUserId, student.id),
        subtitle: buildSubtitle(student),
        completedLessons: student.completedLessons.length,
      }))
      .sort((left, right) => {
        const statusOrder = { received: 0, available: 1, sent: 2, connected: 3 };
        const byStatus = statusOrder[left.inviteStatus] - statusOrder[right.inviteStatus];
        if (byStatus !== 0) return byStatus;
        return right.completedLessons - left.completedLessons;
      });
  },

  getBlockedUsers(currentUserId: string) {
    return getBlocks()
      .filter((block) => block.blockerId === currentUserId)
      .map((block) => getUserById(block.blockedId))
      .filter((user): user is User => user !== null);
  },

  sendInvite(fromUserId: string, toUserId: string) {
    const invites = getInvites();
    const existingInvite = invites.find(
      (invite) =>
        (invite.fromUserId === fromUserId && invite.toUserId === toUserId) ||
        (invite.fromUserId === toUserId && invite.toUserId === fromUserId)
    );

    if (existingInvite) {
      return existingInvite;
    }

    const invite: StoredInvite = {
      id: createId(),
      fromUserId,
      toUserId,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    invites.unshift(invite);
    saveInvites(invites);
    return invite;
  },

  acceptInvite(currentUserId: string, otherUserId: string) {
    const invites = getInvites();
    const nextInvites = invites.map((invite) =>
      invite.fromUserId === otherUserId &&
      invite.toUserId === currentUserId &&
      invite.status === 'pending'
        ? { ...invite, status: 'accepted' as const }
        : invite
    );

    saveInvites(nextInvites);
  },

  getPendingInviteCount(userId: string) {
    return getInvites().filter((invite) => invite.toUserId === userId && invite.status === 'pending').length;
  },

  getDashboardNotifications(userId: string): SocialNotification[] {
    const usersById = new Map(authUtils.getAllUsers().map((user) => [user.id, user]));

    const inviteNotifications = getInvites()
      .filter((invite) => invite.toUserId === userId && invite.status === 'pending')
      .map((invite) => ({
        id: `invite-${invite.id}`,
        type: 'invite' as const,
        text: `${usersById.get(invite.fromUserId)?.name || 'Um estudante'} quer conectar com voce.`,
        createdAt: formatRelativeTime(invite.createdAt),
      }));

    const messageNotifications = getThreads()
      .flatMap((thread) => {
        const lastMessage = thread.messages[thread.messages.length - 1];
        if (!lastMessage || !thread.participantIds.includes(userId) || lastMessage.senderId === userId) {
          return [];
        }

        const otherUser = usersById.get(findOtherParticipantId(thread, userId));
        const messageType = lastMessage.text.startsWith('DUEL:')
          ? 'challenge'
          : lastMessage.text.startsWith('GROUP:')
          ? 'group'
          : lastMessage.text.startsWith('GAME:')
          ? 'game'
          : 'message';
        const messageText =
          messageType === 'challenge'
            ? `${otherUser?.name || 'Um estudante'} convidou voce para um duelo de estudo.`
            : messageType === 'group'
            ? `${otherUser?.name || 'Um estudante'} convidou voce para um grupo de estudo.`
            : messageType === 'game'
            ? `${otherUser?.name || 'Um estudante'} convidou voce para jogar na plataforma.`
            : `Nova mensagem de ${otherUser?.name || 'um estudante'}.`;
        return [
          {
            id: `message-${thread.id}`,
            type: messageType,
            text: messageText,
            createdAt: formatRelativeTime(lastMessage.createdAt),
          },
        ];
      });

    return [...inviteNotifications, ...messageNotifications].slice(0, 6);
  },

  getMessageThreads(currentUserId: string): ThreadSummary[] {
    const usersById = new Map(authUtils.getAllUsers().map((user) => [user.id, user]));

    return getThreads()
      .filter((thread) => thread.participantIds.includes(currentUserId))
      .map((thread) => {
        const participantId = findOtherParticipantId(thread, currentUserId);
        const participant = usersById.get(participantId);
        const lastMessage = thread.messages[thread.messages.length - 1];

        if (!participant) {
          return null;
        }

        return {
          id: thread.id,
          participant,
          lastMessage: lastMessage?.text || 'Conversa iniciada',
          lastMessageAt: lastMessage?.createdAt ?? null,
          unread: lastMessage && lastMessage.senderId !== currentUserId ? 1 : 0,
          messages: thread.messages.map((message) => ({
            id: message.id,
            senderId: message.senderId,
            author: usersById.get(message.senderId)?.name || 'Estudante',
            text: formatThreadMessage(message.text),
            time: formatRelativeTime(message.createdAt),
            isMe: message.senderId === currentUserId,
          })),
        };
      })
      .filter((thread): thread is ThreadSummary => thread !== null)
      .sort((left, right) => {
        const leftTime = left.lastMessageAt ? new Date(left.lastMessageAt).getTime() : 0;
        const rightTime = right.lastMessageAt ? new Date(right.lastMessageAt).getTime() : 0;
        return rightTime - leftTime;
      });
  },

  getMessageBadgeCount(userId: string) {
    return socialUtils.getMessageThreads(userId).filter((thread) => thread.unread > 0).length;
  },

  startConversation(currentUserId: string, otherUserId: string) {
    if (!socialUtils.canViewUserProfile(currentUserId, otherUserId)) {
      return null;
    }

    const threads = getThreads();
    const existingThread = threads.find(
      (thread) =>
        thread.participantIds.includes(currentUserId) && thread.participantIds.includes(otherUserId)
    );

    if (existingThread) {
      return existingThread.id;
    }

    const newThread: StoredThread = {
      id: createId(),
      participantIds: [currentUserId, otherUserId],
      messages: [],
    };

    threads.unshift(newThread);
    saveThreads(threads);
    return newThread.id;
  },

  sendDirectMessage(fromUserId: string, toUserId: string, text: string) {
    const threads = getThreads();
    const existingThread = threads.find(
      (thread) => thread.participantIds.includes(fromUserId) && thread.participantIds.includes(toUserId)
    );

    const message: StoredMessage = {
      id: createId(),
      senderId: fromUserId,
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };

    if (existingThread) {
      existingThread.messages.push(message);
    } else {
      threads.unshift({
        id: createId(),
        participantIds: [fromUserId, toUserId],
        messages: [message],
      });
    }

    saveThreads(threads);
  },

  inviteToStudyDuel(fromUserId: string, toUserId: string) {
    socialUtils.sendDirectMessage(
      fromUserId,
      toUserId,
      'DUEL: Vamos fazer um duelo de estudo e comparar quem conclui a proxima licao primeiro?'
    );
  },

  inviteToStudyGroup(fromUserId: string, toUserId: string) {
    socialUtils.sendDirectMessage(
      fromUserId,
      toUserId,
      'GROUP: Quero te convidar para um grupo de estudo dentro da plataforma. Vamos organizar horarios e tarefas?'
    );
  },

  inviteToPlayOnPlatform(fromUserId: string, toUserId: string) {
    socialUtils.sendDirectMessage(
      fromUserId,
      toUserId,
      'GAME: Bora jogar e praticar na plataforma agora?'
    );
  },
};
