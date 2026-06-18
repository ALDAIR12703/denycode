import React, { useEffect, useMemo, useState } from 'react';
import { Search, UserPlus, Users } from 'lucide-react';
import { PageLayout } from '@/components/Layout/PageLayout';
import { authUtils } from '@/utils/auth';
import { socialUtils } from '@/utils/social';
import { toast } from 'sonner';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { useNavigate } from 'react-router-dom';

const Rede: React.FC = () => {
  const user = authUtils.getCurrentUser();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!user) {
      return;
    }

    authUtils
      .syncUsersFromBackend()
      .then(() => setRefreshKey((value) => value + 1))
      .catch(() => {
        toast.error('Nao foi possivel atualizar a lista de usuarios da plataforma.');
      });
  }, [user]);

  if (!user) return null;

  const people = useMemo(
    () =>
      socialUtils
        .getPlatformStudents(user.id)
        .filter((person) =>
          `${person.user.name} ${person.user.email} ${person.subtitle}`
            .toLowerCase()
            .includes(search.toLowerCase())
        ),
    [refreshKey, search, user.id]
  );

  const refreshSocial = () => setRefreshKey((value) => value + 1);

  const handleInvite = (studentId: string) => {
    socialUtils.sendInvite(user.id, studentId);
    toast.success('Convite enviado com sucesso.');
    refreshSocial();
  };

  const handleAccept = (studentId: string) => {
    socialUtils.acceptInvite(user.id, studentId);
    toast.success('Convite aceito.');
    refreshSocial();
  };

  return (
    <PageLayout user={user}>
      <div className="mx-auto max-w-7xl px-2 py-2 sm:px-4">
        <header className="mb-6 flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 text-white">
            <Users className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Minha rede</h1>
        </header>

        <div className="mb-6 flex gap-3 items-center">
          <div className="relative w-full max-w-xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full h-10 rounded-full border border-slate-200 bg-white pl-10 pr-4 outline-none focus:ring-2 focus:ring-emerald-400"
              placeholder="Pesquisar pessoas, habilidades..."
            />
          </div>
        </div>

        <div className="space-y-4">
          {people.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white/80 p-5 text-sm text-slate-500">
              Nenhum estudante encontrado com esse filtro.
            </div>
          )}

          {people.length > 0 && (
            <div className="px-10">
              <Carousel opts={{ align: 'start', loop: false }} className="w-full">
                <CarouselContent>
                  {people.map((p) => (
                    <CarouselItem key={p.user.id} className="basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                      <article className="rounded-[20px] border border-white/20 bg-white/85 p-4 shadow-sm backdrop-blur">
                        <div className="flex items-start gap-3">
                          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-emerald-500/15 to-cyan-500/15 text-base font-bold text-emerald-700">
                            {p.user.name.slice(0, 1).toUpperCase()}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="truncate text-sm font-semibold text-slate-800">{p.user.name}</h3>
                              <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-600">
                                {p.user.progress.currentModule}
                              </span>
                            </div>
                            <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-600">{p.subtitle}</p>
                            <p className="mt-2 truncate text-[11px] text-slate-400">{p.user.email}</p>
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-2">
                          <span className="text-[11px] font-medium text-slate-500">Licoes</span>
                          <span className="text-xs font-bold text-slate-700">{p.completedLessons}</span>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => navigate(`/student/${p.user.id}`)}
                            className="inline-flex w-full items-center justify-center rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            Ver perfil
                          </button>
                          {p.inviteStatus === 'available' && (
                            <button
                              type="button"
                              onClick={() => handleInvite(p.user.id)}
                              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                            >
                              <UserPlus className="h-4 w-4" />
                              Conectar
                            </button>
                          )}
                          {p.inviteStatus === 'received' && (
                            <button
                              type="button"
                              onClick={() => handleAccept(p.user.id)}
                              className="w-full rounded-full bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                            >
                              Aceitar
                            </button>
                          )}
                          {p.inviteStatus === 'sent' && (
                            <span className="inline-flex w-full items-center justify-center rounded-full bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
                              Pendente
                            </span>
                          )}
                          {p.inviteStatus === 'connected' && (
                            <span className="inline-flex w-full items-center justify-center rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                              Conectado
                            </span>
                          )}
                        </div>
                      </article>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-0 border-slate-200 bg-white text-slate-700 hover:bg-slate-50" />
                <CarouselNext className="right-0 border-slate-200 bg-white text-slate-700 hover:bg-slate-50" />
              </Carousel>
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
};

export default Rede;
