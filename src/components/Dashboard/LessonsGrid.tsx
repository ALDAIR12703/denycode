
import React from 'react';
import LessonCard from './LessonCard';
import { Lesson, User } from '../../types';

interface LessonsGridProps {
  lessons: Lesson[];
  selectedModule: string;
  user: User;
  onLessonSelect: (lessonId: string) => void;
  isLessonUnlocked: (lesson: Lesson) => boolean;
}

const LessonsGrid: React.FC<LessonsGridProps> = ({
  lessons,
  selectedModule,
  user,
  onLessonSelect,
  isLessonUnlocked
}) => {
  return (
    <div className="grid grid-cols-1 gap-4">
      {lessons
        .filter(lesson => lesson.module === selectedModule)
        .map(lesson => {
          const isUnlocked = isLessonUnlocked(lesson);
          const isCompleted = user.completedLessons.includes(lesson.id);
          const isCurrent = user.progress.currentLesson === lesson.id;

          return (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              isUnlocked={isUnlocked}
              isCompleted={isCompleted}
              isCurrent={isCurrent}
              onLessonSelect={onLessonSelect}
            />
          );
        })}
    </div>
  );
};

export default LessonsGrid;
