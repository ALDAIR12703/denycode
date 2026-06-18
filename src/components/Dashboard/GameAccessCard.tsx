
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Gamepad2, PlayCircle, Zap } from 'lucide-react';
import { User } from '../../types';

interface GameAccessCardProps {
  user: User;
  onGameSelect: () => void;
}

const GameAccessCard: React.FC<GameAccessCardProps> = ({ user, onGameSelect }) => {
  return (
    <Card className="border-0 bg-gradient-to-br from-violet-600 via-fuchsia-600 to-cyan-600 text-white shadow-[0_24px_60px_rgba(109,40,217,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(109,40,217,0.45)]">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <div className="rounded-none bg-white/20 p-1.5 backdrop-blur-sm">
            <Gamepad2 className="w-4 h-4" />
          </div>
          CodeGame
          <div className="ml-auto">
            <Zap className="w-3.5 h-3.5 text-yellow-300" />
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-3 text-xs leading-relaxed text-fuchsia-100">
          Aprenda programação de forma divertida com desafios interativos!
        </p>
        <div className="mb-3 flex gap-2">
          <div className="rounded-none bg-white/10 px-2.5 py-0.5 text-[10px] backdrop-blur-sm">
            🎮 Interativo
          </div>
          <div className="rounded-none bg-white/10 px-2.5 py-0.5 text-[10px] backdrop-blur-sm">
            🏆 Ranking
          </div>
        </div>
        <Button
          onClick={onGameSelect}
          className="w-full rounded-none bg-white font-semibold text-violet-700 shadow-lg hover:bg-slate-100 h-8 text-xs"
          disabled={!user.unlockedFeatures.includes('game')}
        >
          <PlayCircle className="w-3.5 h-3.5 mr-2" />
          Jogar Agora
        </Button>
      </CardContent>
    </Card>
  );
};

export default GameAccessCard;
