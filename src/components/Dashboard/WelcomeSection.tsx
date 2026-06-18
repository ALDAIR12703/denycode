
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';

interface WelcomeSectionProps {
  userName: string;
}

const WelcomeSection: React.FC<WelcomeSectionProps> = ({ userName }) => {
  return (
    <Card className="mb-8 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 border-0 shadow-xl">
      <CardContent className="p-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-white/20 rounded-full">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white">
            Bem-vindo de volta, {userName}! 👋
          </h2>
        </div>
        <p className="text-blue-100 text-lg">
          Continue sua jornada de aprendizado em programação. 
          Você está indo muito bem!
        </p>
        <div className="mt-6 flex gap-4">
          <div className="px-4 py-2 bg-white/10 rounded-full backdrop-blur-sm">
            <span className="text-white text-sm font-medium">🔥 Sequência ativa</span>
          </div>
          <div className="px-4 py-2 bg-white/10 rounded-full backdrop-blur-sm">
            <span className="text-white text-sm font-medium">⭐ Nível Iniciante</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default WelcomeSection;
