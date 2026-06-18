
import React, { useEffect, useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { Lesson } from '../../types';
import { logicGuides } from '../../data/lessons/logicGuides';
import { generateLessonAssistantReply, getLessonVideoSuggestions } from '../../utils/lessonAssistant';
import {
  BookOpen,
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Cpu,
  MessageSquare,
  RefreshCw,
  Send,
  Video
} from 'lucide-react';

interface LessonContentProps {
  lesson: Lesson;
}

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  content: string;
}

interface LessonChapter {
  id: string;
  label: string;
  title: string;
  summary: string;
  topics: string[];
  calloutTitle: string;
  calloutText: string;
  codeExample?: string;
}

const logic1Chapters: LessonChapter[] = [
  {
    id: 'panorama',
    label: 'Capitulo 1',
    title: 'O que e logica de programacao',
    summary:
      'Logica de programacao e a habilidade de organizar instrucoes de forma clara para resolver um problema. Antes de escrever codigo em JavaScript, Python ou C, voce aprende a pensar na ordem correta das acoes.',
    topics: [
      'Programar e transformar um problema em uma sequencia de passos.',
      'Algoritmo e o nome dado a essa sequencia organizada de instrucoes.',
      'Quanto melhor a logica, mais facil fica aprender qualquer linguagem.',
      'O computador executa exatamente o que voce descreve, nao o que voce imaginou.'
    ],
    calloutTitle: 'Visao NetAcad',
    calloutText:
      'Primeiro voce aprende a pensar como solucionador de problemas. Depois traduz essa logica para uma linguagem de programacao.',
    codeExample: `INICIO
  objetivo <- "resolver um problema"
  passo_1 <- "entender o problema"
  passo_2 <- "definir a sequencia de acoes"
  passo_3 <- "testar a solucao"
FIM`
  },
  {
    id: 'internet-history',
    label: 'Capitulo 2',
    title: 'Historia da internet e evolucao da programacao',
    summary:
      'A internet nasceu de redes militares e academicas, cresceu com a web e impulsionou novas linguagens, aplicativos e servicos online. A programacao evoluiu junto com essa necessidade de conectar pessoas, sistemas e dados.',
    topics: [
      'As primeiras redes de computadores abriram caminho para a internet moderna.',
      'A web tornou mais facil publicar paginas, trocar informacoes e criar servicos online.',
      'Com a internet, o desenvolvimento passou a conectar usuarios, servidores, bancos de dados e APIs.',
      'Esse crescimento criou oportunidades em front-end, back-end, mobile, cloud, seguranca e dados.'
    ],
    calloutTitle: 'Resumo rapido',
    calloutText:
      'Entender essa evolucao ajuda voce a perceber como a programacao saiu de maquinas isoladas para sistemas conectados no mundo inteiro.'
  },
  {
    id: 'language-types',
    label: 'Capitulo 3',
    title: 'Tipos de linguagens e areas da programacao',
    summary:
      'Existem linguagens criadas para finalidades diferentes. Algumas sao muito proximas da maquina, outras focam produtividade, web, ciencia de dados, jogos ou automacao.',
    topics: [
      'Linguagens de baixo nivel ficam mais proximas do hardware.',
      'Linguagens de alto nivel facilitam leitura, escrita e manutencao.',
      'Exemplos: C e C++ em sistemas, Java e C# em aplicacoes, JavaScript na web, Python em automacao e dados.',
      'A logica de programacao e a base comum entre todas essas linguagens.'
    ],
    calloutTitle: 'Mapa mental',
    calloutText:
      'Voce nao precisa decorar todas as linguagens agora. O mais importante e entender que cada uma resolve problemas em contextos diferentes.'
  },
  {
    id: 'compiler-interpreter',
    label: 'Capitulo 4',
    title: 'Compiladores, interpretadores e execucao',
    summary:
      'Depois que voce escreve um programa, ele precisa ser entendido pela maquina. Isso pode acontecer por compilacao, interpretacao ou modelos hibridos.',
    topics: [
      'Compilador traduz o programa inteiro antes da execucao.',
      'Interpretador le e executa instrucoes durante a execucao.',
      'Linguagens modernas podem usar maquinas virtuais e etapas mistas.',
      'Entender esse processo ajuda a ler erros e a depurar programas.'
    ],
    calloutTitle: 'Exemplo pratico',
    calloutText:
      'Quando um erro aparece, voce precisa saber se ele surgiu na escrita do codigo, na traducao para maquina ou durante a execucao do programa.',
    codeExample: `algoritmo "exemplo_execucao"
var
  nome: caractere
inicio
  nome <- "Carlos"
  escreval("Ola, ", nome)
fimalgoritmo`
  },
  {
    id: 'core-concepts',
    label: 'Capitulo 5',
    title: 'Conceitos centrais: algoritmo, variavel, entrada e saida',
    summary:
      'Toda base de logica passa por alguns blocos essenciais: receber dados, guardar valores, processar informacoes e exibir resultados.',
    topics: [
      'Entrada e tudo o que o programa recebe: teclado, mouse, arquivo, sensor ou API.',
      'Variavel guarda dados que podem mudar ao longo do algoritmo.',
      'Processamento e a etapa em que a regra do problema e aplicada.',
      'Saida e o resultado final mostrado ao usuario ou enviado para outro sistema.'
    ],
    calloutTitle: 'Estrutura classica',
    calloutText:
      'Muitos problemas podem ser pensados com a formula: entrada -> processamento -> saida.',
    codeExample: `INICIO
  nome <- "Ana"
  curso <- "Logica de Programacao"
  ESCREVA "Estudante: " + nome
  ESCREVA "Curso: " + curso
FIM`
  },
  {
    id: 'next-step',
    label: 'Capitulo 6',
    title: 'Preparacao para as proximas aulas',
    summary:
      'Depois desta introducao, voce esta pronto para entrar em variaveis, tipos de dados, condicionais, repeticoes e funcoes. Esses temas formam a espinha dorsal de qualquer curso serio de programacao.',
    topics: [
      'Na proxima aula voce vai armazenar dados em variaveis.',
      'Depois aprendera a comparar valores e tomar decisoes.',
      'Em seguida vai repetir tarefas automaticamente com lacos.',
      'Com pratica constante, voce passa da teoria para a resolucao de problemas reais.'
    ],
    calloutTitle: 'Missao desta aula',
    calloutText:
      'Seu objetivo agora e dominar o vocabulario basico e entender o fluxo de como um programa nasce, e executado e gera resultados.'
  }
];

