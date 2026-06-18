
import React from 'react';
import { PageLayout } from '@/components/Layout/PageLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Bell, CheckCircle, XCircle, Clock, Star, Award } from 'lucide-react';
import { authUtils } from '@/utils/auth';

const NotificacoesPage: React.FC = () => {
  const user = authUtils.getCurrentUser();

  if (!user) return null;

  const notifications = [
    {
      id: 1,
      title: 'Aula concluída!',
      content: 'Parabéns, você terminou "Introdução à Lógica de Programação"!',
      type: 'success',
      time: '2 horas atrás',
    },
    {
      id: 2,
      title: 'Novo módulo liberado',
      content: 'Você completou o módulo de Lógica, o próximo módulo "JavaScript" está disponível para desbloqueio!',
      type: 'info',
      time: '1 dia atrás',
    },
    {
      id: 3,
      title: 'Novo curso adicionado',
      content: 'Adicionamos um novo curso sobre "Estruturas de Dados"!',
      type: 'info',
      time: '2 dias atrás',
    },
    {
      id: 4,
      title: 'Desafio resolvido',
      content: 'Você ganhou 50 pontos por resolver o desafio "Tabuada do 5"!',
      type: 'success',
      time: '3 dias atrás',
    },
    {
      id: 5,
      title: 'Falha no login',
      content: 'Houve uma tentativa de login falha no seu perfil. Verifique sua senha!',
      type: 'error',
      time: '1 semana atrás',
    }
  ];

  const getIcon = (type: string) => {
    switch(type) {
      case 'success':
        return <CheckCircle className="w-6 h-6 text-emerald-500" />;
      case 'error':
        return <XCircle className="w-6 h-6 text-rose-500" />;
      case 'info':
        return <Clock className="w-6 h-6 text-blue-500" />;
      default:
        return <Bell className="w-6 h-6 text-slate-500" />;
    }
  };

  const getBg = (type: string) => {
    switch(type) {
      case 'success':
        return 'bg-emerald-50 border-emerald-200';
      case 'error':
        return 'bg-rose-50 border-rose-200';
      case 'info':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-slate-50 border-slate-200';
    }
  };

  return (
    <PageLayout user={user}>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-3 rounded-none">
            <Bell className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Notificações</h1>
            <p className="text-slate-600">Veja suas notificações recentes</p>
          </div>
        </div>

        <div className="space-y-4">
          {notifications.map(notif => (
            <Card key={notif.id} className={`border rounded-none ${getBg(notif.type)}`}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  {getIcon(notif.type)}
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className="text-lg font-semibold text-slate-900">{notif.title}</h3>
                      <span className="text-xs text-slate-500">{notif.time}</span>
                    </div>
                    <p className="text-slate-700 mt-1">{notif.content}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PageLayout>
  );
};

export default NotificacoesPage;
