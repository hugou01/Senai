
class MaxHeap {
    constructor() {
        // O heap é guardado num vetor (array) simples
        this.heap = [];
    }

    // FUNÇÕES DE AJUDA PARA MATEMÁTICA DOS ÍNDICES 

    // Pega o índice do pai
    pai(i) { return Math.floor((i - 1) / 2); }
    // Pega o índice do filho da esquerda
    filhoEsq(i) { return 2 * i + 1; }
    // Pega o índice do filho da direita
    filhoDir(i) { return 2 * i + 2; }

    // Troca dois elementos de lugar no vetor
    trocar(i, j) {
        let temp = this.heap[i];
        this.heap[i] = this.heap[j];
        this.heap[j] = temp;
    }

    // 1 INSERIR NOVO ELEMENTO
    inserir(valor) {
        // Coloca o valor novo no final do vetor
        this.heap.push(valor);
        // Arruma o heap empurrando esse valor novo para cima
        this.heapifyUp(this.heap.length - 1);
    }

    // Função que empurra um valor para cima até encontrar o lugar certo
    heapifyUp(i) {
        // Enquanto não chegar à raiz e o valor for MAIOR que o pai dele...
        while (i > 0 && this.heap[i] > this.heap[this.pai(i)]) {
            // Troca com o pai
            this.trocar(i, this.pai(i));
            // Agora o 'i' passa a ser a posição onde o pai estava
            i = this.pai(i);
        }
    }

    // --- 2. REMOVER O MAIOR ELEMENTO ---
    removerMaior() {
        // Se o heap estiver vazio, não faz nada
        if (this.heap.length === 0) return null;
        
        // Se só tiver um elemento, tira ele e pronto
        if (this.heap.length === 1) return this.heap.pop();

        // O maior está sempre no topo (índice 0)
        let maior = this.heap[0];

        // Pega o último elemento do heap e coloca no topo
        this.heap[0] = this.heap.pop();

        // Agora o topo tá errado (tem um número pequeno lá). 
        // Vamos empurrá-lo para baixo
        this.heapifyDown(0);

        return maior; // Devolve o maior número que removemos
    }

    // Função que empurra um valor para baixo até o heap ficar certo
    heapifyDown(i) {
        let maiorIndex = i; // Começa achando que o pai é o maior
        let esq = this.filhoEsq(i);
        let dir = this.filhoDir(i);

        // Se o filho da esquerda existir e for maior que o pai, ele é o novo maior
        if (esq < this.heap.length && this.heap[esq] > this.heap[maiorIndex]) {
            maiorIndex = esq;
        }

        // Se o filho da direita existir e for maior que o "maior atual", ele ganha
        if (dir < this.heap.length && this.heap[dir] > this.heap[maiorIndex]) {
            maiorIndex = dir;
        }

        // Se o maior já não for o pai (ou seja, um dos filhos ganhou)
        if (maiorIndex !== i) {
            // Troca o pai com o filho maior
            this.trocar(i, maiorIndex);
            // Continua empurrando para baixo recursivamente
            this.heapifyDown(maiorIndex);
        }
    }
}
// FILA DE PRIORIDADES:
// Uma fila de prioridades onde o maior valor tem sempre prioridade máxima
// é basicamente a mesma coisa que um Max-Heap! Então a gente só reaproveita.

class FilaDePrioridade {
    constructor() {
        // Usa o MaxHeap que criámos ali em cima
        this.maxHeap = new MaxHeap();
    }

    // Entra na fila (quem tem o número maior vai furar a fila e ir pro começo)
    enfileirar(valor) {
        this.maxHeap.inserir(valor);
    }

    // Atende o próximo da fila (que será sempre o que tem a maior prioridade/valor)
    desenfileirar() {
        return this.maxHeap.removerMaior();
    }

    // Só espreita quem é o próximo a ser atendido, sem tirar da fila
    espiarProximo() {
        if (this.maxHeap.heap.length === 0) return null;
        return this.maxHeap.heap[0]; // O maior está sempre no índice 0
    }
}