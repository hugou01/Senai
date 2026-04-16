/*

 
 * RESPOSTAS TEÓRICAS (Anotações de estudo):
 
  1. Qual algoritmo apresenta o melhor desempenho?
  Resposta: Na prática (e como poderás ver executando os testes), o 
  Quick Sort costuma ser o mais rápido para a maioria dos casos com 
  listas aleatórias, devido à forma como o computador lida com a memória 
  (cache). O Merge Sort é muito consistente (sempre O(n log n)), mas 
  é ligeiramente mais lento porque precisa de criar arrays extras (gasta 
  mais memória). O Heap Sort também garante O(n log n), mas faz muitas 
  trocas de posições distantes, o que o torna um pouco mais lento que os 
  outros dois na prática.
 
  2. Qual preserva a ordem relativa dos elementos iguais (Estabilidade)?
  Resposta: O Merge Sort é ESTÁVEL. Se tivermos dois números '5' (um 
  vermelho e um azul, por exemplo, onde o vermelho apareceu primeiro), 
  o Merge Sort garante que o vermelho continua antes do azul no final.
  O Quick Sort é INSTÁVEL. Devido aos saltos que faz ao redor do pivô, 
  ele não garante que a ordem original dos elementos repetidos se mantenha.
 */

// 1. ALGORITMOS DE ORDENAÇÃO


// MERGE SORT 
function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    const meio = Math.floor(arr.length / 2);
    const esquerda = mergeSort(arr.slice(0, meio));
    const direita = mergeSort(arr.slice(meio));
    
    let resultado = [];
    let i = 0, j = 0;
    while (i < esquerda.length && j < direita.length) {
        // Usamos <= para garantir a estabilidade!
        if (esquerda[i].valor <= direita[j].valor) {
            resultado.push(esquerda[i]);
            i++;
        } else {
            resultado.push(direita[j]);
            j++;
        }
    }
    return resultado.concat(esquerda.slice(i)).concat(direita.slice(j));
}

// QUICK SORT -
function quickSort(arr) {
    if (arr.length <= 1) return arr;
    const pivo = arr[arr.length - 1];
    const esquerda = [];
    const direita = [];
    const iguais = [pivo];

    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i].valor < pivo.valor) esquerda.push(arr[i]);
        else if (arr[i].valor > pivo.valor) direita.push(arr[i]);
        else iguais.push(arr[i]); // Agrupa os iguais
    }
    return [...quickSort(esquerda), ...iguais, ...quickSort(direita)];
}

// HEAP SORT 
function heapSort(arr) {
    let n = arr.length;

    // Constrói o Max Heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }

    // Extrai os elementos um a um do heap
    for (let i = n - 1; i > 0; i--) {
        // Move a raiz atual (maior) para o fim
        let temp = arr;
        arr = arr[i];
        arr[i] = temp;
        // Chama o heapify na árvore reduzida
        heapify(arr, i, 0);
    }
    return arr;
}

function heapify(arr, n, i) {
    let maior = i; 
    let esq = 2 * i + 1; 
    let dir = 2 * i + 2; 

    if (esq < n && arr[esq].valor > arr[maior].valor) maior = esq;
    if (dir < n && arr[dir].valor > arr[maior].valor) maior = dir;

    if (maior !== i) {
        let temp = arr[i];
        arr[i] = arr[maior];
        arr[maior] = temp;
        heapify(arr, n, maior);
    }
}

// 2. TESTES DE DESEMPENHO E ESTABILIDADE


function testarDesempenho() {
    const tamanhos =;
    console.log("=== TESTE DE DESEMPENHO ===");

    for (let tam of tamanhos) {
        console.log(`\n--- Lista de ${tam} elementos ---`);
        let listaOriginal = Array.from({length: tam}, () => ({ valor: Math.floor(Math.random() * 10000) }));

        let listaM = [...listaOriginal];
        let listaQ = [...listaOriginal];
        let listaH = [...listaOriginal];

        const t0 = performance.now();
        mergeSort(listaM);
        const t1 = performance.now();
        console.log(`Merge Sort: ${(t1 - t0).toFixed(2)} ms`);

        const t2 = performance.now();
        quickSort(listaQ);
        const t3 = performance.now();
        console.log(`Quick Sort: ${(t3 - t2).toFixed(2)} ms`);

        const t4 = performance.now();
        heapSort(listaH);
        const t5 = performance.now();
        console.log(`Heap Sort: ${(t5 - t4).toFixed(2)} ms`);
    }
}

function testarEstabilidade() {
    console.log("\n=== TESTE DE ESTABILIDADE ===");
    // Temos dois números '5', um marcado como 'A' e outro como 'B'.
    // A ordem original é A primeiro, B depois.
    const listaTeste = [
        { valor: 8, id: 'X' },
        { valor: 5, id: 'A' },
        { valor: 2, id: 'Y' },
        { valor: 5, id: 'B' },
        { valor: 9, id: 'Z' }
    ];

    console.log("Lista Original:", listaTeste.map(i => `${i.valor}(${i.id})`).join(" -> "));

    const resultadoMerge = mergeSort([...listaTeste]);
    console.log("Merge Sort   :", resultadoMerge.map(i => `${i.valor}(${i.id})`).join(" -> "), "- (Manteve A antes de B? SIM = Estável)");

    // Nota: A nossa implementação do QuickSort acima com o array de "iguais" até tenta ser um pouco mais estável, 
    // mas a versão clássica in-place que o professor espera discutir é altamente instável. 
    // Vamos usar a versão clássica no teste para provar a instabilidade:
    
    function quickSortInstavel(arr, inicio = 0, fim = arr.length - 1) {
        if (inicio >= fim) return;
        let pivo = arr[Math.floor((inicio + fim) / 2)].valor;
        let i = inicio, j = fim;
        while (i <= j) {
            while (arr[i].valor < pivo) i++;
            while (arr[j].valor > pivo) j--;
            if (i <= j) {
                let temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
                i++; j--;
            }
        }
        quickSortInstavel(arr, inicio, j);
        quickSortInstavel(arr, i, fim);
        return arr;
    }

    const resultadoQuick = quickSortInstavel([...listaTeste]);
    console.log("Quick Sort   :", resultadoQuick.map(i => `${i.valor}(${i.id})`).join(" -> "), "- (Instável na versão In-Place)");
}

// Para veres a magia a acontecer, basta descomentar as linhas abaixo:
// testarDesempenho();
// testarEstabilidade();