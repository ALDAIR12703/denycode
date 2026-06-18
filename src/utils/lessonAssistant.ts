import { Lesson } from '../types';
import { logicGuides } from '../data/lessons/logicGuides';

export interface VideoSuggestion {
  title: string;
  url: string;
  source: string;
}

const lessonVideoSuggestions: Record<string, VideoSuggestion[]> = {
  'logic-1': [
    {
      title: 'Introducao a Logica de Programacao',
      url: 'https://www.youtube.com/embed/8mei6uVttho',
      source: 'YouTube'
    },
    {
      title: 'Algoritmos e Portugol para iniciantes',
      url: 'https://www.youtube.com/embed/5rZqYPKIwkY',
      source: 'YouTube'
    },
    {
      title: 'Primeiros passos com pseudocodigo',
      url: 'https://www.youtube.com/embed/Z1Yd7upQsXY',
      source: 'YouTube'
    }
  ],
  'logic-2': [
    {
      title: 'Variaveis e tipos de dados',
      url: 'https://www.youtube.com/embed/F6kjbn9rn0U',
      source: 'YouTube'
    },
    {
      title: 'Como guardar valores em variaveis',
      url: 'https://www.youtube.com/embed/GQp1zzTwrIg',
      source: 'YouTube'
    }
  ],
  'logic-3': [
    {
      title: 'Estruturas condicionais SE e SENAO',
      url: 'https://www.youtube.com/embed/pJb0jJ7t7Wc',
      source: 'YouTube'
    },
    {
      title: 'Decisoes em algoritmos',
      url: 'https://www.youtube.com/embed/VMj-3S1tku0',
      source: 'YouTube'
    }
  ],
  'logic-4': [
    {
      title: 'Laco PARA em logica de programacao',
      url: 'https://www.youtube.com/embed/Ck2T0m4Jx0I',
      source: 'YouTube'
    }
  ],
  'logic-5': [
    {
      title: 'Laco ENQUANTO explicado',
      url: 'https://www.youtube.com/embed/w4G63M0d2I8',
      source: 'YouTube'
    }
  ],
  'logic-6': [
    {
      title: 'Funcoes e procedimentos',
      url: 'https://www.youtube.com/embed/2l5m5i8Z5xE',
      source: 'YouTube'
    }
  ],
  'logic-7': [
    {
      title: 'Vetores e arrays para iniciantes',
      url: 'https://www.youtube.com/embed/YQ4M2v3FQf0',
      source: 'YouTube'
    }
  ],
  'logic-8': [
    {
      title: 'Selection Sort e ordenacao',
      url: 'https://www.youtube.com/embed/Ns4TPTC8whw',
      source: 'YouTube'
    }
  ]
};

const normalizeText = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

export const getLessonVideoSuggestions = (lesson: Lesson): VideoSuggestion[] => {
  const fallbackVideos = lesson.videoUrl
    ? [{ title: `${lesson.title} na plataforma`, url: lesson.videoUrl, source: 'Plataforma' }]
    : [];

  const specificVideos = lessonVideoSuggestions[lesson.id] ?? [];
  const merged = [...fallbackVideos, ...specificVideos];

  return merged.filter(
    (video, index, array) => array.findIndex((candidate) => candidate.url === video.url) === index,
  );
};

export const generateLessonAssistantReply = (lesson: Lesson, question: string): string => {
  const guide = lesson.language === 'logic' ? logicGuides[lesson.id] : undefined;
  const firstExercise = lesson.exercises[0];
  const normalizedQuestion = normalizeText(question);

  if (normalizedQuestion.includes('video')) {
    return `Voce pode usar "Gerar outro video" para trocar a recomendacao desta aula sem sair da plataforma. Depois assista ao video atual e volte para praticar no exercicio.`;
  }

  if (
    normalizedQuestion.includes('exercicio') ||
    normalizedQuestion.includes('codigo') ||
    normalizedQuestion.includes('resolver') ||
    normalizedQuestion.includes('dica')
  ) {
    return [
      `Para avancar neste exercicio, foque em: ${firstExercise?.description ?? 'ler o enunciado com calma.'}`,
      firstExercise?.hints.length
        ? `Dicas objetivas: ${firstExercise.hints.join(' | ')}`
        : 'Comece pela estrutura basica e valide a saida passo a passo.',
      `Saida esperada: ${firstExercise?.expectedOutput ?? 'consulte o enunciado da aula.'}`
    ].join('\n\n');
  }

  if (normalizedQuestion.includes('variavel')) {
    return 'Variavel e um espaco nomeado para guardar um valor. Primeiro voce cria um nome claro, depois atribui um dado e por fim usa esse dado em calculos ou mensagens.';
  }

  if (normalizedQuestion.includes('condicional') || normalizedQuestion.includes('se') || normalizedQuestion.includes('senao')) {
    return 'Condicional serve para decidir o caminho do algoritmo. Se a regra for verdadeira, o bloco do SE roda. Caso contrario, o bloco do SENAO entra em acao.';
  }

  if (normalizedQuestion.includes('para') || normalizedQuestion.includes('repeticao') || normalizedQuestion.includes('enquanto') || normalizedQuestion.includes('loop')) {
    return 'Estruturas de repeticao executam um bloco varias vezes. Use PARA quando souber quantas repeticoes quer fazer e ENQUANTO quando a repeticao depender de uma condicao.';
  }

  if (normalizedQuestion.includes('funcao') || normalizedQuestion.includes('procedimento')) {
    return 'Funcao organiza o codigo em partes reutilizaveis. Ela pode receber parametros, processar valores e retornar um resultado para o algoritmo principal.';
  }

  if (normalizedQuestion.includes('array') || normalizedQuestion.includes('vetor')) {
    return 'Array ou vetor guarda varios valores em uma unica estrutura. O mais comum e percorrer esses itens com um loop para somar, mostrar ou comparar os dados.';
  }

  if (guide) {
    return [
      `Resumo rapido da aula: ${guide.objective}`,
      `Pense assim: ${guide.analogy}`,
      `Proximo passo sugerido: ${guide.steps[0]}`
    ].join('\n\n');
  }

  return [
    `A aula atual e "${lesson.title}".`,
    `Objetivo: ${lesson.description}.`,
    'Se quiser, pergunte sobre conceito, exercicio, codigo, video ou sobre qual passo fazer primeiro.'
  ].join('\n\n');
};
