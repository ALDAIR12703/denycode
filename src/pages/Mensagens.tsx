
import React, { useEffect, useMemo, useState } from 'react';
import { PageLayout } from '@/components/Layout/PageLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Search, Send, MessageCircle, UserPlus, Users } from 'lucide-react';
import { authUtils } from '@/utils/auth';
import { socialUtils } from '@/utils/social';
import { toast } from 'sonner';

const MensagensPage: React.FC = () => {
  const user = authUtils.getCurrentUser();
  const [search, setSearch] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  if (!user) return null;

  const threads = useMemo(() => socialUtils.getMessageThreads(user.id), [refreshKey, user.id]);
  const students = useMemo(() => socialUtils.getPlatformStudents(user.id), [refreshKey, user.id]);
  const filteredThreads = useMemo(
    () =>
      threads.filter((thread) =>
        thread.participant.name.toLowerCase().includes(search.toLowerCase())
      ),
    [search, threads]
  );

  useEffect(() => {
    if (!filteredThreads.length) {
      setSelectedChatId(null);
      return;
    }

    if (!selectedChatId || !filteredThreads.some((thread) => thread.id === selectedChatId)) {
      setSelectedChatId(filteredThreads[0].id);
    }
  }, [filteredThreads, selectedChatId]);

  const currentChat = filteredThreads.find((thread) => thread.id === selectedChatId) ?? null;

  const refreshSocialData = () => {
    setRefreshKey((value) => value + 1);
  };

  const sendMessage = () => {
    if (!currentChat || !newMessage.trim()) return;

    socialUtils.sendDirectMessage(user.id, currentChat.participant.id, newMessage);
    setNewMessage('');
    refreshSocialData();
  };

  const startConversationWithStudent = (studentId: string) => {
    const threadId = socialUtils.startConversation(user.id, studentId);
    setSelectedChatId(threadId);
    refreshSocialData();
  };

  const sendInvite = (studentId: string) => {
    socialUtils.sendInvite(user.id, studentId);
    toast.success('Convite enviado com sucesso.');
    refreshSocialData();
  };

  const acceptInvite = (studentId: string) => {
    socialUtils.acceptInvite(user.id, studentId);
    toast.success('Convite aceito. Agora voces podem conversar.');
    startConversationWithStudent(studentId);
  };

  const suggestionList = students.slice(0, 6);

  return (
    <PageLayout user={user}>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[320px_minmax(0,1fr)_340px]">
        <Card className="overflow-hidden rounded-none border border-[#d8e4ff] bg-white shadow-sm">
          <CardHeader className="border-b border-slate-200 bg-[#f0f2f5]">
            <CardTitle className="flex items-center justify-between text-slate-900">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-[#1877f2]" />
                Mensagens
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="h-11 w-full rounded-full border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-[#1877f2]"
                placeholder="Pesquisar conversas"
              />
            </div>

            <div className="max-h-[68vh] space-y-2 overflow-y-auto">
              {filteredThreads.length === 0 && (
                <div className="rounded-none border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-500">
                  Ainda nao existe nenhuma conversa real. Convide estudantes da plataforma ao lado.
                </div>
              )}

              {filteredThreads.map((chat) => (
                <button
                  key={chat.id}
                  type="button"
                  onClick={() => setSelectedChatId(chat.id)}
                  className={`w-full rounded-none border p-4 text-left transition ${
                    selectedChatId === chat.id
                      ? 'border-[#1877f2] bg-[#e7f3ff]'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#e7f3ff] font-bold text-[#1877f2]">
                      {chat.participant.name.slice(0, 1).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate font-semibold text-slate-900">{chat.participant.name}</p>
                        {chat.unread > 0 && (
                          <span className="rounded-full bg-[#1877f2] px-2 py-0.5 text-[11px] font-semibold text-white">
                            {chat.unread}
                          </span>
                        )}
                      </div>
                      <p className="truncate text-sm text-slate-500">{chat.lastMessage}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="flex min-h-[76vh] flex-col overflow-hidden rounded-none border border-[#d8e4ff] bg-white shadow-sm">
          <CardHeader className="border-b border-slate-200 bg-white">
            {currentChat ? (
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-[#e7f3ff] font-bold text-[#1877f2]">
                  {currentChat.participant.name.slice(0, 1).toUpperCase()}
                </div>
                <div>
                  <CardTitle className="text-lg text-slate-900">{currentChat.participant.name}</CardTitle>
                  <p className="text-sm text-slate-500">{currentChat.participant.email}</p>
                </div>
              </div>
            ) : (
              <CardTitle className="text-lg text-slate-900">Selecione uma conversa</CardTitle>
            )}
          </CardHeader>

          <CardContent className="flex flex-1 flex-col gap-4 overflow-hidden p-4">
            {!currentChat ? (
              <div className="grid flex-1 place-items-center rounded-none border border-dashed border-slate-300 bg-[#f7f8fa] p-8 text-center">
                <div>
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#e7f3ff] text-[#1877f2]">
                    <MessageCircle className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">Nenhuma conversa selecionada</h3>
                  <p className="mt-2 text-sm text-slate-500">Envie um convite ou clique em Mensagem em um estudante para iniciar uma conversa real.</p>
                </div>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto rounded-none bg-[#f0f2f5] p-4">
                  {currentChat.messages.length === 0 && (
                    <div className="rounded-none border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-500">
                      Conversa iniciada. Envie a primeira mensagem.
                    </div>
                  )}

                  {currentChat.messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[75%] rounded-[18px] px-4 py-3 shadow-sm ${
                          msg.isMe ? 'bg-[#1877f2] text-white' : 'bg-white text-slate-900'
                        }`}
                      >
                        {!msg.isMe && <p className="mb-1 text-xs font-semibold text-slate-500">{msg.author}</p>}
                        <p className="text-sm leading-6">{msg.text}</p>
                        <p className={`mt-1 text-[11px] ${msg.isMe ? 'text-blue-100' : 'text-slate-400'}`}>{msg.time}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3 border-t border-slate-200 pt-4">
                  <Textarea
                    value={newMessage}
                    onChange={(event) => setNewMessage(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' && !event.shiftKey) {
                        event.preventDefault();
                        sendMessage();
                      }
                    }}
                    placeholder="Escreva uma mensagem..."
                    className="resize-none rounded-[18px] border-slate-200"
                    rows={2}
                  />
                  <Button
                    onClick={sendMessage}
                    className="rounded-full bg-[#1877f2] px-5 hover:bg-[#166fe5]"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card className="overflow-hidden rounded-none border border-[#d8e4ff] bg-white shadow-sm">
          <CardHeader className="border-b border-slate-200 bg-[#f0f2f5]">
            <CardTitle className="flex items-center gap-2 text-slate-900">
              <Users className="h-5 w-5 text-[#1877f2]" />
              Convidar estudantes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 p-4">
            {suggestionList.length === 0 && (
              <div className="rounded-none border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-500">
                Ainda nao ha outros estudantes cadastrados na plataforma.
              </div>
            )}

            {suggestionList.map((student) => (
              <article key={student.user.id} className="rounded-none border border-slate-200 bg-white p-4">
                <div className="flex items-start gap-3">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#e7f3ff] font-bold text-[#1877f2]">
                    {student.user.name.slice(0, 1).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-semibold text-slate-900">{student.user.name}</h3>
                    <p className="text-sm text-slate-500">{student.subtitle}</p>
                    <p className="mt-1 text-xs text-slate-400">{student.user.email}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {student.inviteStatus === 'available' && (
                        <button
                          type="button"
                          onClick={() => sendInvite(student.user.id)}
                          className="inline-flex items-center gap-2 rounded-full bg-[#1877f2] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#166fe5]"
                        >
                          <UserPlus className="h-4 w-4" />
                          Convidar
                        </button>
                      )}
                      {student.inviteStatus === 'received' && (
                        <button
                          type="button"
                          onClick={() => acceptInvite(student.user.id)}
                          className="rounded-full bg-[#16a34a] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#15803d]"
                        >
                          Aceitar
                        </button>
                      )}
                      {student.inviteStatus === 'sent' && (
                        <span className="rounded-full bg-[#e7f3ff] px-4 py-2 text-sm font-semibold text-[#1877f2]">
                          Pendente
                        </span>
                      )}
                      {student.inviteStatus === 'connected' && (
                        <button
                          type="button"
                          onClick={() => startConversationWithStudent(student.user.id)}
                          className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
                        >
                          Mensagem
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
};

export default MensagensPage;
