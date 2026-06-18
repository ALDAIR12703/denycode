
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, ArrowRight } from 'lucide-react';

interface LessonCompletionProps {
  onNext: () => void;
}

const LessonCompletion: React.FC<LessonCompletionProps> = ({ onNext }) => {
  return (
    <Card className="bg-green-50 border-green-200">
      <CardContent className="p-4 text-center">
        <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
        <h3 className="font-bold text-green-800 mb-2">Lição Concluída!</h3>
        <p className="text-sm text-green-700 mb-4">
          Parabéns! Você completou todos os exercícios desta lição.
        </p>
        <Button
          onClick={onNext}
          className="w-full bg-green-600 hover:bg-green-700"
        >
          Próxima Lição
          <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </CardContent>
    </Card>
  );
};

export default LessonCompletion;
