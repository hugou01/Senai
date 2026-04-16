/*
  ANOTAÇÕES DE ESTUDO:
  - Conjuntos disjuntos (Union-Find) permitem gerir uma coleção de 
  conjuntos não sobrepostos e descobrir rapidamente se dois 
  elementos pertencem ao mesmo grupo[cite: 326].
  - Usamos duas otimizações essenciais:
  1. Path Compression (Compressão de Caminho): Durante a busca, 
  ligamos os nós diretamente à raiz. Acelera as buscas futuras.
  2. Union by Rank (União por Rank/Tamanho): Ao juntar dois grupos, 
  anexamos sempre a árvore menor (mais rasa) na árvore maior.
 */

class UnionFind {
    constructor(tamanho) {
        // Inicialmente, cada elemento está sozinho no seu próprio grupo (é pai de si mesmo)
        this.pai = new Array(tamanho);
        // O rank (profundidade) começa em 0 para todas as árvores
        this.rank = new Array(tamanho).fill(0);

        for (let i = 0; i < tamanho; i++) {
            this.pai[i] = i;
        }
    }

    // OPERAÇÃO FIND (Com Compressão de Caminho)
    find(i) {
        // Se o elemento é pai de si mesmo, encontrámos a raiz do conjunto [cite: 335]
        if (this.pai[i] === i) {
            return i;
        }
        // O truque da Compressão de Caminho:
        // Ao voltar da recursão, atualiza o pai deste nó para a raiz diretamente 
        this.pai[i] = this.find(this.pai[i]);
        return this.pai[i];
    }

    //  OPERAÇÃO UNION (Com União por Rank)
    union(i, j) {
        let raizI = this.find(i);
        let raizJ = this.find(j);

        // Se já têm a mesma raiz, já pertencem ao mesmo conjunto (já estavam unidos)
        if (raizI === raizJ) return false;

        // O truque do Union by Rank:
        // Pendura a árvore menor na raiz da árvore maior 
        if (this.rank[raizI] < this.rank[raizJ]) {
            this.pai[raizI] = raizJ;
        } else if (this.rank[raizI] > this.rank[raizJ]) {
            this.pai[raizJ] = raizI;
        } else {
            // Se empatar no tamanho, escolhe um para ser a nova raiz e aumenta o rank dele
            this.pai[raizJ] = raizI;
            this.rank[raizI]++;
        }
        return true; // União realizada com sucesso
    }
}

// TESTE: Identificar Componentes Conectados num Grafo Não Direcionado 

// Vamos simular um grafo com 6 vértices (0 a 5)
// e as seguintes conexões (arestas): (0 liga a 1), (1 liga a 2) e (3 liga a 4)
// O vértice 5 não tem ligações
// Resultado esperado: 3 grupos distintos -> {0,1,2}, {3,4} e {5}

function testarComponentesConectados() {
    const numVertices = 6;
    const arestas = [
        [0, 1],
        [1, 2],
        [3, 4]
    ];

    const uf = new UnionFind(numVertices);

    // 1. Para cada aresta no grafo, usamos o "Union" para juntar os vértices
    for (let aresta of arestas) {
        uf.union(aresta[0], aresta[1]);
    }

    // 2. Para descobrir quantos "componentes" (ilhas) existem, 
    // basta contar quantas raízes únicas sobraram (nós que continuam pais de si mesmos)
    let componentes = 0;
    let grupos = {}; // Apenas para podermos ver quem ficou com quem

    for (let i = 0; i < numVertices; i++) {
        let raiz = uf.find(i);
        
        // Se ele é a própria raiz, é o líder de um componente
        if (uf.pai[i] === i) {
            componentes++;
        }
        
        // Agrupar visualmente para o log
        if (!grupos[raiz]) grupos[raiz] = [];
        grupos[raiz].push(i);
    }

    console.log(`Total de componentes conectados encontrados: ${componentes}`);
    console.log("Visualização dos grupos (Líder -> [Membros]):", grupos);
}

// Descomenta a linha abaixo para executar o teste:
// testarComponentesConectados();