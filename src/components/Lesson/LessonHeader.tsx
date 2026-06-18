
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Lesson } from '../../types';

interface LessonHeaderProps {
  lesson: Lesson;
  progress: number;
}

const LessonHeader: React.FC<LessonHeaderProps> = ({ lesson, progress }) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-2xl mb-2">{lesson.title}</CardTitle>
            <p className="text-gray-600">{lesson.description}</p>
            <div className="flex gap-2 mt-2">
              <Badge variant="secondary">{lesson.module}</Badge>
              <Badge variant="outline">{lesson.language}</Badge>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500 mb-1">Progresso</div>
            <Progress value={progress} className="w-32" />
            <div className="text-sm mt-1">{Math.round(progress)}%</div>
          </div>
        </div>
      </CardHeader>
    </Card>
  );
};

export default LessonHeader;
