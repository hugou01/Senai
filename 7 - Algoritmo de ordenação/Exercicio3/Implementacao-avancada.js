/*
  ANOTAÇÕES DE ESTUDO:
  - Merge Sort: Usa a técnica "Dividir para Conquistar". Divide a lista a 
  meio até ter elementos isolados, e depois vai fundindo (merging) as 
  metades já de forma ordenada. É muito estável e previsível (sempre O(n log n)).
  * - Quick Sort: Também divide para conquistar, mas baseia-se num "pivô". 
  Coloca os menores à esquerda do pivô e os maiores à direita. O seu ponto fraco 
  é quando o pivô escolhido é o pior possível (ex: o maior ou menor número).
  * - Quick Sort Otimizado (Mediana de Três): Para evitar o pior caso, olhamos 
  para o primeiro, o do meio e o último elemento, e escolhemos o valor do meio 
  como pivô. Isto equilibra muito melhor a árvore de recursão!
 */

// 1. MERGE SORT

function mergeSort(arr) {
    if (arr.length <= 1) return arr;

    const meio = Math.floor(arr.length / 2);
    const esquerda = mergeSort(arr.slice(0, meio));
    const direita = mergeSort(arr.slice(meio));

    return fundir(esquerda, direita);
}

function fundir(esq, dir) {
    let resultado = [];
    let i = 0, j = 0;

    // Compara os elementos das duas metades e coloca o menor no resultado
    while (i < esq.length && j < dir.length) {
        if (esq[i] < dir[j]) {
            resultado.push(esq[i]);
            i++;
        } else {
            resultado.push(dir[j]);
            j++;
        }
    }
    // Junta o que sobrou
    return resultado.concat(esq.slice(i)).concat(dir.slice(j));
}

// 2. QUICK SORT (Original - Pivô no fim)

function quickSortOriginal(arr) {
    if (arr.length <= 1) return arr;

    const pivo = arr[arr.length - 1]; // Pega sempre no último
    const esquerda = [];
    const direita = [];

    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] < pivo) esquerda.push(arr[i]);
        else direita.push(arr[i]);
    }

    return [...quickSortOriginal(esquerda), pivo, ...quickSortOriginal(direita)];
}

// 3. QUICK SORT (Otimizado - Mediana de Três)

function quickSortOtimizado(arr) {
    if (arr.length <= 1) return arr;

    // Encontrar a mediana entre o primeiro, o do meio e o último
    let inicio = arr;
    let meio = arr[Math.floor(arr.length / 2)];
    let fim = arr[arr.length - 1];
    
    // Pequeno truque para encontrar a mediana entre os três valores
    let pivoMediana = [inicio, meio, fim].sort((a, b) => a - b)[1];

    const esquerda = [];
    const direita = [];
    let pivoUsado = false; // Para garantir que só ignoramos uma cópia do pivô na partição

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === pivoMediana && !pivoUsado) {
            pivoUsado = true; // Ignora o próprio pivô para não o duplicar
        } else if (arr[i] < pivoMediana) {
            esquerda.push(arr[i]);
        } else {
            direita.push(arr[i]);
        }
    }

    return [...quickSortOtimizado(esquerda), pivoMediana, ...quickSortOtimizado(direita)];
}


// ÁREA DE TESTES E COMPARAÇÃO DE DESEMPENHO

function testarDesempenho() {
    console.log("=== TESTE DE DESEMPENHO (50 Números Aleatórios) ===\n");

    // Gerar 50 números aleatórios
    const listaAleatoria = [];
    for (let i = 0; i < 50; i++) {
        listaAleatoria.push(Math.floor(Math.random() * 1000));
    }

    // Criar cópias para garantir que cada algoritmo ordena a mesma lista original
    const listaParaMerge = [...listaAleatoria];
    const listaParaQuickOrig = [...listaAleatoria];
    const listaParaQuickOtim = [...listaAleatoria];

    // Teste 1: Merge Sort
    console.time("Tempo Merge Sort");
    mergeSort(listaParaMerge);
    console.timeEnd("Tempo Merge Sort");

    // Teste 2: Quick Sort Original
    console.time("Tempo Quick Sort (Original)");
    quickSortOriginal(listaParaQuickOrig);
    console.timeEnd("Tempo Quick Sort (Original)");

    // Teste 3: Quick Sort Otimizado
    console.time("Tempo Quick Sort (Mediana de Três)");
    quickSortOtimizado(listaParaQuickOtim);
    console.timeEnd("Tempo Quick Sort (Mediana de Três)");
}

// Descomenta a linha abaixo para executar os testes na consola
// testarDesempenho();