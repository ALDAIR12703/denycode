
import React, { useEffect, useMemo, useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Lesson, User } from '../../types';
import { authUtils } from '../../utils/auth';
import { cn } from '../../lib/utils';
import LessonHeader from './LessonHeader';
import LessonContent from './LessonContent';
import ExerciseView from './ExerciseView';
import ExerciseNavigation from './ExerciseNavigation';
import LessonCompletion from './LessonCompletion';
import { PortugolEditor } from '../PortugolEditor/PortugolEditor';

interface LessonViewProps {
  lesson: Lesson;
  user: User;
  onComplete: () => void;
  onNext: () => void;
}

const LessonView: React.FC<LessonViewProps> = ({ lesson, user, onComplete, onNext }) => {
  const [currentExercise, setCurrentExercise] = useState(0);
  const [completedExercises, setCompletedExercises] = useState<string[]>([]);
  const [portugolCompleted, setPortugolCompleted] = useState(false);
  const [activeTab, setActiveTab] = useState<'content' | 'exercises'>('content');
  const hiddenExerciseIds = useMemo(
    () => (lesson.id === 'logic-1' ? ['logic-1-ex1'] : []),
    [lesson.id]
  );
  const visibleExercises = useMemo(
    () => lesson.exercises.filter((item) => !hiddenExerciseIds.includes(item.id)),
    [hiddenExerciseIds, lesson.exercises]
  );
  const totalExercises = visibleExercises.length;

  useEffect(() => {
    const restoredExercises = user.progress.completedExercises.filter((exerciseId) =>
      visibleExercises.some((item) => item.id === exerciseId)
    );
    const firstIncompleteIndex = visibleExercises.findIndex(
      (item) => !restoredExercises.includes(item.id)
    );

    setCompletedExercises(restoredExercises);
    setCurrentExercise(firstIncompleteIndex >= 0 ? firstIncompleteIndex : 0);
    setPortugolCompleted(user.completedLessons.includes(lesson.id));
  }, [lesson.id, user.completedLessons, user.progress.completedExercises, visibleExercises]);

  const exercise = visibleExercises[currentExercise];
  const isLessonComplete = completedExercises.length === totalExercises;
  const progress = totalExercises > 0 ? (completedExercises.length / totalExercises) * 100 : 100;

  const handleExerciseComplete = (exerciseId: string) => {
    const newCompleted = Array.from(new Set([...completedExercises, exerciseId]));
    setCompletedExercises(newCompleted);

    // Auto advance to next exercise
    setTimeout(() => {
      if (currentExercise < totalExercises - 1) {
        setCurrentExercise(currentExercise + 1);
      }
    }, 1500);
  };

  const handlePortugolComplete = () => {
    setPortugolCompleted(true);
    completeLesson();
  };

  const completeLesson = () => {
    authUtils.updateUserProgress(user.id, {
      currentLesson: lesson.id,
      currentModule: lesson.module,
      completedExercises: Array.from(
        new Set([...user.progress.completedExercises, ...visibleExercises.map((ex) => ex.id)])
      )
    });
    
    onComplete();
  };

  // Determine if we should show the Portugol editor
  const showPortugolEditor = isLessonComplete && lesson.hasPortugolExercise && !portugolCompleted;

  return (
    <div className="space-y-6">
      <LessonHeader lesson={lesson} progress={progress} />

      <div className={cn('grid grid-cols-1 gap-6 2xl:grid-cols-[minmax(0,1fr)_250px]')}>
        <div className={cn('min-w-0')}>
          <Tabs
            value={activeTab}
            onValueChange={(value) => setActiveTab(value as 'content' | 'exercises')}
            className="space-y-4"
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="content">Conteúdo</TabsTrigger>
              <TabsTrigger value="exercises">
                Exercícios ({completedExercises.length}/{totalExercises})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="content">
              <LessonContent lesson={lesson} />
            </TabsContent>

            <TabsContent value="exercises">
              <div className="space-y-6">
                {exercise && (
                  <ExerciseView
                    exercise={exercise}
                    exerciseIndex={currentExercise}
                    totalExercises={totalExercises}
                    language={lesson.language}
                    user={user}
                    completedExercises={completedExercises}
                    onExerciseComplete={handleExerciseComplete}
                  />
                )}

                {showPortugolEditor && (
                  <PortugolEditor
                    initialCode={lesson.code}
                    onComplete={handlePortugolComplete}
                  />
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-4 2xl:pl-1">
          <ExerciseNavigation
            exercises={visibleExercises}
            currentExercise={currentExercise}
            completedExercises={completedExercises}
            onExerciseSelect={setCurrentExercise}
            hiddenExerciseIds={hiddenExerciseIds}
          />

          {isLessonComplete && (!lesson.hasPortugolExercise || portugolCompleted) && (
            <LessonCompletion onNext={onNext} />
          )}
        </div>
      </div>
    </div>
  );
};

export default LessonView;
