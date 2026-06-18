
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import CodeEditor from '../CodeEditor/CodeEditor';
import { Exercise, User } from '../../types';
import { validateExercise } from '../../utils/codeExecutor';
import { authUtils } from '../../utils/auth';
import { CheckCircle, Lightbulb } from 'lucide-react';

interface ExerciseViewProps {
  exercise: Exercise;
  exerciseIndex: number;
  totalExercises: number;
  language: string;
  user: User;
  completedExercises: string[];
  onExerciseComplete: (exerciseId: string) => void;
}

const ExerciseView: React.FC<ExerciseViewProps> = ({
  exercise,
  exerciseIndex,
  totalExercises,
  language,
  user,
  completedExercises,
  onExerciseComplete
}) => {
  const [userCode, setUserCode] = useState('');
  const [showHints, setShowHints] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (exercise) {
      setUserCode(exercise.starterCode);
    }
  }, [exercise]);

  const validateCurrentExercise = async () => {
    if (!exercise) return;

    setIsValidating(true);
    setFeedback('');

    try {
      const isValid = await validateExercise(userCode, exercise.expectedOutput, language);
      
      if (isValid) {
        setFeedback('✅ Exercício concluído com sucesso!');

        const currentUser = authUtils.getCurrentUser() ?? user;
        const completedExerciseIds = Array.from(
          new Set([...currentUser.progress.completedExercises, exercise.id])
        );
        const scoreIncrement = currentUser.progress.completedExercises.includes(exercise.id) ? 0 : 10;

        authUtils.updateUserProgress(user.id, {
          completedExercises: completedExerciseIds,
          totalScore: currentUser.progress.totalScore + scoreIncrement
        });

        onExerciseComplete(exercise.id);
      } else {
        setFeedback('❌ A saída não está correta. Verifique seu código e tente novamente.');
      }
    } catch (error) {
      setFeedback('❌ Erro ao validar o exercício. Verifique a sintaxe do seu código.');
    } finally {
      setIsValidating(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-lg">
              {exercise.title}
            </CardTitle>
            <div className="flex gap-2">
              {completedExercises.includes(exercise.id) && (
                <Badge className="bg-green-600">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Completo
                </Badge>
              )}
              <Badge variant="outline">
                {exerciseIndex + 1} de {totalExercises}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="mb-4">{exercise.description}</p>
          
          {feedback && (
            <div className={`p-3 rounded mb-4 ${
              feedback.includes('✅') 
                ? 'bg-green-50 text-green-800 border border-green-200' 
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}>
              {feedback}
            </div>
          )}

          <div className="flex gap-2 mb-4">
            <Button
              onClick={validateCurrentExercise}
              disabled={isValidating || completedExercises.includes(exercise.id)}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isValidating ? 'Validando...' : 'Validar Solução'}
            </Button>
            
            <Button
              onClick={() => setShowHints(!showHints)}
              variant="outline"
            >
              <Lightbulb className="w-4 h-4 mr-1" />
              {showHints ? 'Ocultar' : 'Mostrar'} Dicas
            </Button>
          </div>

          {showHints && exercise.hints.length > 0 && (
            <Card className="bg-yellow-50 border-yellow-200">
              <CardContent className="p-4">
                <h4 className="font-medium mb-2">💡 Dicas:</h4>
                <ul className="list-disc list-inside space-y-1">
                  {exercise.hints.map((hint, index) => (
                    <li key={index} className="text-sm">{hint}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>

      <CodeEditor
        initialCode={exercise.starterCode}
        language={language}
        onCodeChange={setUserCode}
      />
    </div>
  );
};

export default ExerciseView;
