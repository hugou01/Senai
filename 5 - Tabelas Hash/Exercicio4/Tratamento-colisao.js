/*
  RESPOSTA TEÓRICA (Anotações de estudo):
  Pergunta: Qual das abordagens apresenta melhor desempenho com um 
  load factor de 0.75?
  Resposta: O Encadeamento (Chaining) costuma apresentar melhor 
  desempenho geral quando o Fator de Carga (Load Factor) atinge 0.75. 
  Porquê? Porque no Endereçamento Aberto (Probing Linear), a partir 
  de um fator de carga de 0.5 a 0.7, a tabela começa a sofrer muito 
  com o "agrupamento primário" (primary clustering). As gavetas 
  começam a ficar todas ocupadas em sequência, o que obriga o 
  computador a dar muitos "saltos" até encontrar um espaço vazio 
  ou o item procurado, atrasando bastante as operações. Já o 
  encadeamento lida muito melhor com tabelas mais cheias, pois 
  adiciona os elementos ao final das listas sem interferir nas 
  outras posições da tabela principal.
 */

// NOTA: Para este teste funcionar, assume-se que as classes 
// 'TabelaHashEncadeamento' e 'TabelaHashProbingLinear' dos 
// exercícios 2 e 3 já estão declaradas no ficheiro.

function testeComparacaoHash() {
    // 1000 itens / 0.75 (Load Factor) = Tamanho ideal da tabela: 1334
    const TAMANHO_TABELA = 1334; 
    const QTD_ITENS = 1000;

    const tabelaEncadeamento = new TabelaHashEncadeamento(TAMANHO_TABELA);
    const tabelaProbing = new TabelaHashProbingLinear(TAMANHO_TABELA);

    // Gerar 1000 chaves aleatórias para o teste
    const chavesTeste = [];
    for (let i = 0; i < QTD_ITENS; i++) {
        // Gera um número aleatório entre 0 e 100000
        chavesTeste.push(Math.floor(Math.random() * 100000));
    }

    console.log("=== INICIANDO TESTE DE DESEMPENHO (1000 Itens) ===");

    // TESTE 1: Tabela Hash com ENCADEAMENTO

    console.time("Tempo de Inserção (Encadeamento)");
    for (let chave of chavesTeste) {
        tabelaEncadeamento.inserir(chave, `Valor${chave}`);
    }
    console.timeEnd("Tempo de Inserção (Encadeamento)");

    console.time("Tempo de Busca (Encadeamento)");
    for (let chave of chavesTeste) {
        tabelaEncadeamento.buscar(chave);
    }
    console.timeEnd("Tempo de Busca (Encadeamento)");

    // TESTE 2: Tabela Hash com PROBING LINEAR

    console.time("Tempo de Inserção (Probing Linear)");
    for (let chave of chavesTeste) {
        tabelaProbing.inserir(chave, `Valor${chave}`);
    }
    console.timeEnd("Tempo de Inserção (Probing Linear)");

    console.time("Tempo de Busca (Probing Linear)");
    for (let chave of chavesTeste) {
        tabelaProbing.buscar(chave);
    }
    console.timeEnd("Tempo de Busca (Probing Linear)");
}

// Descomenta a linha abaixo para correr o teste no teu computador:
// testeComparacaoHash();