const LessonContent: React.FC<LessonContentProps> = ({ lesson }) => {
  const guide = lesson.language === 'logic' ? logicGuides[lesson.id] : undefined;
  const videoSuggestions = useMemo(() => getLessonVideoSuggestions(lesson), [lesson]);
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(Boolean(videoSuggestions.length));
  const [question, setQuestion] = useState('');
  const [chapterIndex, setChapterIndex] = useState(0);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'assistant-initial',
      role: 'assistant',
      content: `Sou a IA da aula "${lesson.title}". Pergunte sobre conceito, exercicio, codigo ou peca outra explicacao.`
    }
  ]);

  const selectedVideo = videoSuggestions[selectedVideoIndex];
  const chapterStorageKey = `lesson-content-progress-${lesson.id}`;
  const lessonChapters = lesson.id === 'logic-1' ? logic1Chapters : [];
  const currentChapter = lessonChapters[chapterIndex];
  const chapterProgress = lessonChapters.length
    ? ((chapterIndex + 1) / lessonChapters.length) * 100
    : 0;

  useEffect(() => {
    setSelectedVideoIndex(0);
    setShowVideo(Boolean(videoSuggestions.length));
    setQuestion('');
    if (lesson.id === 'logic-1') {
      const storedIndex = Number(localStorage.getItem(chapterStorageKey) || '0');
      const safeIndex =
        Number.isFinite(storedIndex) && storedIndex >= 0 && storedIndex < lessonChapters.length ? storedIndex : 0;
      setChapterIndex(safeIndex);
    } else {
      setChapterIndex(0);
    }
    setChatMessages([
      {
        id: `assistant-initial-${lesson.id}`,
        role: 'assistant',
        content: `Sou a IA da aula "${lesson.title}". Pergunte sobre conceito, exercicio, codigo ou peca outra explicacao.`
      }
    ]);
  }, [chapterStorageKey, lesson.id, lesson.title, lessonChapters.length, videoSuggestions.length]);

  useEffect(() => {
    if (!lessonChapters.length) return;
    localStorage.setItem(chapterStorageKey, String(chapterIndex));
  }, [chapterIndex, chapterStorageKey, lessonChapters.length]);

  const getYouTubeWatchUrl = (url: string) => {
    const match = url.match(/embed\/([^?&/]+)/);
    return match ? `https://www.youtube.com/watch?v=${match[1]}` : url;
  };

  const handleGenerateAnotherVideo = () => {
    if (!videoSuggestions.length) return;
    setSelectedVideoIndex((current) => (current + 1) % videoSuggestions.length);
    setShowVideo(true);
  };

  const handleAskAssistant = () => {
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmedQuestion
    };

    const assistantMessage: ChatMessage = {
      id: `assistant-${Date.now()}`,
      role: 'assistant',
      content: generateLessonAssistantReply(lesson, trimmedQuestion)
    };

    setChatMessages((current) => [...current, userMessage, assistantMessage]);
    setQuestion('');
  };

  return (
    <div className="space-y-6">
      {selectedVideo && (
        <Card className="overflow-hidden rounded-none border-0 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white shadow-xl">
          <CardHeader>
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  <Badge className="border border-cyan-400/30 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/10">
                    Video na plataforma
                  </Badge>
                  <Badge className="border border-white/10 bg-white/10 text-slate-100 hover:bg-white/10">
                    {selectedVideo.source}
                  </Badge>
                </div>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Video className="w-5 h-5" />
                  {selectedVideo.title}
                </CardTitle>
                <p className="max-w-6xl text-sm leading-7 text-slate-300">
                  Assista sem sair da aula. Se quiser outra explicacao em video, use a opcao de gerar outro video.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  onClick={() => setShowVideo(true)}
                  className="rounded-none bg-cyan-500 text-slate-950 hover:bg-cyan-400"
                >
                  Ver video na plataforma
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleGenerateAnotherVideo}
                  className="rounded-none border-slate-700 bg-slate-900 text-slate-100 hover:bg-slate-800"
                >
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Gerar outro video
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  asChild
                  className="rounded-none border-slate-700 bg-slate-900 text-slate-100 hover:bg-slate-800"
                >
                  <a href={getYouTubeWatchUrl(selectedVideo.url)} target="_blank" rel="noreferrer">
                    Abrir no YouTube
                  </a>
                </Button>
              </div>
            </div>
          </CardHeader>
          {showVideo && (
            <CardContent className="pt-0">
              <div className="overflow-hidden rounded-none border border-white/10 bg-black/40">
                <div className="aspect-video w-full">
                  <iframe
                    width="100%"
                    height="100%"
                    src={selectedVideo.url}
                    title={selectedVideo.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </CardContent>
          )}
        </Card>
      )}

      {guide ? (
        <>
          {lesson.id === 'logic-1' && currentChapter ? (
            <div className="space-y-6">
              <Card className="overflow-hidden rounded-none border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-200 bg-[#04AA6D] px-6 py-5 text-white">
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge className="border border-white/20 bg-white/10 text-white hover:bg-white/10">
                      Introducao a logica
                    </Badge>
                    <Badge className="border border-white/20 bg-white/10 text-white hover:bg-white/10">
                      {currentChapter.label}
                    </Badge>
                    <span className="text-sm font-medium">{chapterIndex + 1} de {lessonChapters.length}</span>
                  </div>
                  <h3 className="mt-3 text-3xl font-bold">{currentChapter.title}</h3>
                  <p className="mt-2 max-w-5xl text-base leading-8 text-white/90">{currentChapter.summary}</p>
                </div>

                <CardContent className="space-y-6 p-0">
                  <div className="px-6 pt-6">
                    <div className="flex items-center justify-between text-sm text-slate-600">
                      <span>Progresso do conteudo</span>
                      <span>{Math.round(chapterProgress)}%</span>
                    </div>
                    <Progress value={chapterProgress} className="mt-2 h-2.5" />
                  </div>

                  <div className="space-y-4 px-6">
                    {currentChapter.topics.map((topic, index) => (
                      <div key={topic} className="rounded-xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
                        <div className="flex items-start gap-4">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#04AA6D] text-sm font-bold text-white">
                            {index + 1}
                          </div>
                          <p className="text-base leading-8 text-slate-700">{topic}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="px-6">
                    <div className="rounded-xl border-l-4 border-[#04AA6D] bg-emerald-50 p-5">
                      <p className="text-sm font-semibold text-emerald-800">{currentChapter.calloutTitle}</p>
                      <p className="mt-2 text-base leading-7 text-emerald-900">{currentChapter.calloutText}</p>
                    </div>
                  </div>

                  {currentChapter.codeExample && (
                    <div className="px-6">
                      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center gap-2 text-xl font-semibold text-slate-900">
                          <Cpu className="h-5 w-5 text-violet-600" />
                          Exemplo
                        </div>
                        <p className="mt-3 text-base leading-7 text-slate-700">
                          Leia este exemplo com calma e observe a ordem das instrucoes.
                        </p>
                        <pre className="mt-4 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-5 font-mono text-sm leading-7 text-emerald-300">
                          <code>{currentChapter.codeExample}</code>
                        </pre>
                      </div>
                    </div>
                  )}

                  <div className="border-t border-slate-200 bg-slate-50 px-6 py-5">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                      <div className="flex items-center gap-2 text-base font-semibold text-slate-800">
                        <BookOpen className="h-5 w-5 text-[#04AA6D]" />
                        Continue para o proximo conteudo
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setChapterIndex((current) => Math.max(current - 1, 0))}
                          disabled={chapterIndex === 0}
                          className="rounded-lg"
                        >
                          <ChevronLeft className="mr-2 h-4 w-4" />
                          Voltar
                        </Button>
                        <Button
                          type="button"
                          onClick={() =>
                            setChapterIndex((current) => Math.min(current + 1, lessonChapters.length - 1))
                          }
                          disabled={chapterIndex === lessonChapters.length - 1}
                          className="rounded-lg bg-[#04AA6D] text-white hover:bg-[#059862]"
                        >
                          Next
                          <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <>
              <Card className="overflow-hidden border-0 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white shadow-xl rounded-none">
                <CardContent className="space-y-6 p-8 xl:p-10 2xl:p-11">
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge className="border border-cyan-400/40 bg-cyan-500/15 px-3 py-1 text-cyan-200 hover:bg-cyan-500/15">
                      Guia de Logica
                    </Badge>
                    <Badge className="border border-white/10 bg-white/10 px-3 py-1 text-slate-100 hover:bg-white/10">
                      Aula {lesson.title}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-3xl font-semibold">{lesson.title}</h3>
                    <p className="max-w-7xl text-base leading-8 text-slate-200">{guide.intro}</p>
                  </div>

                  <div className="grid gap-6">
                    <div className="rounded-none border border-white/10 bg-white/5 p-7">
                      <div className="mb-3 flex items-center gap-2 text-cyan-200">
                        <BrainCircuit className="h-4 w-4" />
                        <span className="text-sm font-semibold">Objetivo da aula</span>
                      </div>
                      <p className="text-base leading-8 text-slate-100">{guide.objective}</p>
                    </div>

                    <div className="rounded-none border border-white/10 bg-white/5 p-7">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                        Foco da pratica
                      </p>
                      <p className="mt-3 text-base leading-8 text-slate-100">{guide.practiceFocus}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-none 2xl:col-span-12">
                <CardHeader>
                  <CardTitle className="text-xl">Exemplo explicado</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 px-6 pb-6">
                  <p className="text-base leading-7 text-slate-700">
                    Leia o exemplo abaixo como se cada linha fosse uma instrucao que o computador executa em ordem.
                  </p>
                  <pre className="overflow-x-auto rounded-none border border-slate-800 bg-slate-950 p-5 font-mono text-sm leading-7 text-emerald-300">
                    <code>{lesson.code}</code>
                  </pre>
                </CardContent>
              </Card>
            </>
          )}
        </>
      ) : (
        <Card className="rounded-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Video className="w-5 h-5" />
              Conteudo da aula
            </CardTitle>
          </CardHeader>
          <CardContent className="p-7">
            <div className="whitespace-pre-wrap text-base leading-8 text-slate-700">
              {lesson.content}
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="overflow-hidden rounded-none border-0 bg-slate-950 text-slate-100 shadow-xl">
        <CardHeader className="border-b border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <MessageSquare className="h-5 w-5 text-cyan-300" />
                Chat da IA da aula
              </CardTitle>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Faca perguntas sobre o conteudo, peca uma explicacao mais simples ou solicite ajuda para o exercicio.
              </p>
            </div>
            <Badge className="w-fit rounded-none border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-cyan-200 hover:bg-cyan-500/10">
              IA contextual
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="grid gap-5 p-5 xl:grid-cols-12 xl:p-6">
          <div className="rounded-none border border-slate-800 bg-[#111827] p-4 xl:col-span-7">
            <div className="max-h-[420px] space-y-4 overflow-y-auto pr-1">
              {chatMessages.map((message) => (
                <div
                  key={message.id}
                  className={`max-w-[92%] rounded-none border px-4 py-3 text-sm leading-7 ${
                    message.role === 'assistant'
                      ? 'border-cyan-500/20 bg-cyan-500/10 text-slate-100'
                      : 'ml-auto border-slate-700 bg-slate-900 text-slate-100'
                  }`}
                >
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                    {message.role === 'assistant' ? 'IA da aula' : 'Voce'}
                  </p>
                  <div className="whitespace-pre-wrap">{message.content}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 xl:col-span-5">
            <div className="rounded-none border border-slate-800 bg-slate-900 p-4">
              <p className="text-sm font-semibold text-slate-100">Perguntas sugeridas</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  'Explique esta aula de forma simples',
                  'Como resolvo o exercicio?',
                  'Me mostre o primeiro passo',
                  'Gerar outra explicacao'
                ].map((suggestion) => (
                  <Button
                    key={suggestion}
                    type="button"
                    variant="outline"
                    onClick={() => setQuestion(suggestion)}
                    className="rounded-none border-slate-700 bg-slate-950 text-slate-100 hover:bg-slate-800"
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </div>

            <div className="rounded-none border border-slate-800 bg-slate-900 p-4">
              <p className="mb-3 text-sm font-semibold text-slate-100">Sua pergunta</p>
              <Textarea
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="Exemplo: explique variaveis, me ajude no exercicio ou gere outra explicacao."
                className="min-h-[160px] rounded-none border-slate-700 bg-slate-950 text-slate-100 placeholder:text-slate-500"
              />
              <div className="mt-3 flex flex-wrap gap-2">
                <Button
                  type="button"
                  onClick={handleAskAssistant}
                  className="rounded-none bg-cyan-500 text-slate-950 hover:bg-cyan-400"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Perguntar para a IA
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setQuestion('Como resolvo este exercicio passo a passo?')}
                  className="rounded-none border-slate-700 bg-slate-950 text-slate-100 hover:bg-slate-800"
                >
                  Ajuda no exercicio
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LessonContent;
