
import { Lesson } from '../../types';

export const logicLessons: Lesson[] = [
  // MÓDULO LÓGICA - BÁSICO
  {
    id: 'logic-1',
    title: 'Introdução à Lógica de Programação',
    module: 'logic',
    description: 'Conceitos básicos e primeiros passos',
    content: `# Introdução à Lógica de Programação

A lógica de programação é a forma de pensar necessária para criar programas de computador. É como uma receita de bolo: você precisa seguir passos ordenados para chegar ao resultado desejado.

## Conceitos Básicos:
- **Algoritmo**: Sequência de passos para resolver um problema
- **Variável**: Local na memória onde guardamos informações
- **Comando**: Instrução que o computador deve executar

## Exemplo Simples:
\`\`\`
INÍCIO
  ESCREVA "Olá, mundo!"
FIM
\`\`\``,
    code: `INÍCIO
  ESCREVA "Olá, mundo!"
FIM`,
    language: 'logic',
    exercises: [
      {
        id: 'logic-1-ex1',
        title: 'Meu Primeiro Programa',
        description: 'Escreva um programa que exiba "Bem-vindo!"',
        starterCode: `INÍCIO
  // Escreva seu código aqui
FIM`,
        expectedOutput: 'Bem-vindo!',
        hints: ['Use o comando ESCREVA', 'Coloque o texto entre aspas'],
        testCases: [
          {
            input: '',
            expectedOutput: 'Bem-vindo!',
            description: 'Deve exibir a mensagem de boas-vindas'
          }
        ]
      }
    ],
    isLocked: false,
    prerequisites: [],
    videoUrl: 'https://www.youtube.com/embed/8mei6uVttho', // Lógica de Programação tutorial
    hasPortugolExercise: true
  },
  {
    id: 'logic-2',
    title: 'Variáveis e Tipos de Dados',
    module: 'logic',
    description: 'Aprendendo a armazenar informações',
    content: `# Variáveis e Tipos de Dados

Variáveis são como caixas onde guardamos informações. Cada variável tem um nome e pode guardar diferentes tipos de dados.

## Tipos de Dados:
- **Texto (String)**: "Maria", "Bom dia!"
- **Número Inteiro**: 10, 25, -5
- **Número Decimal**: 3.14, 2.5
- **Lógico**: VERDADEIRO ou FALSO

## Exemplo:
\`\`\`
INÍCIO
  nome ← "João"
  idade ← 25
  ESCREVA "Nome: " + nome
  ESCREVA "Idade: " + idade
FIM
\`\`\``,
    code: `INÍCIO
  nome ← "João"
  idade ← 25
  ESCREVA "Nome: " + nome
  ESCREVA "Idade: " + idade
FIM`,
    language: 'logic',
    exercises: [
      {
        id: 'logic-2-ex1',
        title: 'Criando Variáveis',
        description: 'Crie variáveis para seu nome e sua cidade, depois exiba-as',
        starterCode: `INÍCIO
  // Crie as variáveis aqui
  
  // Exiba as informações aqui
FIM`,
        expectedOutput: 'Nome: Ana\nCidade: São Paulo',
        hints: ['Use ← para atribuir valores', 'Use + para concatenar texto'],
        testCases: [
          {
            input: '',
            expectedOutput: 'Nome: Ana\nCidade: São Paulo',
            description: 'Deve exibir nome e cidade'
          }
        ]
      }
    ],
    isLocked: true,
    prerequisites: ['logic-1']
  },
  {
    id: 'logic-3',
    title: 'Estruturas Condicionais',
    module: 'logic',
    description: 'Tomando decisões no código',
    content: `# Estruturas Condicionais

As estruturas condicionais permitem que o programa tome decisões. É como um caminho que se divide: dependendo da condição, seguimos por um lado ou outro.

## Estrutura SE-ENTÃO-SENÃO:
\`\`\`
SE (condição) ENTÃO
  // comandos se verdadeiro
SENÃO
  // comandos se falso
FIM SE
\`\`\``,
    code: `INÍCIO
  idade ← 18
  SE (idade >= 18) ENTÃO
    ESCREVA "Maior de idade"
  SENÃO
    ESCREVA "Menor de idade"
  FIM SE
FIM`,
    language: 'logic',
    exercises: [
      {
        id: 'logic-3-ex1',
        title: 'Verificando Notas',
        description: 'Crie um programa que verifica se uma nota é maior ou igual a 7 para aprovação',
        starterCode: `INÍCIO
  nota ← 8
  // Adicione a estrutura condicional aqui
FIM`,
        expectedOutput: 'Aprovado',
        hints: ['Use SE (nota >= 7)', 'Exiba "Aprovado" ou "Reprovado"'],
        testCases: [
          {
            input: '',
            expectedOutput: 'Aprovado',
            description: 'Deve exibir aprovado para nota 8'
          }
        ]
      }
    ],
    isLocked: true,
    prerequisites: ['logic-2']
  },

  // MÓDULO LÓGICA - INTERMEDIÁRIO
  {
    id: 'logic-4',
    title: 'Estruturas de Repetição - PARA',
    module: 'logic',
    description: 'Repetindo ações com loops',
    content: `# Estruturas de Repetição - PARA

O loop PARA permite executar um bloco de código um número específico de vezes.

## Sintaxe:
\`\`\`
PARA i DE 1 ATÉ 10 FAÇA
  ESCREVA "Número: " + i
FIM PARA
\`\`\``,
    code: `INÍCIO
  PARA i DE 1 ATÉ 5 FAÇA
    ESCREVA "Número: " + i
  FIM PARA
FIM`,
    language: 'logic',
    exercises: [
      {
        id: 'logic-4-ex1',
        title: 'Tabuada do 5',
        description: 'Crie a tabuada do 5 de 1 a 10',
        starterCode: `INÍCIO
  // Crie a tabuada do 5
FIM`,
        expectedOutput: '5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25',
        hints: ['Use PARA i DE 1 ATÉ 5', 'Calcule 5 * i'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['logic-3']
  },
  {
    id: 'logic-5',
    title: 'Estruturas de Repetição - ENQUANTO',
    module: 'logic',
    description: 'Loops condicionais',
    content: `# Estruturas de Repetição - ENQUANTO

O loop ENQUANTO executa enquanto uma condição for verdadeira.

## Sintaxe:
\`\`\`
contador ← 1
ENQUANTO (contador <= 5) FAÇA
  ESCREVA contador
  contador ← contador + 1
FIM ENQUANTO
\`\`\``,
    code: `INÍCIO
  contador ← 1
  ENQUANTO (contador <= 3) FAÇA
    ESCREVA "Contagem: " + contador
    contador ← contador + 1
  FIM ENQUANTO
FIM`,
    language: 'logic',
    exercises: [
      {
        id: 'logic-5-ex1',
        title: 'Contagem Regressiva',
        description: 'Faça uma contagem regressiva de 10 até 1',
        starterCode: `INÍCIO
  // Faça a contagem regressiva
FIM`,
        expectedOutput: '10\n9\n8\n7\n6\n5\n4\n3\n2\n1',
        hints: ['Comece com 10', 'Use contador ← contador - 1'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['logic-4']
  },

  // MÓDULO LÓGICA - AVANÇADO
  {
    id: 'logic-6',
    title: 'Funções e Procedimentos',
    module: 'logic',
    description: 'Organizando código em funções',
    content: `# Funções e Procedimentos

Funções são blocos de código que podem ser reutilizados. Elas recebem parâmetros e podem retornar valores.

## Sintaxe:
\`\`\`
FUNÇÃO somar(a, b)
  RETORNE a + b
FIM FUNÇÃO

INÍCIO
  resultado ← somar(5, 3)
  ESCREVA resultado
FIM
\`\`\``,
    code: `FUNÇÃO somar(a, b)
  RETORNE a + b
FIM FUNÇÃO

INÍCIO
  resultado ← somar(10, 20)
  ESCREVA "Resultado: " + resultado
FIM`,
    language: 'logic',
    exercises: [
      {
        id: 'logic-6-ex1',
        title: 'Função de Multiplicação',
        description: 'Crie uma função que multiplica dois números',
        starterCode: `// Crie a função multiplicar aqui

INÍCIO
  // Use a função e exiba o resultado
FIM`,
        expectedOutput: 'Resultado: 24',
        hints: ['FUNÇÃO multiplicar(a, b)', 'RETORNE a * b'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['logic-5']
  },
  {
    id: 'logic-7',
    title: 'Arrays e Vetores',
    module: 'logic',
    description: 'Trabalhando com listas de dados',
    content: `# Arrays e Vetores

Arrays são estruturas que armazenam múltiplos valores em uma única variável.

## Sintaxe:
\`\`\`
numeros ← [1, 2, 3, 4, 5]
PARA i DE 0 ATÉ 4 FAÇA
  ESCREVA numeros[i]
FIM PARA
\`\`\``,
    code: `INÍCIO
  frutas ← ["maçã", "banana", "uva"]
  PARA i DE 0 ATÉ 2 FAÇA
    ESCREVA frutas[i]
  FIM PARA
FIM`,
    language: 'logic',
    exercises: [
      {
        id: 'logic-7-ex1',
        title: 'Soma de Array',
        description: 'Some todos os números do array [10, 20, 30]',
        starterCode: `INÍCIO
  numeros ← [10, 20, 30]
  // Calcule a soma
FIM`,
        expectedOutput: 'Soma: 60',
        hints: ['Use uma variável soma', 'Percorra o array com PARA'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['logic-6']
  },
  {
    id: 'logic-8',
    title: 'Algoritmos de Ordenação',
    module: 'logic',
    description: 'Bubble Sort e Selection Sort',
    content: `# Algoritmos de Ordenação

Os algoritmos de ordenação organizam elementos em uma sequência específica.

## Bubble Sort:
Compara elementos adjacentes e os troca se estiverem na ordem errada.

\`\`\`
PARA i DE 0 ATÉ n-1 FAÇA
  PARA j DE 0 ATÉ n-2-i FAÇA
    SE arr[j] > arr[j+1] ENTÃO
      trocar(arr[j], arr[j+1])
    FIM SE
  FIM PARA
FIM PARA
\`\`\``,
    code: `INÍCIO
  arr ← [64, 34, 25, 12]
  n ← 4
  
  PARA i DE 0 ATÉ n-1 FAÇA
    PARA j DE 0 ATÉ n-2-i FAÇA
      SE arr[j] > arr[j+1] ENTÃO
        temp ← arr[j]
        arr[j] ← arr[j+1]
        arr[j+1] ← temp
      FIM SE
    FIM PARA
  FIM PARA
  
  ESCREVA "Array ordenado: " + arr
FIM`,
    language: 'logic',
    exercises: [
      {
        id: 'logic-8-ex1',
        title: 'Implementar Selection Sort',
        description: 'Implemente o algoritmo Selection Sort para [5, 2, 8, 1]',
        starterCode: `INÍCIO
  arr ← [5, 2, 8, 1]
  // Implemente selection sort
FIM`,
        expectedOutput: 'Array ordenado: [1, 2, 5, 8]',
        hints: ['Encontre o menor elemento', 'Troque com a primeira posição'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['logic-7']
  }
];
