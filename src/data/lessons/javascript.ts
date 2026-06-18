
import { Lesson } from '../../types';

export const javascriptLessons: Lesson[] = [
  // MÓDULO JAVASCRIPT - BÁSICO
  {
    id: 'js-1',
    title: 'Introdução ao JavaScript',
    module: 'javascript',
    description: 'Primeiros passos com JavaScript',
    content: `# JavaScript - A Linguagem da Web

JavaScript é uma linguagem de programação que roda no navegador e permite criar páginas web interativas.

## Características:
- Linguagem interpretada
- Dinamicamente tipada
- Orientada a objetos
- Funcional

## Primeiro Programa:
\`\`\`javascript
console.log("Olá, JavaScript!");
\`\`\``,
    code: `// Meu primeiro programa em JavaScript
console.log("Olá, JavaScript!");

let nome = "Maria";
let idade = 25;
console.log("Nome:", nome);
console.log("Idade:", idade);`,
    language: 'javascript',
    exercises: [
      {
        id: 'js-1-ex1',
        title: 'Primeira Mensagem',
        description: 'Use console.log para exibir "JavaScript é incrível!"',
        starterCode: `// Escreva seu código aqui`,
        expectedOutput: 'JavaScript é incrível!',
        hints: ['Use console.log()', 'Coloque o texto entre aspas'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['logic-8']
  },
  {
    id: 'js-2',
    title: 'Variáveis e Operadores',
    module: 'javascript',
    description: 'Trabalhando com dados em JavaScript',
    content: `# Variáveis e Operadores em JavaScript

## Declaração de Variáveis:
- \`let\`: variável que pode mudar
- \`const\`: constante (não muda)
- \`var\`: forma antiga (evitar)

## Operadores Aritméticos:
- \`+\`: soma
- \`-\`: subtração
- \`*\`: multiplicação
- \`/\`: divisão`,
    code: `let a = 10;
let b = 5;
let soma = a + b;
let produto = a * b;

console.log("a =", a);
console.log("b =", b);
console.log("Soma:", soma);
console.log("Produto:", produto);`,
    language: 'javascript',
    exercises: [
      {
        id: 'js-2-ex1',
        title: 'Calculadora Simples',
        description: 'Crie variáveis para dois números e calcule suas operações básicas',
        starterCode: `let num1 = 12;
let num2 = 4;
// Calcule e exiba: soma, subtração, multiplicação e divisão`,
        expectedOutput: 'Soma: 16\nSubtração: 8\nMultiplicação: 48\nDivisão: 3',
        hints: ['Use os operadores +, -, *, /', 'Use console.log para cada resultado'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['js-1']
  },

  // MÓDULO JAVASCRIPT - INTERMEDIÁRIO
  {
    id: 'js-3',
    title: 'Arrays e Métodos',
    module: 'javascript',
    description: 'Trabalhando com arrays em JavaScript',
    content: `# Arrays e Métodos em JavaScript

Arrays em JavaScript são objetos que armazenam múltiplos valores.

## Métodos importantes:
- \`push()\`: adiciona elemento
- \`pop()\`: remove último elemento
- \`length\`: tamanho do array
- \`forEach()\`: itera sobre elementos`,
    code: `let frutas = ['maçã', 'banana', 'uva'];
console.log('Array inicial:', frutas);

frutas.push('laranja');
console.log('Após push:', frutas);

frutas.forEach((fruta, index) => {
  console.log(index + ':', fruta);
});`,
    language: 'javascript',
    exercises: [
      {
        id: 'js-3-ex1',
        title: 'Manipulando Arrays',
        description: 'Crie um array de números, adicione um elemento e exiba a soma total',
        starterCode: `let numeros = [1, 2, 3, 4];
// Adicione o número 5 e calcule a soma`,
        expectedOutput: 'Soma total: 15',
        hints: ['Use push() para adicionar', 'Use forEach() para somar'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['js-2']
  },
  {
    id: 'js-4',
    title: 'Funções e Arrow Functions',
    module: 'javascript',
    description: 'Criando e usando funções',
    content: `# Funções em JavaScript

## Função tradicional:
\`\`\`javascript
function somar(a, b) {
  return a + b;
}
\`\`\`

## Arrow function:
\`\`\`javascript
const somar = (a, b) => a + b;
\`\`\``,
    code: `// Função tradicional
function saudar(nome) {
  return "Olá, " + nome + "!";
}

// Arrow function
const calcular = (x, y) => x * y + 10;

console.log(saudar("Ana"));
console.log("Cálculo:", calcular(5, 3));`,
    language: 'javascript',
    exercises: [
      {
        id: 'js-4-ex1',
        title: 'Criando Funções',
        description: 'Crie uma arrow function que calcula a área de um círculo',
        starterCode: `// Crie a função calcularArea que recebe o raio
// Use a fórmula: PI * raio * raio`,
        expectedOutput: 'Área: 78.54',
        hints: ['const calcularArea = (raio) => ...', 'Use Math.PI'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['js-3']
  },

  // MÓDULO JAVASCRIPT - AVANÇADO
  {
    id: 'js-5',
    title: 'Objetos e Classes',
    module: 'javascript',
    description: 'Programação orientada a objetos',
    content: `# Objetos e Classes em JavaScript

## Objeto literal:
\`\`\`javascript
const pessoa = {
  nome: "João",
  idade: 30,
  falar() {
    return "Olá!";
  }
};
\`\`\`

## Classes:
\`\`\`javascript
class Pessoa {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
  }
}
\`\`\``,
    code: `class Carro {
  constructor(marca, modelo) {
    this.marca = marca;
    this.modelo = modelo;
    this.ligado = false;
  }
  
  ligar() {
    this.ligado = true;
    return "Carro ligado!";
  }
}

const meuCarro = new Carro("Toyota", "Corolla");
console.log(meuCarro.ligar());`,
    language: 'javascript',
    exercises: [
      {
        id: 'js-5-ex1',
        title: 'Classe Calculadora',
        description: 'Crie uma classe Calculadora com métodos somar e multiplicar',
        starterCode: `// Crie a classe Calculadora
// Com métodos somar(a, b) e multiplicar(a, b)`,
        expectedOutput: 'Soma: 8\nMultiplicação: 15',
        hints: ['class Calculadora { ... }', 'constructor não é necessário'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['js-4']
  },
  {
    id: 'js-6',
    title: 'Promises e Async/Await',
    module: 'javascript',
    description: 'Programação assíncrona',
    content: `# Promises e Async/Await

## Promise:
\`\`\`javascript
const promessa = new Promise((resolve, reject) => {
  setTimeout(() => resolve("Sucesso!"), 1000);
});
\`\`\`

## Async/Await:
\`\`\`javascript
async function executar() {
  const resultado = await promessa;
  console.log(resultado);
}
\`\`\``,
    code: `const simularAPI = () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Dados carregados!");
    }, 1000);
  });
};

async function carregarDados() {
  console.log("Carregando...");
  const dados = await simularAPI();
  console.log(dados);
}

carregarDados();`,
    language: 'javascript',
    exercises: [
      {
        id: 'js-6-ex1',
        title: 'Promise Simples',
        description: 'Crie uma Promise que resolve com "Operação concluída!" após 500ms',
        starterCode: `// Crie a Promise e use async/await para executá-la`,
        expectedOutput: 'Operação concluída!',
        hints: ['new Promise((resolve) => ...)', 'setTimeout(resolve, 500)'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['js-5']
  },
  {
    id: 'js-7',
    title: 'Manipulação do DOM',
    module: 'javascript',
    description: 'Interagindo com elementos HTML',
    content: `# Manipulação do DOM

## Selecionando elementos:
\`\`\`javascript
const elemento = document.getElementById('meuId');
const classe = document.querySelector('.minhaClasse');
\`\`\`

## Modificando conteúdo:
\`\`\`javascript
elemento.textContent = "Novo texto";
elemento.style.color = "blue";
\`\`\``,
    code: `// Simulação de manipulação DOM
const criarElemento = (tag, texto) => {
  const elemento = { 
    tag, 
    textContent: texto,
    style: {}
  };
  return elemento;
};

const div = criarElemento('div', 'Olá DOM!');
div.style.color = 'blue';
console.log('Elemento criado:', div);`,
    language: 'javascript',
    exercises: [
      {
        id: 'js-7-ex1',
        title: 'Criando Elementos',
        description: 'Use a função criarElemento para criar um botão com texto "Clique aqui"',
        starterCode: `// Use a função criarElemento do exemplo anterior`,
        expectedOutput: 'Botão criado: {tag: "button", textContent: "Clique aqui"}',
        hints: ['criarElemento("button", "Clique aqui")', 'console.log o resultado'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['js-6']
  },
  {
    id: 'js-8',
    title: 'Módulos ES6 e Fetch API',
    module: 'javascript',
    description: 'Organização de código e requisições HTTP',
    content: `# Módulos ES6 e Fetch API

## Export/Import:
\`\`\`javascript
// arquivo: utils.js
export const somar = (a, b) => a + b;
export default class Calculadora {}

// arquivo: main.js
import Calculadora, { somar } from './utils.js';
\`\`\`

## Fetch API:
\`\`\`javascript
fetch('https://api.exemplo.com/dados')
  .then(response => response.json())
  .then(data => console.log(data));
\`\`\``,
    code: `// Simulação de módulo
const mathUtils = {
  somar: (a, b) => a + b,
  multiplicar: (a, b) => a * b
};

// Simulação de fetch
const simularFetch = (url) => {
  return Promise.resolve({
    json: () => Promise.resolve({ data: "Dados simulados" })
  });
};

simularFetch('/api/dados')
  .then(response => response.json())
  .then(data => console.log(data));`,
    language: 'javascript',
    exercises: [
      {
        id: 'js-8-ex1',
        title: 'Usando Módulos',
        description: 'Crie um objeto com funções matemáticas e use-as',
        starterCode: `// Crie um objeto com funções dividir e subtrair`,
        expectedOutput: 'Divisão: 4\nSubtração: 2',
        hints: ['const math = { dividir: ..., subtrair: ... }', 'Use as funções'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['js-7']
  }
];
