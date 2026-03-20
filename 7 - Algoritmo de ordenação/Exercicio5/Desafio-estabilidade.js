/*

  ANOTAÇÕES DE ESTUDO:
  - Estabilidade significa manter a ordem original de elementos que 
  têm o mesmo valor. 
  - O Heap Sort e o Selection Sort clássicos são instáveis.
  - Para o Heap Sort: Resolvemos isso guardando a posição original 
  de cada elemento. Em caso de empate no valor, o índice de origem desempata.
  - Para o Selection Sort: Resolvemos isso trocando o "Swap" (troca direta) 
  por um "Shift" (deslizamento dos elementos para a direita), inserindo o 
 * menor elemento na posição correta sem atropelar os outros.
 */


// 1. HEAP SORT ESTÁVEL (Truque do Índice)

function heapSortEstavel(arr) {
    let n = arr.length;

    // Passo 1: "Marcar" os elementos com o seu índice original
    let arrMarcado = arr.map((item, index) => ({
        valor: item.valor,
        id: item.id, // Apenas para visualizarmos no teste
        indiceOriginal: index
    }));

    // Constrói o Max Heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapifyEstavel(arrMarcado, n, i);
    }

    // Extrai os elementos
    for (let i = n - 1; i > 0; i--) {
        let temp = arrMarcado;
        arrMarcado = arrMarcado[i];
        arrMarcado[i] = temp;
        heapifyEstavel(arrMarcado, i, 0);
    }

    // Devolve o array limpo, agora ordenado e estável
    return arrMarcado;
}

function heapifyEstavel(arr, n, i) {
    let maior = i;
    let esq = 2 * i + 1;
    let dir = 2 * i + 2;

    // A nossa nova regra de comparação:
    // 1. Se o valor for maior, ganha.
    // 2. Se o valor for IGUAL, ganha aquele que tinha o MAIOR índice original 
    // (para que seja atirado para o fim do array primeiro, ficando na ordem certa!)
    
    if (esq < n) {
        if (arr[esq].valor > arr[maior].valor || 
           (arr[esq].valor === arr[maior].valor && arr[esq].indiceOriginal > arr[maior].indiceOriginal)) {
            maior = esq;
        }
    }

    if (dir < n) {
        if (arr[dir].valor > arr[maior].valor || 
           (arr[dir].valor === arr[maior].valor && arr[dir].indiceOriginal > arr[maior].indiceOriginal)) {
            maior = dir;
        }
    }

    if (maior !== i) {
        let temp = arr[i];
        arr[i] = arr[maior];
        arr[maior] = temp;
        heapifyEstavel(arr, n, maior);
    }
}


// 2. SELECTION SORT ESTÁVEL (Truque do Deslizamento/Shift)

function selectionSortEstavel(arr) {
    let n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;

        // Encontra o menor elemento
        for (let j = i + 1; j < n; j++) {
            if (arr[j].valor < arr[minIndex].valor) {
                minIndex = j;
            }
        }

        // Em vez de FAZER SWAP (o que causa instabilidade), fazemos SHIFT
        // Guardamos o menor elemento encontrado
        let menorElemento = arr[minIndex];

        // Empurramos todos os elementos uma posição para a direita
        while (minIndex > i) {
            arr[minIndex] = arr[minIndex - 1];
            minIndex--;
        }

        // Colocamos o menor elemento na sua nova "casa"
        arr[i] = menorElemento;
    }

    return arr;
}

// ÁREA DE TESTES (Prova de Estabilidade)

function provarEstabilidade() {
    console.log("=== PROVA DE ESTABILIDADE ===");
    
    // O grande teste: Dois '5'. O 5(A) tem de vir SEMPRE antes do 5(B)!
    const listaOriginal = [
        { valor: 8, id: 'X' },
        { valor: 5, id: 'A' },
        { valor: 2, id: 'Y' },
        { valor: 5, id: 'B' },
        { valor: 9, id: 'Z' }
    ];

    console.log("Lista Original     :", listaOriginal.map(i => `${i.valor}(${i.id})`).join(" -> "));

    const copiaHeap = [...listaOriginal];
    const resultadoHeap = heapSortEstavel(copiaHeap);
    console.log("Heap Sort Estável  :", resultadoHeap.map(i => `${i.valor}(${i.id})`).join(" -> "));

    const copiaSelection = [...listaOriginal];
    const resultadoSelection = selectionSortEstavel(copiaSelection);
    console.log("Selection Estável  :", resultadoSelection.map(i => `${i.valor}(${i.id})`).join(" -> "));
}

// Descomenta a linha abaixo para ver a magia acontecer!
// provarEstabilidade();