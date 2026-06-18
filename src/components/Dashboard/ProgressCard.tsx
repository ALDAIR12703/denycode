import React from 'react';
import { User } from '../../types';
import { Trophy, TrendingUp } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';

interface ProgressCardProps {
  user: User;
  totalProgress: number;
  totalLessons: number;
}

const ProgressCard: React.FC<ProgressCardProps> = ({ user, totalProgress, totalLessons }) => {
  return (
    <Card className="rounded-none border border-slate-200 bg-white shadow-md transition-all duration-300 hover:shadow-[0_22px_60px_rgba(15,23,42,0.12)]">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg text-slate-900">
          <div className="rounded-none bg-gradient-to-br from-amber-400 to-orange-500 p-3 shadow-md">
            <Trophy className="w-5 h-5 text-white" />
          </div>
          Seu Progresso
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-slate-700">Progresso Geral</span>
            <span className="text-sm font-bold text-amber-600">{Math.round(totalProgress)}%</span>
          </div>
          <div className="h-3 w-full rounded-none bg-amber-100 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-500"
              style={{ width: `${Math.min(totalProgress, 100)}%` }}
            />
          </div>
          <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
            <TrendingUp className="w-3 h-3" />
            {user.completedLessons.length} de {totalLessons} lições concluídas
          </p>
        </div>

        <div className="rounded-none border border-amber-100 bg-amber-50/70 p-4">
          <h4 className="mb-3 font-medium text-slate-700">Pontuação Total</h4>
          <div className="flex items-center gap-2 text-3xl font-bold text-amber-600">
            {user.progress.totalScore}
            <span className="text-sm font-normal text-slate-500">pontos</span>
          </div>
          <div className="mt-2 text-xs font-medium text-emerald-600">
            Evolução visível no seu painel
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProgressCard;
