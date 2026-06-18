
import { Lesson } from '../../types';

export const phpLessons: Lesson[] = [
  // MÓDULO PHP - BÁSICO
  {
    id: 'php-1',
    title: 'Introdução ao PHP',
    module: 'php',
    description: 'Primeiros passos com PHP',
    content: `# PHP - Linguagem para Web

PHP é uma linguagem de programação especialmente adequada para desenvolvimento web e pode ser embutida dentro do HTML.

## Características:
- Linguagem de script do lado servidor
- Sintaxe similar ao C e Perl
- Integração fácil com HTML
- Multiplataforma`,
    code: `<?php
echo "Olá, PHP!";
echo "Bem-vindo ao mundo do PHP!";
?>`,
    language: 'php',
    exercises: [
      {
        id: 'php-1-ex1',
        title: 'Primeira Mensagem PHP',
        description: 'Use echo para exibir "PHP é poderoso!"',
        starterCode: `<?php
// Escreva seu código aqui
?>`,
        expectedOutput: 'PHP é poderoso!',
        hints: ['Use echo', 'Não esqueça do ponto e vírgula'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['js-8']
  },
  {
    id: 'php-2',
    title: 'Variáveis e Tipos de Dados',
    module: 'php',
    description: 'Trabalhando com variáveis em PHP',
    content: `# Variáveis em PHP

Em PHP, as variáveis começam com o símbolo $.

## Tipos de dados:
- String: texto
- Integer: números inteiros
- Float: números decimais
- Boolean: true/false
- Array: lista de valores`,
    code: `<?php
$nome = "João";
$idade = 25;
$altura = 1.75;

echo "Nome: " . $nome . "\n";
echo "Idade: " . $idade . "\n";
echo "Altura: " . $altura . "m";
?>`,
    language: 'php',
    exercises: [
      {
        id: 'php-2-ex1',
        title: 'Criando Variáveis PHP',
        description: 'Crie variáveis para produto e preço, depois exiba-as',
        starterCode: `<?php
// Crie as variáveis produto e preco
// Exiba: "Produto: X - Preço: R$ Y"
?>`,
        expectedOutput: 'Produto: Notebook - Preço: R$ 2500',
        hints: ['Use $produto = "Notebook"', 'Use . para concatenar'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['php-1']
  },

  // MÓDULO PHP - INTERMEDIÁRIO
  {
    id: 'php-3',
    title: 'Arrays em PHP',
    module: 'php',
    description: 'Trabalhando com arrays indexados e associativos',
    content: `# Arrays em PHP

## Array indexado:
\`\`\`php
$frutas = array("maçã", "banana", "uva");
// ou
$frutas = ["maçã", "banana", "uva"];
\`\`\`

## Array associativo:
\`\`\`php
$pessoa = array(
  "nome" => "João",
  "idade" => 30
);
\`\`\``,
    code: `<?php
$cores = ["vermelho", "verde", "azul"];
echo "Primeira cor: " . $cores[0] . "\n";

$usuario = [
  "nome" => "Maria",
  "email" => "maria@email.com"
];
echo "Nome: " . $usuario["nome"];
?>`,
    language: 'php',
    exercises: [
      {
        id: 'php-3-ex1',
        title: 'Trabalhando com Arrays',
        description: 'Crie um array de números e calcule a soma',
        starterCode: `<?php
$numeros = [10, 20, 30, 40];
// Calcule e exiba a soma
?>`,
        expectedOutput: 'Soma: 100',
        hints: ['Use foreach para percorrer', '$soma += $numero'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['php-2']
  },
  {
    id: 'php-4',
    title: 'Funções em PHP',
    module: 'php',
    description: 'Criando e usando funções',
    content: `# Funções em PHP

## Sintaxe básica:
\`\`\`php
function nomeFuncao($parametro1, $parametro2) {
  return $parametro1 + $parametro2;
}
\`\`\`

## Exemplo:
\`\`\`php
function saudar($nome) {
  return "Olá, " . $nome . "!";
}
\`\`\``,
    code: `<?php
function calcular($a, $b, $operacao) {
  switch($operacao) {
    case '+':
      return $a + $b;
    case '*':
      return $a * $b;
    default:
      return 0;
  }
}

echo "5 + 3 = " . calcular(5, 3, '+') . "\n";
echo "5 * 3 = " . calcular(5, 3, '*');
?>`,
    language: 'php',
    exercises: [
      {
        id: 'php-4-ex1',
        title: 'Função de Desconto',
        description: 'Crie uma função que calcula o preço com desconto',
        starterCode: `<?php
// Crie a função aplicarDesconto($preco, $percentual)
// Retorne o preço com desconto aplicado
?>`,
        expectedOutput: 'Preço com desconto: 85',
        hints: ['function aplicarDesconto($preco, $percentual)', 'return $preco - ($preco * $percentual / 100)'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['php-3']
  },

  // MÓDULO PHP - AVANÇADO
  {
    id: 'php-5',
    title: 'Classes e Objetos',
    module: 'php',
    description: 'Programação orientada a objetos em PHP',
    content: `# Classes e Objetos em PHP

## Definindo uma classe:
\`\`\`php
class Pessoa {
  public $nome;
  private $idade;
  
  public function __construct($nome, $idade) {
    $this->nome = $nome;
    $this->idade = $idade;
  }
  
  public function falar() {
    return "Olá, eu sou " . $this->nome;
  }
}
\`\`\``,
    code: `<?php
class Carro {
  public $marca;
  public $modelo;
  private $ligado = false;
  
  public function __construct($marca, $modelo) {
    $this->marca = $marca;
    $this->modelo = $modelo;
  }
  
  public function ligar() {
    $this->ligado = true;
    return "Carro ligado!";
  }
}

$meuCarro = new Carro("Toyota", "Corolla");
echo $meuCarro->ligar();
?>`,
    language: 'php',
    exercises: [
      {
        id: 'php-5-ex1',
        title: 'Classe ContaBancaria',
        description: 'Crie uma classe ContaBancaria com saldo e método depositar',
        starterCode: `<?php
// Crie a classe ContaBancaria
// Com propriedade $saldo e método depositar($valor)
?>`,
        expectedOutput: 'Saldo atual: 150',
        hints: ['class ContaBancaria', 'public function depositar($valor)'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['php-4']
  },
  {
    id: 'php-6',
    title: 'Tratamento de Erros',
    module: 'php',
    description: 'Exceções e tratamento de erros',
    content: `# Tratamento de Erros em PHP

## Try-Catch:
\`\`\`php
try {
  // código que pode gerar erro
  $resultado = 10 / 0;
} catch (Exception $e) {
  echo "Erro: " . $e->getMessage();
}
\`\`\`

## Criando exceções:
\`\`\`php
throw new Exception("Mensagem de erro");
\`\`\``,
    code: `<?php
function dividir($a, $b) {
  if ($b == 0) {
    throw new Exception("Divisão por zero não permitida");
  }
  return $a / $b;
}

try {
  echo dividir(10, 2) . "\n";
  echo dividir(10, 0);
} catch (Exception $e) {
  echo "Erro capturado: " . $e->getMessage();
}
?>`,
    language: 'php',
    exercises: [
      {
        id: 'php-6-ex1',
        title: 'Validação com Exceções',
        description: 'Crie uma função que valida idade (deve ser positiva)',
        starterCode: `<?php
// Crie a função validarIdade($idade)
// Lance exceção se idade < 0
?>`,
        expectedOutput: 'Idade válida: 25\nErro: Idade deve ser positiva',
        hints: ['if ($idade < 0) throw new Exception(...)', 'Use try-catch'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['php-5']
  },
  {
    id: 'php-7',
    title: 'Conectividade com Banco de Dados',
    module: 'php',
    description: 'PDO e MySQLi',
    content: `# Conectividade com Banco de Dados

## PDO (PHP Data Objects):
\`\`\`php
$pdo = new PDO('mysql:host=localhost;dbname=teste', $user, $pass);
$stmt = $pdo->prepare('SELECT * FROM usuarios WHERE id = ?');
$stmt->execute([$id]);
$resultado = $stmt->fetchAll();
\`\`\`

## Prepared Statements (segurança):
Sempre use prepared statements para evitar SQL injection.`,
    code: `<?php
// Simulação de conexão com banco
class DatabaseSimulator {
  private $data = [
    ['id' => 1, 'nome' => 'João'],
    ['id' => 2, 'nome' => 'Maria']
  ];
  
  public function buscarUsuario($id) {
    foreach($this->data as $usuario) {
      if($usuario['id'] == $id) {
        return $usuario;
      }
    }
    return null;
  }
}

$db = new DatabaseSimulator();
$usuario = $db->buscarUsuario(1);
echo "Usuário encontrado: " . $usuario['nome'];
?>`,
    language: 'php',
    exercises: [
      {
        id: 'php-7-ex1',
        title: 'Simulador de Consulta',
        description: 'Adicione um método para buscar todos os usuários',
        starterCode: `<?php
// Adicione o método buscarTodos() na classe DatabaseSimulator
?>`,
        expectedOutput: 'Total de usuários: 2',
        hints: ['public function buscarTodos()', 'return $this->data'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['php-6']
  },
  {
    id: 'php-8',
    title: 'APIs RESTful e JSON',
    module: 'php',
    description: 'Criando APIs com PHP',
    content: `# APIs RESTful e JSON

## Retornando JSON:
\`\`\`php
header('Content-Type: application/json');
$data = ['nome' => 'João', 'idade' => 30];
echo json_encode($data);
\`\`\`

## Recebendo dados POST:
\`\`\`php
$input = json_decode(file_get_contents('php://input'), true);
\`\`\`

## Códigos de status HTTP:
- 200: OK
- 201: Created
- 404: Not Found
- 500: Internal Server Error`,
    code: `<?php
// Simulação de API REST
class ApiSimulator {
  public function response($data, $status = 200) {
    http_response_code($status);
    header('Content-Type: application/json');
    return json_encode($data);
  }
  
  public function getUser($id) {
    $users = [
      1 => ['id' => 1, 'nome' => 'João', 'email' => 'joao@email.com'],
      2 => ['id' => 2, 'nome' => 'Maria', 'email' => 'maria@email.com']
    ];
    
    if (isset($users[$id])) {
      return $this->response($users[$id]);
    } else {
      return $this->response(['erro' => 'Usuário não encontrado'], 404);
    }
  }
}

$api = new ApiSimulator();
echo $api->getUser(1);
?>`,
    language: 'php',
    exercises: [
      {
        id: 'php-8-ex1',
        title: 'Endpoint de Produtos',
        description: 'Crie um método getProduct() que retorna dados de um produto',
        starterCode: `<?php
// Adicione o método getProduct($id) na classe ApiSimulator
// Retorne produto com id, nome e preço
?>`,
        expectedOutput: '{"id":1,"nome":"Notebook","preco":2500}',
        hints: ['public function getProduct($id)', 'Use array com produtos'],
        testCases: []
      }
    ],
    isLocked: true,
    prerequisites: ['php-7']
  }
];
