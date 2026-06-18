
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { BookOpen, Code, Code2, CheckCircle, Target, Zap } from 'lucide-react';

interface Module {
  id: string;
  name: string;
}

interface ModuleProgressCardProps {
  selectedModule: string;
  modules: Module[];
  moduleProgress: number;
  completedLessons: number;
  totalLessons: number;
}

const ModuleProgressCard: React.FC<ModuleProgressCardProps> = ({
  selectedModule,
  modules,
  moduleProgress,
  completedLessons,
  totalLessons
}) => {
  const getModuleIcon = () => {
    switch (selectedModule) {
      case 'logic':
        return BookOpen;
      case 'javascript':
        return Code;
      case 'php':
        return Code;
      case 'python':
        return Code2;
      default:
        return BookOpen;
    }
  };

  const getModuleGradient = () => {
    switch (selectedModule) {
      case 'logic':
        return 'from-green-500 via-emerald-500 to-green-600';
      case 'javascript':
        return 'from-yellow-500 via-amber-500 to-orange-600';
      case 'php':
        return 'from-indigo-500 via-purple-500 to-violet-600';
      case 'python':
        return 'from-blue-500 via-cyan-500 to-teal-600';
      default:
        return 'from-blue-500 to-indigo-600';
    }
  };

  const getModuleDescription = () => {
    switch (selectedModule) {
      case 'logic':
        return 'Desenvolvendo o pensamento computacional';
      case 'javascript':
        return 'Criando interatividade na web';
      case 'php':
        return 'Construindo aplicações web robustas';
      case 'python':
        return 'Explorando a programação versátil';
      default:
        return 'Aprendendo programação';
    }
  };

  const IconComponent = getModuleIcon();
  const gradientClass = getModuleGradient();
  const description = getModuleDescription();

  return (
    <Card className="mb-8 border-0 shadow-2xl bg-gradient-to-br from-white via-gray-50 to-blue-50 overflow-hidden relative">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" 
             style={{
               backgroundImage: `radial-gradient(circle at 20px 20px, currentColor 2px, transparent 0)`,
               backgroundSize: '40px 40px'
             }} 
        />
      </div>
      
      <CardHeader className={`pb-6 bg-gradient-to-r ${gradientClass} text-white relative overflow-hidden`}>
        {/* Decorative shapes */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12" />
        
        <CardTitle className="flex items-center gap-4 text-2xl relative z-10">
          <div className="p-4 bg-white/20 rounded-2xl shadow-2xl backdrop-blur-sm">
            <IconComponent className="w-8 h-8" />
          </div>
          <div>
            <div className="font-bold">
              {modules.find(m => m.id === selectedModule)?.name}
            </div>
            <div className="text-white/90 text-sm font-normal mt-1">
              {description}
            </div>
          </div>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-8 p-8 relative z-10">
        <div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-semibold text-gray-700 flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-600" />
              Progresso do Módulo
            </span>
            <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {Math.round(moduleProgress)}%
            </span>
          </div>
          <Progress 
            value={moduleProgress} 
            className="h-6 bg-gray-100 shadow-inner" 
          />
          <div className="mt-2 text-sm text-gray-600 flex items-center gap-1">
            <Zap className="w-4 h-4 text-yellow-500" />
            Você está progredindo muito bem!
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-200 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-green-500 rounded-lg">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-semibold text-green-700">Concluídas</span>
            </div>
            <div className="text-4xl font-bold text-green-600 mb-1">{completedLessons}</div>
            <div className="text-sm text-green-600">lições finalizadas</div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-blue-500 rounded-lg">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-semibold text-blue-700">Total</span>
            </div>
            <div className="text-4xl font-bold text-blue-600 mb-1">{totalLessons}</div>
            <div className="text-sm text-blue-600">lições disponíveis</div>
          </div>
        </div>
        
        {/* Motivational message */}
        <div className={`p-6 rounded-2xl bg-gradient-to-r ${gradientClass} text-white relative overflow-hidden`}>
          <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
          <div className="relative z-10">
            <h4 className="font-bold text-lg mb-2">🎯 Continue assim!</h4>
            <p className="text-white/90">
              {moduleProgress >= 80 
                ? "Você está quase dominando este módulo!" 
                : moduleProgress >= 50 
                  ? "Ótimo progresso! Continue focado nos estudos." 
                  : "Cada lição te deixa mais próximo do sucesso!"}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ModuleProgressCard;
