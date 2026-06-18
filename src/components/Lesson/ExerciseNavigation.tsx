
import React from 'react';
import { Button } from '@/components/ui/button';
import { Exercise } from '../../types';
import { CheckCircle, Lock } from 'lucide-react';

interface ExerciseNavigationProps {
  exercises: Exercise[];
  currentExercise: number;
  completedExercises: string[];
  onExerciseSelect: (index: number) => void;
  hiddenExerciseIds?: string[];
}

const ExerciseNavigation: React.FC<ExerciseNavigationProps> = ({
  exercises,
  currentExercise,
  completedExercises,
  onExerciseSelect,
  hiddenExerciseIds = [],
}) => {
  return (
    <div className="space-y-2">
      {exercises.map((ex, index) => (
        hiddenExerciseIds.includes(ex.id) ? null : (
        <Button
          key={ex.id}
          variant={index === currentExercise ? "default" : "outline"}
          className="w-full justify-between rounded-none border-slate-200 bg-white/90 px-4 py-6 text-left shadow-sm"
          onClick={() => onExerciseSelect(index)}
          disabled={index > currentExercise && !completedExercises.includes(exercises[index - 1]?.id)}
        >
          <span className="flex items-center">
            {completedExercises.includes(ex.id) ? (
              <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
            ) : index > currentExercise ? (
              <Lock className="w-4 h-4 mr-2 text-gray-400" />
            ) : null}
            {index + 1}. {ex.title}
          </span>
        </Button>
        )
      ))}
    </div>
  );
};

export default ExerciseNavigation;
