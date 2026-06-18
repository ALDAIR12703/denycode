export interface LogicGuide {
  intro: string;
  objective: string;
  analogy: string;
  steps: string[];
  keyPoints: string[];
  commonErrors: string[];
  practiceFocus: string;
}

export const logicGuides: Record<string, LogicGuide> = {
  'logic-1': {
    intro: 'Esta aula apresenta a ideia central da programacao: transformar um problema em passos simples, ordenados e claros.',
    objective: 'Entender o que e um algoritmo, reconhecer comandos basicos e montar o primeiro programa em Portugol.',
    analogy: 'Pense em um algoritmo como uma receita: cada etapa precisa aparecer na ordem certa para o resultado funcionar.',
    steps: [
      'Leia o problema e identifique qual resultado precisa aparecer na tela.',
      'Abra o algoritmo com INICIO e finalize com FIM.',
      'Use ESCREVA para mostrar uma mensagem ao usuario.',
      'Execute e confirme se a saida bate exatamente com o enunciado.'
    ],
    keyPoints: [
      'Algoritmo e uma sequencia de passos para resolver um problema.',
      'Comandos precisam ser escritos com clareza e em ordem logica.',
      'A primeira validacao do aluno e observar a saida gerada.'
    ],
    commonErrors: [
      'Esquecer INICIO ou FIM.',
      'Escrever a mensagem com texto diferente do esperado.',
      'Confundir comentario com comando executavel.'
    ],
    practiceFocus: 'Treine a escrita de mensagens simples ate ganhar confianca com a estrutura basica.'
  },
  'logic-2': {
    intro: 'Agora o programa deixa de ser fixo e passa a guardar informacoes em variaveis para reutilizar dados.',
    objective: 'Aprender a criar variaveis, armazenar valores e exibir dados combinando texto com informacoes do programa.',
    analogy: 'Variaveis funcionam como caixas etiquetadas: cada nome indica o que esta guardado dentro dela.',
    steps: [
      'Escolha nomes claros para as variaveis, como nome, idade ou cidade.',
      'Use o operador de atribuicao para guardar um valor.',
      'Combine texto e variaveis para montar frases completas.',
      'Verifique se a exibicao final esta organizada e legivel.'
    ],
    keyPoints: [
      'Cada variavel guarda um tipo de dado especifico.',
      'Nomes claros ajudam a entender o algoritmo rapidamente.',
      'Concatenacao junta textos e valores em uma unica exibicao.'
    ],
    commonErrors: [
      'Criar variaveis com nomes vagos.',
      'Esquecer de inicializar a variavel antes de usar.',
      'Montar a saida sem espacos ou rotulos.'
    ],
    practiceFocus: 'Monte pequenos cadastros com nome, cidade, idade e profissao para praticar atribuicao e exibicao.'
  },
  'logic-3': {
    intro: 'As estruturas condicionais permitem que o algoritmo tome decisoes com base em regras.',
    objective: 'Usar SE, SENAO e comparacoes para escolher o caminho correto de execucao.',
    analogy: 'E como um semaforo: se a condicao for verdadeira, siga por um lado; se for falsa, escolha outra acao.',
    steps: [
      'Identifique a regra que precisa ser testada.',
      'Escreva a condicao dentro do SE.',
      'Defina a resposta para o caso verdadeiro.',
      'Inclua SENAO quando houver uma segunda resposta possivel.'
    ],
    keyPoints: [
      'Condicoes comparam valores e retornam verdadeiro ou falso.',
      'SE organiza a tomada de decisao no algoritmo.',
      'A saida precisa refletir exatamente o resultado da comparacao.'
    ],
    commonErrors: [
      'Usar operador de comparacao errado.',
      'Esquecer o bloco SENAO quando o enunciado pede dois cenarios.',
      'Misturar a regra da condicao com a mensagem de saida.'
    ],
    practiceFocus: 'Crie verificacoes de nota, idade, senha e saldo para treinar decisoes simples.'
  },
  'logic-4': {
    intro: 'Aqui o foco e repetir comandos com controle claro de inicio, fim e passo.',
    objective: 'Montar repeticoes com PARA quando o numero de execucoes ja e conhecido.',
    analogy: 'Imagine um contador que sabe exatamente quantas voltas precisa dar antes de parar.',
    steps: [
      'Defina o valor inicial do contador.',
      'Escolha o valor final do loop.',
      'Escreva o bloco que sera repetido.',
      'Confira se cada repeticao gera a linha esperada.'
    ],
    keyPoints: [
      'PARA e ideal quando a quantidade de repeticoes ja esta definida.',
      'O contador muda automaticamente a cada volta.',
      'Saidas repetidas precisam seguir um padrao consistente.'
    ],
    commonErrors: [
      'Configurar o limite final errado.',
      'Esquecer de usar o contador no calculo ou na exibicao.',
      'Esperar 10 linhas quando o loop foi configurado para 5.'
    ],
    practiceFocus: 'Treine tabuadas, contagens e listagens numeradas para consolidar o uso do contador.'
  },
  'logic-5': {
    intro: 'O ENQUANTO repete comandos enquanto uma condicao permanecer verdadeira.',
    objective: 'Controlar loops condicionais e entender quando a repeticao deve parar.',
    analogy: 'Pense em um jogo que continua enquanto voce tiver vidas: a repeticao depende do estado atual.',
    steps: [
      'Crie uma variavel de controle, como contador.',
      'Escreva a condicao do ENQUANTO com cuidado.',
      'Atualize a variavel dentro do loop.',
      'Teste a parada para evitar repeticoes infinitas.'
    ],
    keyPoints: [
      'ENQUANTO depende de uma condicao logica.',
      'A variavel de controle precisa mudar durante a repeticao.',
      'Loops condicionais exigem atencao especial com o critero de parada.'
    ],
    commonErrors: [
      'Nao atualizar a variavel de controle.',
      'Criar uma condicao que nunca se torna falsa.',
      'Comecar a contagem em valor diferente do pedido.'
    ],
    practiceFocus: 'Pratique contagens regressivas, menus e repeticoes controladas por limite.'
  },
  'logic-6': {
    intro: 'Funcoes e procedimentos ajudam a organizar o algoritmo em blocos menores e reutilizaveis.',
    objective: 'Separar regras em funcoes, receber parametros e devolver resultados.',
    analogy: 'Uma funcao funciona como uma pequena maquina: voce entrega entradas e recebe uma resposta pronta.',
    steps: [
      'Defina o nome da funcao e os parametros necessarios.',
      'Escreva o calculo ou acao dentro do bloco da funcao.',
      'Use RETORNE quando precisar devolver um valor.',
      'Chame a funcao no algoritmo principal e mostre o resultado.'
    ],
    keyPoints: [
      'Funcoes evitam repeticao de codigo.',
      'Parametros tornam a solucao flexivel.',
      'RETORNE envia o resultado de volta para quem chamou a funcao.'
    ],
    commonErrors: [
      'Criar a funcao e esquecer de chama-la.',
      'Nao retornar o valor calculado.',
      'Usar nomes de parametros diferentes da chamada.'
    ],
    practiceFocus: 'Treine funcoes de soma, multiplicacao, media e desconto para enxergar reutilizacao na pratica.'
  },
  'logic-7': {
    intro: 'Vetores guardam varios valores em uma unica estrutura e facilitam o processamento em lote.',
    objective: 'Percorrer arrays, acessar posicoes e acumular resultados.',
    analogy: 'Um vetor se parece com uma prateleira numerada: cada posicao guarda um item que pode ser acessado pelo indice.',
    steps: [
      'Crie o array com os valores informados.',
      'Monte uma variavel acumuladora quando precisar somar ou contar.',
      'Percorra o vetor com PARA.',
      'Atualize o resultado a cada item visitado.'
    ],
    keyPoints: [
      'Arrays agrupam varios dados em uma estrutura unica.',
      'Cada item ocupa uma posicao especifica.',
      'Loops sao a forma mais comum de processar vetores.'
    ],
    commonErrors: [
      'Ignorar algum elemento do array.',
      'Nao inicializar a variavel soma.',
      'Confundir valor do item com indice.'
    ],
    practiceFocus: 'Resolva exercicios de soma, media, busca e listagem de vetores.'
  },
  'logic-8': {
    intro: 'Nesta etapa voce aplica logica em algoritmos classicos de ordenacao, comparando e trocando elementos.',
    objective: 'Entender como um vetor pode ser reorganizado passo a passo ate ficar em ordem crescente.',
    analogy: 'E como colocar cartas em ordem na mesa: voce compara, escolhe a menor e reposiciona ate tudo ficar arrumado.',
    steps: [
      'Analise qual elemento deve ocupar a primeira posicao.',
      'Percorra o restante do vetor em busca do menor valor.',
      'Troque os elementos quando encontrar uma posicao melhor.',
      'Repita o processo ate o vetor inteiro ficar ordenado.'
    ],
    keyPoints: [
      'Ordenacao depende de comparacoes e trocas planejadas.',
      'Selection Sort procura o menor item para cada etapa.',
      'Algoritmos mais longos exigem leitura passo a passo.'
    ],
    commonErrors: [
      'Trocar elementos no momento errado.',
      'Parar o loop antes de analisar todo o vetor.',
      'Nao conferir a saida final completa.'
    ],
    practiceFocus: 'Visualize cada troca do vetor para entender a logica antes de decorar a sintaxe.'
  }
};
