/*

 * ANOTAÇÕES DE ESTUDO:
  - Selection Sort (Ordenação por Seleção): O algoritmo procura o menor 
  elemento do array e coloca-o na 1ª posição. Depois procura o segundo 
  menor e coloca-o na 2ª posição, etc. É simples, mas faz sempre o mesmo 
  número de comparações, independentemente de a lista já estar ordenada.
  * - Insertion Sort (Ordenação por Inserção): Constrói o array ordenado um 
  elemento de cada vez. É exatamente como organizar cartas de jogar na mão: 
  pegamos numa carta e inserimo-la na posição correta entre as que já 
  temos ordenadas.
 */

// PARTE 1: Selection Sort (Com contadores de Comparações e Trocas)

function selectionSortComContadores(arr) {
    let comparacoes = 0;
    let trocas = 0;
    const n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;

        for (let j = i + 1; j < n; j++) {
            comparacoes++; // Conta cada vez que os números são comparados
            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }

        // Se encontrou um número menor numa posição à frente, faz a troca
        if (minIndex !== i) {
            trocas++; // Conta a troca
            
            let temp = arr[i];
            arr[i] = arr[minIndex];
            arr[minIndex] = temp;
        }
    }

    console.log(`[Estatísticas] Comparações: ${comparacoes} | Trocas: ${trocas}`);
    return arr;
}

// PARTE 2: Insertion Sort 

function insertionSortStrings(arr) {
    const n = arr.length;

    for (let i = 1; i < n; i++) {
        let chave = arr[i];
        let j = i - 1;

        // Utilizamos 'localeCompare' em vez de '<' ou '>' para garantir que
        // a ordem alfabética funciona perfeitamente, mesmo com letras com acentos.
        // Se arr[j] for alfabeticamente "maior" que a chave, devolve > 0
        while (j >= 0 && arr[j].localeCompare(chave) > 0) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = chave;
    }

    return arr;
}

// ÁREA DE TESTES


console.log("=== TESTE 1: Selection Sort (10 Números) ===");
// Lista de 10 números inteiros desordenados
const numerosTeste = [64, 25, 12, 22, 11, 90, 3, 14, 8, 50]; 
console.log("Lista Original:", [...numerosTeste]);
console.log("Lista Ordenada:", selectionSortComContadores(numerosTeste));

console.log("\n=== TESTE 2: Insertion Sort (Strings) ===");
const palavrasTeste = ["Zebra", "Banana", "Maçã", "Abacaxi", "Laranja"];
console.log("Lista Original:", [...palavrasTeste]);
console.log("Lista Ordenada:", insertionSortStrings(palavrasTeste));