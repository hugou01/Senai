/*
 
  EXERCÍCIO 1: Implementação de Funções de Hash
  
 
  ANOTAÇÕES DE ESTUDO:
  Uma Função de Hash serve para transformar uma chave (seja um número 
  ou um texto) num índice (uma posição) dentro de uma tabela de 
  tamanho fixo.
 
  1. Hash para Inteiros: Usamos simplesmente o operador módulo (%). 
  Ele divide o número pelo tamanho da tabela e devolve o resto.
 
  2. Hash para Strings: Como não podemos dividir texto, convertemos 
  cada letra para o seu valor numérico na tabela ASCII, somamos tudo 
  e só depois aplicamos o módulo.
 */

// O exercício pede uma tabela de tamanho 10
const TAMANHO_TABELA = 10;


// PARTE 1: Função de Hash para Chaves Inteiras

function hashInteiro(chave) {
    // Retorna o resto da divisão da chave pelo tamanho da tabela
    return chave % TAMANHO_TABELA;
}


// PARTE 2: Função de Hash para Strings

function hashString(texto) {
    let somaAscii = 0;

    // Percorre cada letra da palavra (string)
    for (let i = 0; i < texto.length; i++) {
        // A função charCodeAt() pega o valor ASCII da letra na posição 'i'
        somaAscii += texto.charCodeAt(i);
    }

    // Aplica o módulo na soma total
    return somaAscii % TAMANHO_TABELA;
}

// Exemplos de como o código funciona na prática:
// console.log("Índice para o número 42:", hashInteiro(42)); // Resultado: 2
// console.log("Índice para a palavra 'OLA':", hashString("OLA")); // Resultado depende da soma de O+L+A