
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Trophy, Target, Zap, Star, Building, Computer, Car, Lightbulb, Code2 } from 'lucide-react';

interface GameLevel {
  id: number;
  title: string;
  description: string;
  challenge: string;
  code: string;
  expectedOutput: string;
  points: number;
  difficulty: 'fácil' | 'médio' | 'difícil';
  theme: 'city' | 'computer' | 'robot' | 'traffic' | 'python';
  language: 'javascript' | 'python';
  animation?: string;
}

const gameLevels: GameLevel[] = [
  // JavaScript levels
  {
    id: 1,
    title: 'Robô Perdido na Cidade',
    description: 'Um robô está perdido no centro da cidade e precisa encontrar o caminho de casa!',
    challenge: 'Complete o código para fazer o robô dizer "Voltando para casa!" e navegar pela cidade',
    code: 'console.log("🤖 Robô iniciado na cidade!");\n// Complete aqui para o robô falar\nconsole.log("🏠 Chegou em casa!");',
    expectedOutput: '🤖 Robô iniciado na cidade!\n🗣️ Voltando para casa!\n🏠 Chegou em casa!',
    points: 50,
    difficulty: 'fácil',
    theme: 'city',
    language: 'javascript',
    animation: 'animate-bounce'
  },
  {
    id: 2,
    title: 'Sistema de Semáforos',
    description: 'A cidade precisa de um sistema inteligente para controlar o trânsito!',
    challenge: 'Programe um loop que alterne as cores do semáforo: Verde → Amarelo → Vermelho',
    code: 'const cores = ["🟢 Verde", "🟡 Amarelo", "🔴 Vermelho"];\n// Crie um loop para mostrar as 3 cores\n',
    expectedOutput: '🟢 Verde\n🟡 Amarelo\n🔴 Vermelho',
    points: 75,
    difficulty: 'médio',
    theme: 'traffic',
    language: 'javascript',
    animation: 'animate-pulse'
  },
  {
    id: 3,
    title: 'Computador da Nasa',
    description: 'O computador da estação espacial precisa calcular a velocidade de escape!',
    challenge: 'Calcule a soma de 15 + 25 e multiplique por 2 para obter a velocidade',
    code: 'let velocidadeBase = 15;\nlet aceleracao = 25;\n// Complete o cálculo: (velocidadeBase + aceleracao) * 2',
    expectedOutput: '80',
    points: 100,
    difficulty: 'médio',
    theme: 'computer',
    language: 'javascript',
    animation: 'animate-spin'
  },
  
  // Python levels
  {
    id: 4,
    title: 'Snake da IA 🐍',
    description: 'Programe um sistema de inteligência artificial que processa dados como uma cobra!',
    challenge: 'Use Python para criar uma lista de números e calcular a soma',
    code: '# Lista de dados da IA\nnumeros = [10, 20, 30, 40, 50]\n# Complete: calcule a soma usando sum()\ntotal = 0\nprint(f"🐍 IA processou {len(numeros)} dados")\nprint(f"📊 Resultado: {total}")',
    expectedOutput: '🐍 IA processou 5 dados\n📊 Resultado: 150',
    points: 75,
    difficulty: 'fácil',
    theme: 'python',
    language: 'python',
    animation: 'animate-pulse'
  },
  {
    id: 5,
    title: 'Analisador de Dados Python',
    description: 'Crie um sistema que analisa vendas de uma loja virtual!',
    challenge: 'Use um loop for para calcular o total de vendas',
    code: 'vendas = [{"produto": "Notebook", "valor": 2500}, {"produto": "Mouse", "valor": 50}, {"produto": "Teclado", "valor": 150}]\ntotal_vendas = 0\n# Use for para somar todos os valores\nprint(f"💰 Total de vendas: R$ {total_vendas}")',
    expectedOutput: '💰 Total de vendas: R$ 2700',
    points: 100,
    difficulty: 'médio',
    theme: 'python',
    language: 'python',
    animation: 'animate-bounce'
  },
  {
    id: 6,
    title: 'Sistema de Recomendação IA',
    description: 'Crie um algoritmo que recomenda produtos baseado em preferências!',
    challenge: 'Use list comprehension para filtrar produtos por categoria',
    code: 'produtos = [{"nome": "Smartphone", "categoria": "tech", "nota": 4.5}, {"nome": "Livro", "categoria": "educacao", "nota": 4.0}, {"nome": "Laptop", "categoria": "tech", "nota": 4.8}]\n# Use list comprehension para filtrar produtos tech com nota > 4.0\ntech_recomendados = []\nprint("🤖 Produtos recomendados:")\nfor produto in tech_recomendados:\n    print(f"- {produto[\'nome\']} (⭐ {produto[\'nota\']})")',
    expectedOutput: '🤖 Produtos recomendados:\n- Smartphone (⭐ 4.5)\n- Laptop (⭐ 4.8)',
    points: 125,
    difficulty: 'difícil',
    theme: 'python',
    language: 'python',
    animation: 'animate-pulse'
  },
  {
    id: 7,
    title: 'Chatbot Inteligente',
    description: 'Programe um chatbot que responde perguntas usando Python!',
    challenge: 'Crie uma função que processa respostas baseadas em palavras-chave',
    code: 'def chatbot(pergunta):\n    pergunta = pergunta.lower()\n    # Se contém "python", retorne "🐍 Python é incrível!"\n    # Se contém "oi", retorne "👋 Olá! Como posso ajudar?"\n    # Senão, retorne "🤔 Não entendi. Tente novamente."\n    return ""\n\nprint(chatbot("Oi, como vai?"))\nprint(chatbot("Me fale sobre Python"))\nprint(chatbot("Qual é seu nome?"))',
    expectedOutput: '👋 Olá! Como posso ajudar?\n🐍 Python é incrível!\n🤔 Não entendi. Tente novamente.',
    points: 150,
    difficulty: 'difícil',
    theme: 'python',
    language: 'python',
    animation: 'animate-bounce'
  },
  {
    id: 8,
    title: 'Processador de Big Data',
    description: 'Crie um sistema que processa grandes volumes de dados com eficiência!',
    challenge: 'Use geradores para processar dados sem sobrecarregar a memória',
    code: 'def processar_big_data(limite):\n    # Crie um gerador que yielda números pares de 0 até limite\n    for i in range(limite):\n        if i % 2 == 0:\n            yield f"📊 Processando dado: {i}"\n\n# Processe os primeiros 5 itens\nprocessador = processar_big_data(10)\nfor i, resultado in enumerate(processador):\n    if i >= 5:\n        break\n    print(resultado)\nprint("⚡ Processamento otimizado concluído!")',
    expectedOutput: '📊 Processando dado: 0\n📊 Processando dado: 2\n📊 Processando dado: 4\n📊 Processando dado: 6\n📊 Processando dado: 8\n⚡ Processamento otimizado concluído!',
    points: 175,
    difficulty: 'difícil',
    theme: 'python',
    language: 'python',
    animation: 'animate-pulse'
  },

  // More JavaScript levels
  {
    id: 9,
    title: 'Smart City - Luzes Inteligentes',
    description: 'Programe as luzes da cidade para economizar energia!',
    challenge: 'Crie uma função que liga as luzes apenas durante a noite (18h às 6h)',
    code: 'function controlarLuzes(hora) {\n  // Complete: se hora >= 18 OU hora <= 6, retorne "🌃 Luzes ligadas"\n  // senão retorne "☀️ Luzes desligadas"\n}\nconsole.log(controlarLuzes(20));\nconsole.log(controlarLuzes(14));',
    expectedOutput: '🌃 Luzes ligadas\n☀️ Luzes desligadas',
    points: 125,
    difficulty: 'difícil',
    theme: 'city',
    language: 'javascript',
    animation: 'animate-fade-in'
  },
  {
    id: 10,
    title: 'Data Center em Pane',
    description: 'O data center da cidade está sobrecarregado! Otimize o sistema!',
    challenge: 'Crie um array com 5 servidores e conte quantos estão ativos',
    code: 'const servidores = ["🟢 Ativo", "🔴 Inativo", "🟢 Ativo", "🟢 Ativo", "🔴 Inativo"];\nlet ativos = 0;\n// Use um loop para contar quantos servidores estão "🟢 Ativo"\n// Exiba o resultado',
    expectedOutput: '3',
    points: 150,
    difficulty: 'difícil',
    theme: 'computer',
    language: 'javascript',
    animation: 'animate-pulse'
  },
  {
    id: 11,
    title: 'Carros Autônomos',
    description: 'Programe carros autônomos para navegar pela cidade sem acidentes!',
    challenge: 'Crie uma função que detecta obstáculos e para o carro',
    code: 'function dirigirCarro(obstaculo) {\n  // Se obstaculo === true, retorne "🚗 Parando! Obstáculo detectado"\n  // Senão retorne "🚗 Seguindo viagem"\n}\nconsole.log(dirigirCarro(true));\nconsole.log(dirigirCarro(false));',
    expectedOutput: '🚗 Parando! Obstáculo detectado\n🚗 Seguindo viagem',
    points: 175,
    difficulty: 'difícil',
    theme: 'traffic',
    language: 'javascript',
    animation: 'animate-bounce'
  }
];

