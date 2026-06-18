
import { Lesson } from '../../types';
import { logicLessons } from './logic';
import { javascriptLessons } from './javascript';
import { phpLessons } from './php';
import { pythonLessons } from './python';

export const lessons: Lesson[] = [
  ...logicLessons,
  ...javascriptLessons,
  ...phpLessons,
  ...pythonLessons
];

export const getModules = () => {
  const modules = [...new Set(lessons.map(lesson => lesson.module))];
  return modules.map(module => ({
    id: module,
    name: module.charAt(0).toUpperCase() + module.slice(1),
    lessons: lessons.filter(lesson => lesson.module === module)
  }));
};

export const getLessonById = (id: string) => lessons.find(lesson => lesson.id === id);

export const getNextLesson = (currentLessonId: string) => {
  const currentIndex = lessons.findIndex(lesson => lesson.id === currentLessonId);
  return currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;
};
