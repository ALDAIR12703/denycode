
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Lock, PlayCircle, BookOpen } from 'lucide-react';
import { Lesson } from '../../types';

interface LessonCardProps {
  lesson: Lesson;
  isUnlocked: boolean;
  isCompleted: boolean;
  isCurrent: boolean;
  onLessonSelect: (lessonId: string) => void;
}

const LessonCard: React.FC<LessonCardProps> = ({
  lesson,
  isUnlocked,
  isCompleted,
  isCurrent,
  onLessonSelect
}) => {
  return (
    <Card 
      className={`h-full w-full cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-0 ${
        isCurrent 
          ? 'ring-2 ring-blue-500 shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50' 
          : isCompleted 
            ? 'bg-gradient-to-br from-green-50 to-emerald-50 shadow-md'
            : 'bg-white shadow-md'
      } ${!isUnlocked ? 'opacity-60' : ''}`}
      onClick={() => isUnlocked && onLessonSelect(lesson.id)}
    >
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg flex items-center gap-3">
            <div className={`p-2 rounded-lg ${
              isCompleted 
                ? 'bg-green-500' 
                : !isUnlocked 
                  ? 'bg-gray-400' 
                  : isCurrent
                    ? 'bg-blue-500'
                    : 'bg-indigo-500'
            }`}>
              {isCompleted ? (
                <CheckCircle className="w-5 h-5 text-white" />
              ) : !isUnlocked ? (
                <Lock className="w-5 h-5 text-white" />
              ) : (
                <PlayCircle className="w-5 h-5 text-white" />
              )}
            </div>
            <span className="text-gray-800">{lesson.title}</span>
          </CardTitle>
          
          <div className="flex gap-2">
            {isCurrent && (
              <Badge className="bg-blue-500 text-white text-xs shadow-sm">
                Atual
              </Badge>
            )}
            {isCompleted && (
              <Badge className="bg-green-500 text-white text-xs shadow-sm">
                ✓ Completo
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-gray-600 text-sm leading-relaxed">
          {lesson.description}
        </p>
        
        <div className="flex justify-between items-center">
          <Badge variant="outline" className="text-xs font-medium border-gray-300">
            {lesson.language}
          </Badge>
          
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <BookOpen className="w-3 h-3" />
            <span>{lesson.exercises.length} exercício{lesson.exercises.length !== 1 ? 's' : ''}</span>
          </div>
        </div>
        
        {!isUnlocked && lesson.prerequisites.length > 0 && (
          <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="text-xs text-yellow-700 flex items-center gap-2">
              <span>🔒</span>
              <span>Complete as lições anteriores para desbloquear</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default LessonCard;
