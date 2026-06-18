
import { Lesson } from '../../types';

export const pythonLessons: Lesson[] = [
  // Básico
  {
    id: 'python-1',
    title: 'Introdução ao Python',
    module: 'python',
    description: 'Aprenda os conceitos básicos do Python: variáveis, tipos de dados e operações.',
    content: `
# Introdução ao Python

Python é uma linguagem de programação de alto nível, interpretada e de propósito geral. É conhecida por sua sintaxe clara e legível.

## Características principais:
- Sintaxe simples e clara
- Linguagem interpretada
- Multiplataforma
- Grande biblioteca padrão
- Orientada a objetos

## Primeiro programa:
\`\`\`python
print("Olá, mundo!")
\`\`\`

## Variáveis e tipos:
\`\`\`python
# Variáveis
nome = "João"
idade = 25
altura = 1.75
ativo = True

# Tipos básicos
texto = str("Python")
numero = int(42)
decimal = float(3.14)
booleano = bool(True)
\`\`\`

## Operações matemáticas:
\`\`\`python
a = 10
b = 3

soma = a + b        # 13
subtracao = a - b   # 7
multiplicacao = a * b # 30
divisao = a / b     # 3.333...
divisao_inteira = a // b # 3
resto = a % b       # 1
potencia = a ** b   # 1000
\`\`\`
    `,
    code: `# Variáveis básicas
nome = "Python"
versao = 3.9
ativo = True

# Operações
x = 10
y = 5
resultado = x + y

print(f"Linguagem: {nome}")
print(f"Versão: {versao}")
print(f"Resultado: {resultado}")`,
    language: 'python',
    exercises: [
      {
        id: 'python-1-ex-1',
        title: 'Variáveis e Print',
        description: 'Crie variáveis para seu nome e idade, depois imprima uma mensagem de apresentação.',
        starterCode: `# Crie suas variáveis aqui
nome = ""
idade = 0

# Imprima a mensagem de apresentação`,
        expectedOutput: 'Olá, meu nome é João e tenho 25 anos',
        hints: [
          'Use aspas para strings',
          'Use f-strings para formatação: f"texto {variavel}"',
          'A função print() exibe o resultado'
        ],
        testCases: [
          {
            input: 'nome = "João", idade = 25',
            expectedOutput: 'Olá, meu nome é João e tenho 25 anos',
            description: 'Apresentação com nome e idade'
          }
        ]
      }
    ],
    isLocked: false,
    prerequisites: []
  },
  {
    id: 'python-2',
    title: 'Estruturas de Controle',
    module: 'python',
    description: 'Aprenda if/else, loops while e for para controlar o fluxo do programa.',
    content: `
# Estruturas de Controle em Python

## Condicionais (if/elif/else):
\`\`\`python
idade = 18

if idade >= 18:
    print("Maior de idade")
elif idade >= 16:
    print("Pode votar")
else:
    print("Menor de idade")
\`\`\`

## Loop while:
\`\`\`python
contador = 0
while contador < 5:
    print(f"Contador: {contador}")
    contador += 1
\`\`\`

## Loop for:
\`\`\`python
# For com range
for i in range(5):
    print(f"Número: {i}")

# For com lista
frutas = ["maçã", "banana", "laranja"]
for fruta in frutas:
    print(f"Fruta: {fruta}")
\`\`\`

## Controle de loop:
\`\`\`python
for i in range(10):
    if i == 3:
        continue  # Pula para próxima iteração
    if i == 7:
        break     # Sai do loop
    print(i)
\`\`\`
    `,
    code: `# Exemplo de estruturas de controle
numero = 15

# Condicional
if numero % 2 == 0:
    print(f"{numero} é par")
else:
    print(f"{numero} é ímpar")

# Loop for
print("Contagem:")
for i in range(1, 6):
    print(f"Número: {i}")`,
    language: 'python',
    exercises: [
      {
        id: 'python-2-ex-1',
        title: 'Tabuada com For',
        description: 'Crie um programa que imprima a tabuada do 5 usando um loop for.',
        starterCode: `# Crie a tabuada do 5
numero = 5

# Use um loop for de 1 a 10`,
        expectedOutput: '5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25\n5 x 6 = 30\n5 x 7 = 35\n5 x 8 = 40\n5 x 9 = 45\n5 x 10 = 50',
        hints: [
          'Use range(1, 11) para números de 1 a 10',
          'Use f-strings para formatação',
          'Multiplique numero por i em cada iteração'
        ],
        testCases: [
          {
            input: 'numero = 5',
            expectedOutput: '5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25\n5 x 6 = 30\n5 x 7 = 35\n5 x 8 = 40\n5 x 9 = 45\n5 x 10 = 50',
            description: 'Tabuada completa do 5'
          }
        ]
      }
    ],
    isLocked: false,
    prerequisites: ['python-1']
  },
  
  // Intermediário
  {
    id: 'python-3',
    title: 'Listas e Dicionários',
    module: 'python',
    description: 'Domine estruturas de dados fundamentais: listas, tuplas e dicionários.',
    content: `
# Estruturas de Dados em Python

## Listas:
\`\`\`python
# Criação e manipulação
frutas = ["maçã", "banana", "laranja"]
frutas.append("uva")        # Adiciona no final
frutas.insert(1, "pêra")    # Insere na posição 1
frutas.remove("banana")     # Remove por valor
ultimo = frutas.pop()       # Remove e retorna o último

# Acesso e fatiamento
primeira = frutas[0]        # Primeiro elemento
ultimas_duas = frutas[-2:]  # Duas últimas
\`\`\`

## Dicionários:
\`\`\`python
# Criação
pessoa = {
    "nome": "Maria",
    "idade": 30,
    "cidade": "São Paulo"
}

# Acesso e modificação
nome = pessoa["nome"]
pessoa["profissao"] = "Engenheira"
del pessoa["idade"]

# Métodos úteis
chaves = pessoa.keys()
valores = pessoa.values()
itens = pessoa.items()
\`\`\`

## Tuplas:
\`\`\`python
# Imutáveis
coordenadas = (10, 20)
x, y = coordenadas  # Desempacotamento
\`\`\`
    `,
    code: `# Trabalhando com listas e dicionários
alunos = [
    {"nome": "Ana", "nota": 9.5},
    {"nome": "Bruno", "nota": 8.0},
    {"nome": "Carlos", "nota": 7.5}
]

# Processando dados
total_notas = 0
for aluno in alunos:
    print(f"{aluno['nome']}: {aluno['nota']}")
    total_notas += aluno['nota']

media = total_notas / len(alunos)
print(f"Média da turma: {media:.1f}")`,
    language: 'python',
    exercises: [
      {
        id: 'python-3-ex-1',
        title: 'Agenda de Contatos',
        description: 'Crie uma agenda usando dicionário e adicione 3 contatos com nome e telefone.',
        starterCode: `# Crie uma agenda de contatos
agenda = {}

# Adicione 3 contatos
# agenda["Nome"] = "Telefone"

# Imprima todos os contatos`,
        expectedOutput: 'João: (11) 99999-9999\nMaria: (11) 88888-8888\nPedro: (11) 77777-7777',
        hints: [
          'Use agenda["nome"] = "telefone" para adicionar',
          'Use um loop for para percorrer o dicionário',
          'Use .items() para acessar chave e valor'
        ],
        testCases: [
          {
            input: 'agenda com 3 contatos',
            expectedOutput: 'João: (11) 99999-9999\nMaria: (11) 88888-8888\nPedro: (11) 77777-7777',
            description: 'Lista de contatos formatada'
          }
        ]
      }
    ],
    isLocked: false,
    prerequisites: ['python-2']
  },
  
  // Avançado
  {
    id: 'python-4',
    title: 'Funções e Módulos',
    module: 'python',
    description: 'Aprenda a criar funções reutilizáveis e organizar código em módulos.',
    content: `
# Funções em Python

## Definindo funções:
\`\`\`python
def saudacao(nome, sobrenome=""):
    """Função que retorna uma saudação"""
    if sobrenome:
        return f"Olá, {nome} {sobrenome}!"
    return f"Olá, {nome}!"

# Chamada
mensagem = saudacao("João", "Silva")
print(mensagem)
\`\`\`

## Argumentos variáveis:
\`\`\`python
def somar(*numeros):
    """Soma qualquer quantidade de números"""
    return sum(numeros)

resultado = somar(1, 2, 3, 4, 5)  # 15
\`\`\`

## Funções lambda:
\`\`\`python
# Função anônima
quadrado = lambda x: x ** 2
numeros = [1, 2, 3, 4, 5]
quadrados = list(map(quadrado, numeros))
\`\`\`

## Decoradores básicos:
\`\`\`python
def timing(func):
    def wrapper(*args, **kwargs):
        print(f"Executando {func.__name__}")
        return func(*args, **kwargs)
    return wrapper

@timing
def calcular(x, y):
    return x + y
\`\`\`
    `,
    code: `# Exemplo de funções
def calcular_imc(peso, altura):
    """Calcula o Índice de Massa Corporal"""
    imc = peso / (altura ** 2)
    return round(imc, 2)

def classificar_imc(imc):
    """Classifica o IMC"""
    if imc < 18.5:
        return "Abaixo do peso"
    elif imc < 25:
        return "Peso normal"
    elif imc < 30:
        return "Sobrepeso"
    else:
        return "Obesidade"

# Teste das funções
peso = 70
altura = 1.75
imc = calcular_imc(peso, altura)
classificacao = classificar_imc(imc)

print(f"IMC: {imc}")
print(f"Classificação: {classificacao}")`,
    language: 'python',
    exercises: [
      {
        id: 'python-4-ex-1',
        title: 'Calculadora com Funções',
        description: 'Crie funções para as 4 operações básicas e uma função menu.',
        starterCode: `# Crie as funções matemáticas
def somar(a, b):
    # Retorne a soma

def subtrair(a, b):
    # Retorne a subtração

def multiplicar(a, b):
    # Retorne a multiplicação

def dividir(a, b):
    # Retorne a divisão (cuidado com divisão por zero)

# Teste as funções
resultado = somar(10, 5)
print(f"10 + 5 = {resultado}")`,
        expectedOutput: '10 + 5 = 15',
        hints: [
          'Use return para retornar valores',
          'Para divisão, verifique se b != 0',
          'Use operadores +, -, *, /'
        ],
        testCases: [
          {
            input: 'somar(10, 5)',
            expectedOutput: '10 + 5 = 15',
            description: 'Teste da função somar'
          }
        ]
      }
    ],
    isLocked: false,
    prerequisites: ['python-3']
  },
  
  {
    id: 'python-5',
    title: 'Programação Orientada a Objetos',
    module: 'python',
    description: 'Aprenda classes, objetos, herança e polimorfismo em Python.',
    content: `
# Programação Orientada a Objetos

## Classes e Objetos:
\`\`\`python
class Pessoa:
    def __init__(self, nome, idade):
        self.nome = nome
        self.idade = idade
        self._cpf = None  # Atributo privado
    
    def apresentar(self):
        return f"Olá, eu sou {self.nome} e tenho {self.idade} anos"
    
    @property
    def cpf(self):
        return self._cpf
    
    @cpf.setter
    def cpf(self, valor):
        if len(valor) == 11:
            self._cpf = valor

# Uso
pessoa = Pessoa("Ana", 25)
print(pessoa.apresentar())
\`\`\`

## Herança:
\`\`\`python
class Funcionario(Pessoa):
    def __init__(self, nome, idade, cargo, salario):
        super().__init__(nome, idade)
        self.cargo = cargo
        self.salario = salario
    
    def trabalhar(self):
        return f"{self.nome} está trabalhando como {self.cargo}"
\`\`\`

## Polimorfismo:
\`\`\`python
class Animal:
    def fazer_som(self):
        pass

class Cachorro(Animal):
    def fazer_som(self):
        return "Au au!"

class Gato(Animal):
    def fazer_som(self):
        return "Miau!"
\`\`\`
    `,
    code: `# Sistema de biblioteca
class Livro:
    def __init__(self, titulo, autor, ano):
        self.titulo = titulo
        self.autor = autor
        self.ano = ano
        self.emprestado = False
    
    def emprestar(self):
        if not self.emprestado:
            self.emprestado = True
            return f"Livro '{self.titulo}' emprestado com sucesso!"
        return "Livro já está emprestado."
    
    def devolver(self):
        if self.emprestado:
            self.emprestado = False
            return f"Livro '{self.titulo}' devolvido com sucesso!"
        return "Livro não estava emprestado."

# Testando a classe
livro = Livro("1984", "George Orwell", 1949)
print(livro.emprestar())
print(livro.devolver())`,
    language: 'python',
    exercises: [
      {
        id: 'python-5-ex-1',
        title: 'Classe Conta Bancária',
        description: 'Crie uma classe ContaBancaria com saldo e métodos depositar e sacar.',
        starterCode: `class ContaBancaria:
    def __init__(self, titular):
        self.titular = titular
        self.saldo = 0
    
    def depositar(self, valor):
        # Adicione valor ao saldo
        pass
    
    def sacar(self, valor):
        # Remova valor do saldo se houver saldo suficiente
        pass
    
    def ver_saldo(self):
        # Retorne o saldo atual
        pass

# Teste a classe
conta = ContaBancaria("João")
conta.depositar(1000)
print(f"Saldo: R$ {conta.ver_saldo()}")`,
        expectedOutput: 'Saldo: R$ 1000',
        hints: [
          'Use self.saldo += valor para depositar',
          'Verifique se saldo >= valor antes de sacar',
          'Return self.saldo em ver_saldo()'
        ],
        testCases: [
          {
            input: 'depositar(1000)',
            expectedOutput: 'Saldo: R$ 1000',
            description: 'Depósito e consulta de saldo'
          }
        ]
      }
    ],
    isLocked: false,
    prerequisites: ['python-4']
  },
  
  {
    id: 'python-6',
    title: 'Manipulação de Arquivos e Exceções',
    module: 'python',
    description: 'Aprenda a trabalhar com arquivos e tratar erros com try/except.',
    content: `
# Manipulação de Arquivos

## Lendo arquivos:
\`\`\`python
# Forma segura de abrir arquivos
with open('arquivo.txt', 'r', encoding='utf-8') as arquivo:
    conteudo = arquivo.read()
    print(conteudo)

# Lendo linha por linha
with open('arquivo.txt', 'r') as arquivo:
    for linha in arquivo:
        print(linha.strip())
\`\`\`

## Escrevendo arquivos:
\`\`\`python
dados = ["linha 1", "linha 2", "linha 3"]

with open('saida.txt', 'w', encoding='utf-8') as arquivo:
    for linha in dados:
        arquivo.write(linha + '\\n')
\`\`\`

## Tratamento de Exceções:
\`\`\`python
try:
    numero = int(input("Digite um número: "))
    resultado = 10 / numero
    print(f"Resultado: {resultado}")
except ValueError:
    print("Erro: Digite apenas números")
except ZeroDivisionError:
    print("Erro: Divisão por zero não é permitida")
except Exception as e:
    print(f"Erro inesperado: {e}")
finally:
    print("Operação finalizada")
\`\`\`

## Exceções personalizadas:
\`\`\`python
class IdadeInvalidaError(Exception):
    def __init__(self, idade):
        self.idade = idade
        super().__init__(f"Idade {idade} é inválida")

def validar_idade(idade):
    if idade < 0 or idade > 120:
        raise IdadeInvalidaError(idade)
    return True
\`\`\`
    `,
    code: `# Sistema de log simples
import datetime

def escrever_log(mensagem, nivel="INFO"):
    """Escreve mensagem no arquivo de log"""
    timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    linha_log = f"[{timestamp}] {nivel}: {mensagem}\\n"
    
    try:
        with open('sistema.log', 'a', encoding='utf-8') as arquivo:
            arquivo.write(linha_log)
        print(f"Log registrado: {mensagem}")
    except Exception as e:
        print(f"Erro ao escrever log: {e}")

def ler_logs():
    """Lê e exibe o arquivo de log"""
    try:
        with open('sistema.log', 'r', encoding='utf-8') as arquivo:
            return arquivo.read()
    except FileNotFoundError:
        return "Arquivo de log não encontrado"

# Teste do sistema
escrever_log("Sistema iniciado")
escrever_log("Usuário logado", "INFO")
print(ler_logs())`,
    language: 'python',
    exercises: [
      {
        id: 'python-6-ex-1',
        title: 'Calculadora com Tratamento de Erros',
        description: 'Crie uma calculadora que trata erros de divisão por zero e entrada inválida.',
        starterCode: `def calculadora_segura():
    try:
        # Peça dois números ao usuário
        a = float(input("Digite o primeiro número: "))
        b = float(input("Digite o segundo número: "))
        
        # Calcule a divisão
        resultado = a / b
        
        # Imprima o resultado
        print(f"Resultado: {resultado}")
        
    except ValueError:
        # Trate erro de conversão
        print("Erro: Digite apenas números")
    except ZeroDivisionError:
        # Trate divisão por zero
        print("Erro: Divisão por zero não é permitida")

# Simule a entrada para teste
# Considere a = 10, b = 2
print("10 / 2 = 5.0")`,
        expectedOutput: '10 / 2 = 5.0',
        hints: [
          'Use try/except para capturar erros',
          'ValueError para entrada inválida',
          'ZeroDivisionError para divisão por zero'
        ],
        testCases: [
          {
            input: 'a = 10, b = 2',
            expectedOutput: '10 / 2 = 5.0',
            description: 'Divisão normal'
          }
        ]
      }
    ],
    isLocked: false,
    prerequisites: ['python-5']
  },

  // Novas lições avançadas
  {
    id: 'python-7',
    title: 'Compreensão de Listas e Geradores',
    module: 'python',
    description: 'Aprenda técnicas avançadas: list comprehensions, geradores e iteradores.',
    content: `
# Compreensão de Listas e Geradores

## List Comprehensions:
\`\`\`python
# Forma tradicional
numeros = []
for i in range(10):
    if i % 2 == 0:
        numeros.append(i ** 2)

# List comprehension
numeros = [i ** 2 for i in range(10) if i % 2 == 0]

# Com strings
palavras = ["python", "java", "javascript"]
maiusculas = [palavra.upper() for palavra in palavras]
\`\`\`

## Dictionary Comprehensions:
\`\`\`python
# Criar dicionário de quadrados
quadrados = {x: x**2 for x in range(1, 6)}
# {1: 1, 2: 4, 3: 9, 4: 16, 5: 25}

# Filtrar dicionário
idades = {"Ana": 25, "Bruno": 17, "Carlos": 30}
adultos = {nome: idade for nome, idade in idades.items() if idade >= 18}
\`\`\`

## Geradores:
\`\`\`python
# Generator expression
quadrados = (x**2 for x in range(1000000))  # Eficiente em memória

# Generator function
def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

# Uso
fib = fibonacci()
for _ in range(10):
    print(next(fib))
\`\`\`

## Funções úteis com iteradores:
\`\`\`python
import itertools

# Combinações
cores = ['red', 'blue']
tamanhos = ['S', 'M', 'L']
produtos = list(itertools.product(cores, tamanhos))

# Ciclo infinito
contador = itertools.cycle([1, 2, 3])
\`\`\`
    `,
    code: `# Análise de dados com comprehensions
vendas = [
    {"produto": "Notebook", "preco": 2500, "categoria": "Eletrônicos"},
    {"produto": "Mouse", "preco": 50, "categoria": "Eletrônicos"},
    {"produto": "Livro", "preco": 30, "categoria": "Educação"},
    {"produto": "Teclado", "preco": 150, "categoria": "Eletrônicos"}
]

# Filtrar eletrônicos caros
eletronicos_caros = [
    item for item in vendas 
    if item["categoria"] == "Eletrônicos" and item["preco"] > 100
]

# Criar mapa de preços
mapa_precos = {item["produto"]: item["preco"] for item in vendas}

# Gerador de relatório
def gerar_relatorio():
    for item in vendas:
        yield f"{item['produto']}: R$ {item['preco']}"

print("Eletrônicos caros:")
for item in eletronicos_caros:
    print(f"- {item['produto']}: R$ {item['preco']}")

print("\\nRelatório completo:")
for linha in gerar_relatorio():
    print(linha)`,
    language: 'python',
    exercises: [
      {
        id: 'python-7-ex-1',
        title: 'Filtro de Números Pares',
        description: 'Use list comprehension para criar uma lista com quadrados de números pares de 1 a 20.',
        starterCode: `# Use list comprehension para criar lista de quadrados de números pares
# números de 1 a 20
quadrados_pares = []

print(quadrados_pares)`,
        expectedOutput: '[4, 16, 36, 64, 100, 144, 196, 256, 324, 400]',
        hints: [
          'Use [expressão for item in range(...) if condição]',
          'Condição: i % 2 == 0',
          'Expressão: i ** 2'
        ],
        testCases: [
          {
            input: 'números 1 a 20, apenas pares',
            expectedOutput: '[4, 16, 36, 64, 100, 144, 196, 256, 324, 400]',
            description: 'Quadrados dos números pares'
          }
        ]
      }
    ],
    isLocked: false,
    prerequisites: ['python-6']
  },

  {
    id: 'python-8',
    title: 'Decoradores e Context Managers',
    module: 'python',
    description: 'Aprenda decoradores avançados e context managers para código mais elegante.',
    content: `
# Decoradores e Context Managers

## Decoradores Avançados:
\`\`\`python
import time
from functools import wraps

def cronometro(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        inicio = time.time()
        resultado = func(*args, **kwargs)
        fim = time.time()
        print(f"{func.__name__} executou em {fim - inicio:.2f}s")
        return resultado
    return wrapper

def retry(max_tentativas=3):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for tentativa in range(max_tentativas):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    if tentativa == max_tentativas - 1:
                        raise e
                    print(f"Tentativa {tentativa + 1} falhou: {e}")
        return wrapper
    return decorator
\`\`\`

## Context Managers:
\`\`\`python
from contextlib import contextmanager

@contextmanager
def tempo_execucao():
    inicio = time.time()
    try:
        yield
    finally:
        fim = time.time()
        print(f"Tempo de execução: {fim - inicio:.2f}s")

# Uso
with tempo_execucao():
    time.sleep(1)
    print("Processamento concluído")

# Context manager personalizado
class ConexaoBanco:
    def __enter__(self):
        print("Conectando ao banco...")
        return self
    
    def __exit__(self, exc_type, exc_val, exc_tb):
        print("Fechando conexão...")
        if exc_type:
            print(f"Erro: {exc_val}")
        return False
    
    def executar(self, query):
        print(f"Executando: {query}")
\`\`\`

## Property e Métodos Especiais:
\`\`\`python
class Temperatura:
    def __init__(self, celsius=0):
        self._celsius = celsius
    
    @property
    def celsius(self):
        return self._celsius
    
    @celsius.setter
    def celsius(self, valor):
        if valor < -273.15:
            raise ValueError("Temperatura abaixo do zero absoluto!")
        self._celsius = valor
    
    @property
    def fahrenheit(self):
        return (self._celsius * 9/5) + 32
    
    def __str__(self):
        return f"{self._celsius}°C ({self.fahrenheit}°F)"
\`\`\`
    `,
    code: `# Sistema de cache com decorator
from functools import wraps
import time

def cache(func):
    cache_data = {}
    
    @wraps(func)
    def wrapper(*args):
        if args in cache_data:
            print(f"Cache hit para {args}")
            return cache_data[args]
        
        print(f"Calculando para {args}")
        resultado = func(*args)
        cache_data[args] = resultado
        return resultado
    
    return wrapper

@cache
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

# Context manager para log
@contextmanager
def log_operacao(nome):
    print(f"Iniciando: {nome}")
    inicio = time.time()
    try:
        yield
    finally:
        fim = time.time()
        print(f"Finalizando: {nome} ({fim - inicio:.2f}s)")

# Teste
with log_operacao("Cálculo Fibonacci"):
    resultado = fibonacci(10)
    print(f"Fibonacci(10) = {resultado}")`,
    language: 'python',
    exercises: [
      {
        id: 'python-8-ex-1',
        title: 'Decorador de Validação',
        description: 'Crie um decorador que valida se todos os argumentos são números positivos.',
        starterCode: `def validar_positivos(func):
    def wrapper(*args):
        # Verifique se todos os args são números positivos
        # Se não, retorne "Erro: apenas números positivos"
        # Senão, execute a função
        pass
    return wrapper

@validar_positivos
def somar(a, b):
    return a + b

# Teste
print(somar(5, 3))  # Deve funcionar
print(somar(-1, 3)) # Deve dar erro`,
        expectedOutput: '8\nErro: apenas números positivos',
        hints: [
          'Use all() para verificar condições',
          'Verifique: all(isinstance(arg, (int, float)) and arg > 0 for arg in args)',
          'Retorne a string de erro ou func(*args)'
        ],
        testCases: [
          {
            input: 'somar(5, 3) e somar(-1, 3)',
            expectedOutput: '8\nErro: apenas números positivos',
            description: 'Validação de argumentos positivos'
          }
        ]
      }
    ],
    isLocked: false,
    prerequisites: ['python-7']
  },

  {
    id: 'python-9',
    title: 'Programação Funcional',
    module: 'python',
    description: 'Explore conceitos de programação funcional: map, filter, reduce e lambda.',
    content: `
# Programação Funcional em Python

## Funções de Alta Ordem:
\`\`\`python
# map() - aplica função a todos elementos
numeros = [1, 2, 3, 4, 5]
quadrados = list(map(lambda x: x**2, numeros))
# [1, 4, 9, 16, 25]

# filter() - filtra elementos
pares = list(filter(lambda x: x % 2 == 0, numeros))
# [2, 4]

# reduce() - reduz a um valor
from functools import reduce
soma = reduce(lambda x, y: x + y, numeros)
# 15
\`\`\`

## Funções Lambda Avançadas:
\`\`\`python
# Ordenação personalizada
pessoas = [
    {"nome": "Ana", "idade": 25},
    {"nome": "Bruno", "idade": 17},
    {"nome": "Carlos", "idade": 30}
]

# Ordenar por idade
por_idade = sorted(pessoas, key=lambda p: p["idade"])

# Função que retorna função
def criar_multiplicador(n):
    return lambda x: x * n

multiplicar_por_3 = criar_multiplicador(3)
resultado = multiplicar_por_3(10)  # 30
\`\`\`

## Closures e Currying:
\`\`\`python
# Closure
def contador():
    count = 0
    def incrementar():
        nonlocal count
        count += 1
        return count
    return incrementar

c1 = contador()
print(c1())  # 1
print(c1())  # 2

# Currying
def somar_curry(a):
    def inner(b):
        return a + b
    return inner

somar_5 = somar_curry(5)
resultado = somar_5(3)  # 8
\`\`\`

## Functools Avançado:
\`\`\`python
from functools import partial, reduce
import operator

# Partial application
multiplicar = lambda x, y: x * y
dobrar = partial(multiplicar, 2)
print(dobrar(5))  # 10

# Operadores como funções
numeros = [1, 2, 3, 4, 5]
produto = reduce(operator.mul, numeros)  # 120
\`\`\`
    `,
    code: `# Pipeline de processamento de dados
from functools import reduce
import operator

vendas = [
    {"produto": "Notebook", "preco": 2500, "quantidade": 2},
    {"produto": "Mouse", "preco": 50, "quantidade": 10},
    {"produto": "Teclado", "preco": 150, "quantidade": 5},
    {"produto": "Monitor", "preco": 800, "quantidade": 3}
]

# Pipeline funcional
def pipeline(*funcs):
    return lambda x: reduce(lambda acc, func: func(acc), funcs, x)

# Funções de transformação
calcular_total = lambda item: {**item, "total": item["preco"] * item["quantidade"]}
filtrar_caros = lambda dados: filter(lambda x: x["total"] > 500, dados)
extrair_nomes = lambda dados: map(lambda x: x["produto"], dados)
ordenar = lambda dados: sorted(dados)

# Aplicar pipeline
processar_vendas = pipeline(
    lambda dados: map(calcular_total, dados),
    lambda dados: list(filtrar_caros(dados)),
    lambda dados: list(extrair_nomes(dados)),
    ordenar
)

produtos_caros = processar_vendas(vendas)
print("Produtos com vendas altas:")
for produto in produtos_caros:
    print(f"- {produto}")`,
    language: 'python',
    exercises: [
      {
        id: 'python-9-ex-1',
        title: 'Processamento Funcional',
        description: 'Use map e filter para processar uma lista de números: dobre os números pares.',
        starterCode: `# Lista de números
numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# Use filter para pegar apenas números pares
# Depois use map para dobrar esses números
# Converta para lista e imprima

pares_dobrados = []
print(pares_dobrados)`,
        expectedOutput: '[4, 8, 12, 16, 20]',
        hints: [
          'Use filter(lambda x: x % 2 == 0, numeros)',
          'Use map(lambda x: x * 2, pares)',
          'Combine: list(map(lambda x: x * 2, filter(lambda x: x % 2 == 0, numeros)))'
        ],
        testCases: [
          {
            input: 'números de 1 a 10',
            expectedOutput: '[4, 8, 12, 16, 20]',
            description: 'Números pares dobrados'
          }
        ]
      }
    ],
    isLocked: false,
    prerequisites: ['python-8']
  },

  {
    id: 'python-10',
    title: 'Programação Assíncrona',
    module: 'python',
    description: 'Aprenda async/await, concorrência e programação assíncrona em Python.',
    content: `
# Programação Assíncrona

## Async/Await Básico:
\`\`\`python
import asyncio
import aiohttp
import time

async def fazer_requisicao(url):
    async with aiohttp.ClientSession() as session:
        async with session.get(url) as response:
            return await response.text()

async def main():
    urls = [
        "https://httpbin.org/delay/1",
        "https://httpbin.org/delay/2",
        "https://httpbin.org/delay/1"
    ]
    
    # Sequencial (lento)
    inicio = time.time()
    for url in urls:
        await fazer_requisicao(url)
    print(f"Sequencial: {time.time() - inicio:.2f}s")
    
    # Paralelo (rápido)
    inicio = time.time()
    await asyncio.gather(*[fazer_requisicao(url) for url in urls])
    print(f"Paralelo: {time.time() - inicio:.2f}s")

# Executar
asyncio.run(main())
\`\`\`

## Geradores Assíncronos:
\`\`\`python
async def contador_async(limite):
    for i in range(limite):
        await asyncio.sleep(0.1)  # Simula operação async
        yield i

async def consumir():
    async for numero in contador_async(5):
        print(f"Recebido: {numero}")
\`\`\`

## Context Managers Assíncronos:
\`\`\`python
class ConexaoAssincrona:
    async def __aenter__(self):
        print("Conectando...")
        await asyncio.sleep(0.1)
        return self
    
    async def __aexit__(self, exc_type, exc_val, exc_tb):
        print("Desconectando...")
        await asyncio.sleep(0.1)

async def usar_conexao():
    async with ConexaoAssincrona() as conn:
        print("Usando conexão")
\`\`\`

## Sincronização:
\`\`\`python
async def worker(semaforo, worker_id):
    async with semaforo:
        print(f"Worker {worker_id} trabalhando...")
        await asyncio.sleep(1)
        print(f"Worker {worker_id} terminou")

async def main():
    # Limitar a 2 workers simultâneos
    semaforo = asyncio.Semaphore(2)
    
    tasks = [worker(semaforo, i) for i in range(5)]
    await asyncio.gather(*tasks)
\`\`\`
    `,
    code: `# Sistema de download assíncrono
import asyncio
import time

async def download_arquivo(nome, tamanho_mb):
    """Simula download de arquivo"""
    print(f"📥 Iniciando download: {nome}")
    
    # Simular download progressivo
    for progresso in range(0, 101, 20):
        await asyncio.sleep(0.1)  # Simula tempo de download
        print(f"📊 {nome}: {progresso}%")
    
    print(f"✅ Download concluído: {nome}")
    return f"{nome} ({tamanho_mb}MB)"

async def processar_arquivo(nome):
    """Simula processamento de arquivo"""
    print(f"⚙️ Processando: {nome}")
    await asyncio.sleep(0.5)
    print(f"✨ Processamento concluído: {nome}")
    return f"Processado: {nome}"

async def pipeline_download():
    """Pipeline de download e processamento"""
    arquivos = [
        ("video1.mp4", 100),
        ("documento.pdf", 5),
        ("imagem.jpg", 2),
        ("musica.mp3", 8)
    ]
    
    # Downloads paralelos
    print("🚀 Iniciando downloads paralelos...")
    inicio = time.time()
    
    downloads = [download_arquivo(nome, tamanho) for nome, tamanho in arquivos]
    arquivos_baixados = await asyncio.gather(*downloads)
    
    # Processamento sequencial
    print("\\n🔄 Iniciando processamento...")
    for arquivo in arquivos_baixados:
        await processar_arquivo(arquivo)
    
    tempo_total = time.time() - inicio
    print(f"\\n⏱️ Tempo total: {tempo_total:.2f}s")

# Executar o pipeline
asyncio.run(pipeline_download())`,
    language: 'python',
    exercises: [
      {
        id: 'python-10-ex-1',
        title: 'Contador Assíncrono',
        description: 'Crie uma função async que conta de 1 a 5 com delay de 0.5s entre cada número.',
        starterCode: `import asyncio

async def contador_async():
    # Conte de 1 a 5 com await asyncio.sleep(0.5) entre cada número
    # Use print(f"Contando: {i}")
    pass

# Execute a função
asyncio.run(contador_async())
print("Contagem finalizada!")`,
        expectedOutput: 'Contando: 1\nContando: 2\nContando: 3\nContando: 4\nContando: 5\nContagem finalizada!',
        hints: [
          'Use for i in range(1, 6)',
          'await asyncio.sleep(0.5) para delay',
          'print(f"Contando: {i}") para cada número'
        ],
        testCases: [
          {
            input: 'contador de 1 a 5',
            expectedOutput: 'Contando: 1\nContando: 2\nContando: 3\nContando: 4\nContando: 5\nContagem finalizada!',
            description: 'Contador assíncrono com delay'
          }
        ]
      }
    ],
    isLocked: false,
    prerequisites: ['python-9']
  }
];
