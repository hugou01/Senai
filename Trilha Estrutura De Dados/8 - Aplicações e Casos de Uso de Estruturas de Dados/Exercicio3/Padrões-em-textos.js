/*
 
  ANOTAÇÕES DE ESTUDO:
  1. Força Bruta (Brute Force):
  - Percorre o texto principal um caractere de cada vez.
  - Complexidade de Pior Caso: O(N * M), onde N é o tamanho do texto 
  e M o tamanho do padrão. Fica muito lento se houver muitos padrões 
  repetitivos no texto.
 
  2. Algoritmo KMP (Knuth-Morris-Pratt):
  - Evita reavaliar caracteres que já sabemos que coincidem.
  - Usa uma tabela auxiliar (LPS - Longest Prefix Suffix) para saber 
  quantos caracteres pode "saltar" com segurança em caso de falha.
  - Complexidade: O(N + M), muito mais rápido em textos enormes.
 */


// PARTE 1: BUSCA POR FORÇA BRUTA

function buscaForcaBruta(texto, padrao) {
    const ocorrencias = [];
    const n = texto.length;
    const m = padrao.length;

    // Percorre o texto até onde ainda é possível a palavra caber
    for (let i = 0; i <= n - m; i++) {
        let j = 0;
        // Verifica letra a letra
        while (j < m && texto[i + j] === padrao[j]) {
            j++;
        }
        // Se a contagem j chegou ao tamanho da palavra, encontrou!
        if (j === m) {
            ocorrencias.push(i); // Guarda a posição onde encontrou
        }
    }
    return ocorrencias;
}


// PARTE 2: ALGORITMO KMP (Knuth-Morris-Pratt)

// Função auxiliar do KMP para criar a tabela de "saltos" (LPS)
function construirArrayLPS(padrao) {
    const m = padrao.length;
    const lps = new Array(m).fill(0);
    let tamanhoPrefixo = 0;
    let i = 1;

    while (i < m) {
        if (padrao[i] === padrao[tamanhoPrefixo]) {
            tamanhoPrefixo++;
            lps[i] = tamanhoPrefixo;
            i++;
        } else {
            if (tamanhoPrefixo !== 0) {
                tamanhoPrefixo = lps[tamanhoPrefixo - 1]; // Regride na tabela
            } else {
                lps[i] = 0;
                i++;
            }
        }
    }
    return lps;
}

function buscaKMP(texto, padrao) {
    const ocorrencias = [];
    const n = texto.length;
    const m = padrao.length;
    
    if (m === 0) return ocorrencias;

    const lps = construirArrayLPS(padrao);
    let i = 0; // Índice para o texto
    let j = 0; // Índice para o padrão

    while (i < n) {
        if (padrao[j] === texto[i]) {
            i++;
            j++;
        }

        if (j === m) {
            // Encontrou o padrão!
            ocorrencias.push(i - j);
            j = lps[j - 1]; // Salta de acordo com a tabela para procurar mais
        } else if (i < n && padrao[j] !== texto[i]) {
            // Se falhou e os caracteres não coincidem
            if (j !== 0) {
                j = lps[j - 1]; // Truque do KMP: salta sem voltar o i para trás
            } else {
                i++;
            }
        }
    }
    return ocorrencias;
}

// ÁREA DE TESTES E COMPARAÇÕES DE DESEMPENHO

function testarBuscaDePadroes() {
    console.log("=== TESTE 1: Texto Pequeno ===");
    const textoPequeno = "o rato roeu a roupa do rei de roma. o rato fugiu.";
    const padraoPequeno = "rato";
    
    console.log(`Buscando "${padraoPequeno}" no texto...`);
    console.log("Força Bruta encontrou nos índices:", buscaForcaBruta(textoPequeno, padraoPequeno));
    console.log("KMP encontrou nos índices      :", buscaKMP(textoPequeno, padraoPequeno));

    console.log("\n=== TESTE 2: Texto Grande (Teste de Desempenho) ===");
    // Vamos criar um texto gigante (ex: 5 milhões de letras 'A' seguidas de um 'B')
    // e o nosso padrão será muitos 'A's seguidos de um 'B'.
    // Este é o "Pior Caso" absoluto para a Força Bruta!
    const textoGrande = "A".repeat(5000000) + "B";
    const padraoGrande = "A".repeat(1000) + "B";

    console.time("Tempo Força Bruta");
    buscaForcaBruta(textoGrande, padraoGrande);
    console.timeEnd("Tempo Força Bruta");

    console.time("Tempo KMP");
    buscaKMP(textoGrande, padraoGrande);
    console.timeEnd("Tempo KMP");
}

// Descomenta a linha abaixo para executar os testes
// testarBuscaDePadroes();