const CodeGame: React.FC = () => {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [userCode, setUserCode] = useState('');
  const [score, setScore] = useState(0);
  const [completedLevels, setCompletedLevels] = useState<number[]>([]);
  const [feedback, setFeedback] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const level = gameLevels[currentLevel];

  useEffect(() => {
    if (level) {
      setUserCode(level.code);
    }
  }, [level]);

  const getThemeIcon = (theme: string) => {
    switch (theme) {
      case 'city': return <Building className="w-5 h-5" />;
      case 'computer': return <Computer className="w-5 h-5" />;
      case 'traffic': return <Car className="w-5 h-5" />;
      case 'python': return <Code2 className="w-5 h-5" />;
      default: return <Zap className="w-5 h-5" />;
    }
  };

  const getThemeGradient = (theme: string) => {
    switch (theme) {
      case 'city': return 'from-blue-500 to-cyan-600';
      case 'computer': return 'from-green-500 to-emerald-600';
      case 'traffic': return 'from-red-500 to-orange-600';
      case 'python': return 'from-purple-500 to-pink-600';
      default: return 'from-purple-500 to-blue-600';
    }
  };

  const getLanguageColor = (language: string) => {
    switch (language) {
      case 'javascript': return 'bg-yellow-100 text-yellow-800';
      case 'python': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const checkSolution = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 1000);

    const solutions = [
      // JavaScript solutions
      () => userCode.includes('Voltando para casa!'),
      () => userCode.includes('for') || userCode.includes('Verde') && userCode.includes('Amarelo') && userCode.includes('Vermelho'),
      () => userCode.includes('80') || userCode.includes('(velocidadeBase + aceleracao) * 2'),
      
      // Python solutions
      () => userCode.includes('sum(numeros)') || userCode.includes('total = 150'),
      () => userCode.includes('for') && userCode.includes('valor') && userCode.includes('2700'),
      () => userCode.includes('comprehension') || userCode.includes('tech') && userCode.includes('nota'),
      () => userCode.includes('python') && userCode.includes('oi') && userCode.includes('return'),
      () => userCode.includes('yield') && userCode.includes('range'),
      
      // More JavaScript solutions
      () => userCode.includes('18') && userCode.includes('6') && userCode.includes('Luzes ligadas'),
      () => userCode.includes('loop') || userCode.includes('for') && userCode.includes('3'),
      () => userCode.includes('true') && userCode.includes('Parando') && userCode.includes('Seguindo')
    ];

    const isCorrect = solutions[currentLevel] ? solutions[currentLevel]() : false;

    if (isCorrect) {
      setFeedback('🎉 Incrível! Você resolveu o problema da cidade!');
      setScore(score + level.points);
      setCompletedLevels([...completedLevels, level.id]);
      
      setTimeout(() => {
        if (currentLevel < gameLevels.length - 1) {
          setCurrentLevel(currentLevel + 1);
          setFeedback('');
          setShowHint(false);
        } else {
          setFeedback('🏆 Parabéns! Você se tornou um Expert em Programação da Cidade Inteligente!');
        }
      }, 2000);
    } else {
      setFeedback('❌ Ops! Algo não está funcionando. A cidade precisa da sua ajuda!');
    }
  };

  const getHint = (levelId: number) => {
    const hints = [
      'Use console.log("🗣️ Voltando para casa!"); entre as duas linhas existentes',
      'Use um loop for: for(let i = 0; i < cores.length; i++) { console.log(cores[i]); }',
      'Some as duas variáveis e multiplique por 2: console.log((velocidadeBase + aceleracao) * 2);',
      'Use total = sum(numeros) para somar todos os números da lista',
      'Use for venda in vendas: total_vendas += venda["valor"]',
      'Use [p for p in produtos if p["categoria"] == "tech" and p["nota"] > 4.0]',
      'Use if "python" in pergunta: return "🐍 Python é incrível!" elif "oi" in pergunta: return "👋 Olá! Como posso ajudar?"',
      'Use yield para retornar valores um de cada vez no gerador',
      'Use if: if(hora >= 18 || hora <= 6) { return "🌃 Luzes ligadas"; } else { return "☀️ Luzes desligadas"; }',
      'Use for: for(let i = 0; i < servidores.length; i++) { if(servidores[i] === "🟢 Ativo") ativos++; } console.log(ativos);',
      'Use if: if(obstaculo === true) { return "🚗 Parando! Obstáculo detectado"; } else { return "🚗 Seguindo viagem"; }'
    ];
    return hints[levelId] || 'Continue tentando!';
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'fácil': return 'bg-green-100 text-green-800';
      case 'médio': return 'bg-yellow-100 text-yellow-800';
      case 'difícil': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6 min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Game Header */}
      <Card className={`bg-gradient-to-r ${getThemeGradient(level.theme)} text-white shadow-2xl ${isAnimating ? level.animation : ''}`}>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                {getThemeIcon(level.theme)}
              </div>
              <div>
                <CardTitle className="text-3xl mb-2 flex items-center gap-2">
                  🌆 Cidade Inteligente
                  <Computer className="w-8 h-8" />
                </CardTitle>
                <p className="text-white/90">Resolva problemas reais da cidade com código!</p>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="w-6 h-6 text-yellow-300" />
                <span className="text-2xl font-bold">{score} pontos</span>
              </div>
              <Badge className="bg-white/20 text-white backdrop-blur-sm">
                Missão {currentLevel + 1} de {gameLevels.length}
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Progress */}
      <Card className="shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <Target className="w-6 h-6 text-blue-600" />
            <div className="flex-1">
              <div className="flex justify-between mb-2">
                <span className="font-medium text-gray-700">Progresso da Cidade</span>
                <span className="text-sm font-bold text-blue-600">
                  {Math.round((completedLevels.length / gameLevels.length) * 100)}%
                </span>
              </div>
              <Progress value={(completedLevels.length / gameLevels.length) * 100} className="h-3" />
            </div>
            <span className="text-sm font-medium text-gray-600">
              {completedLevels.length}/{gameLevels.length} problemas resolvidos
            </span>
          </div>
        </CardContent>
      </Card>

      {level && (
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Main Game Content */}
          <div className="xl:col-span-3 space-y-6">
            {/* Level Info */}
            <Card className="shadow-xl border-0 overflow-hidden">
              <div className={`h-2 bg-gradient-to-r ${getThemeGradient(level.theme)}`}></div>
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-3 rounded-full bg-gradient-to-r ${getThemeGradient(level.theme)} text-white`}>
                        {getThemeIcon(level.theme)}
                      </div>
                      <div>
                        <CardTitle className="text-2xl text-gray-800">{level.title}</CardTitle>
                        <p className="text-gray-600 mt-1">{level.description}</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Badge className={getDifficultyColor(level.difficulty)}>
                        {level.difficulty}
                      </Badge>
                      <Badge className={getLanguageColor(level.language)}>
                        {level.language === 'javascript' ? '🟨 JavaScript' : '🐍 Python'}
                      </Badge>
                      <Badge variant="outline" className="border-blue-200 text-blue-700">
                        {level.theme === 'city' ? '🏙️ Cidade' : 
                         level.theme === 'computer' ? '💻 Computador' :
                         level.theme === 'traffic' ? '🚦 Trânsito' : 
                         level.theme === 'python' ? '🐍 IA Python' : '🤖 Robô'}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-yellow-600 bg-yellow-50 px-3 py-2 rounded-full">
                      <Star className="w-5 h-5" />
                      <span className="font-bold text-lg">{level.points} pts</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-xl border-l-4 border-blue-500">
                  <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    🎯 Missão:
                  </h4>
                  <p className="text-blue-700 text-lg leading-relaxed">{level.challenge}</p>
                </div>
              </CardContent>
            </Card>

            {/* Code Editor */}
            <Card className="shadow-xl">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-xl flex items-center gap-2">
                    {level.language === 'python' ? <Code2 className="w-6 h-6 text-purple-600" /> : <Computer className="w-6 h-6 text-blue-600" />}
                    Terminal {level.language === 'python' ? 'Python' : 'JavaScript'}
                  </CardTitle>
                  <div className="flex gap-3">
                    <Button
                      onClick={() => setShowHint(!showHint)}
                      variant="outline"
                      size="sm"
                      className="border-yellow-300 text-yellow-700 hover:bg-yellow-50"
                    >
                      <Lightbulb className="w-4 h-4 mr-2" />
                      💡 Dica
                    </Button>
                    <Button
                      onClick={checkSolution}
                      className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg"
                      size="sm"
                    >
                      <Zap className="w-4 h-4 mr-2" />
                      🚀 Executar
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <div className="absolute top-3 left-3 flex gap-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                  <textarea
                    value={userCode}
                    onChange={(e) => setUserCode(e.target.value)}
                    className="w-full h-64 p-6 pt-12 font-mono text-sm border-2 border-gray-200 rounded-xl bg-gray-900 text-green-400 focus:border-blue-500 focus:outline-none transition-colors"
                    placeholder="Digite seu código aqui..."
                    style={{ 
                      background: level.language === 'python' 
                        ? 'linear-gradient(135deg, #1e1b4b 0%, #3730a3 100%)' 
                        : 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
                      boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.3)'
                    }}
                  />
                </div>
                
                {feedback && (
                  <div className={`mt-6 p-4 rounded-xl border-l-4 ${
                    feedback.includes('🎉') || feedback.includes('🏆')
                      ? 'bg-green-50 text-green-800 border-green-500'
                      : 'bg-red-50 text-red-800 border-red-500'
                  }`}>
                    <div className="flex items-center gap-2">
                      <div className="text-2xl">
                        {feedback.includes('🎉') || feedback.includes('🏆') ? '✅' : '❌'}
                      </div>
                      <span className="font-medium text-lg">{feedback}</span>
                    </div>
                  </div>
                )}

                {showHint && (
                  <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-xl border-l-4 border-yellow-400">
                    <h4 className="font-bold text-yellow-800 mb-3 flex items-center gap-2">
                      <Lightbulb className="w-5 h-5" />
                      💡 Dica do Expert:
                    </h4>
                    <p className="text-yellow-700 font-mono text-sm bg-yellow-100 p-3 rounded">
                      {getHint(currentLevel)}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Level Selection */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Building className="w-5 h-5" />
                  Missões da Cidade
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {gameLevels.map((lvl, index) => (
                  <Button
                    key={lvl.id}
                    variant={index === currentLevel ? "default" : "outline"}
                    className="w-full justify-between p-4 h-auto"
                    onClick={() => setCurrentLevel(index)}
                    disabled={index > currentLevel && !completedLevels.includes(lvl.id)}
                  >
                    <div className="flex items-center gap-3">
                      {completedLevels.includes(lvl.id) && (
                        <Trophy className="w-4 h-4 text-yellow-500" />
                      )}
                      <div className={`p-2 rounded ${getThemeGradient(lvl.theme)} bg-gradient-to-r text-white`}>
                        {getThemeIcon(lvl.theme)}
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-sm">{lvl.title}</div>
                        <div className="text-xs text-gray-500">
                          {lvl.language === 'python' ? '🐍 Python' : '🟨 JS'}
                        </div>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {lvl.points}
                    </Badge>
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Trophy className="w-5 h-5" />
                  Conquistas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className={`p-4 rounded-xl border-2 transition-all ${
                  completedLevels.length >= 1 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-gray-50 border-gray-200'
                }`}>
                  <div className="flex items-center gap-3">
                    <Badge className={`text-lg ${
                      completedLevels.length >= 1 ? 'bg-green-600' : 'bg-gray-400'
                    }`}>
                      🎯
                    </Badge>
                    <div>
                      <div className="font-medium">Primeiro Herói</div>
                      <div className="text-xs text-gray-600">Complete sua primeira missão</div>
                    </div>
                  </div>
                </div>
                
                <div className={`p-4 rounded-xl border-2 transition-all ${
                  completedLevels.length >= 3 
                    ? 'bg-blue-50 border-blue-200' 
                    : 'bg-gray-50 border-gray-200'
                }`}>
                  <div className="flex items-center gap-3">
                    <Badge className={`text-lg ${
                      completedLevels.length >= 3 ? 'bg-blue-600' : 'bg-gray-400'
                    }`}>
                      🔥
                    </Badge>
                    <div>
                      <div className="font-medium">Especialista</div>
                      <div className="text-xs text-gray-600">Complete 3 missões</div>
                    </div>
                  </div>
                </div>

                <div className={`p-4 rounded-xl border-2 transition-all ${
                  completedLevels.filter(id => gameLevels.find(l => l.id === id)?.language === 'python').length >= 2
                    ? 'bg-purple-50 border-purple-200' 
                    : 'bg-gray-50 border-gray-200'
                }`}>
                  <div className="flex items-center gap-3">
                    <Badge className={`text-lg ${
                      completedLevels.filter(id => gameLevels.find(l => l.id === id)?.language === 'python').length >= 2 ? 'bg-purple-600' : 'bg-gray-400'
                    }`}>
                      🐍
                    </Badge>
                    <div>
                      <div className="font-medium">Python Master</div>
                      <div className="text-xs text-gray-600">Complete 2 missões Python</div>
                    </div>
                  </div>
                </div>
                
                <div className={`p-4 rounded-xl border-2 transition-all ${
                  completedLevels.length === gameLevels.length 
                    ? 'bg-gold-50 border-gold-200' 
                    : 'bg-gray-50 border-gray-200'
                }`}>
                  <div className="flex items-center gap-3">
                    <Badge className={`text-lg ${
                      completedLevels.length === gameLevels.length ? 'bg-yellow-600' : 'bg-gray-400'
                    }`}>
                      👑
                    </Badge>
                    <div>
                      <div className="font-medium">Mestre da Cidade</div>
                      <div className="text-xs text-gray-600">Complete todas as missões</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default CodeGame;
