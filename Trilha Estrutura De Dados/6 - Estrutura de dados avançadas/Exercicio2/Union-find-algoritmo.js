/*
 * ANOTAÇÕES DE ESTUDO:
  1. Algoritmo de Kruskal:
  - Objetivo: Ligar todos os pontos de um grafo gastando o mínimo possível (MST).
  - Como funciona: 
  a) Ordenamos todas as arestas (ligações) da mais barata para a mais cara.
  b) Vamos pegando na mais barata e usamos o Union-Find para ver se os pontos já 
  estão ligados. Se não estiverem, ligamos (Union) e guardamos a aresta.
  c) Se já estiverem ligados, ignoramos essa aresta (pois criaria um ciclo inútil).

  2. Deteção de Ciclos com Union-Find:
  - Se, ao percorrermos as arestas, encontrarmos dois vértices que JÁ TÊM o 
  mesmo pai (find(A) == find(B)), significa que acabámos de fechar um ciclo!
 */

// Classe Union-Find (Reaproveitada do Ex. 1 para o código funcionar sozinho)

class UnionFind {
    constructor(tamanho) {
        this.pai = Array.from({ length: tamanho }, (_, i) => i);
        this.rank = new Array(tamanho).fill(0);
    }
    find(i) {
        if (this.pai[i] === i) return i;
        this.pai[i] = this.find(this.pai[i]); // Compressão de caminho
        return this.pai[i];
    }
    union(i, j) {
        let raizI = this.find(i);
        let raizJ = this.find(j);
        if (raizI === raizJ) return false; // Já estão no mesmo conjunto (CICLO!)
        
        // União por rank
        if (this.rank[raizI] < this.rank[raizJ]) this.pai[raizI] = raizJ;
        else if (this.rank[raizI] > this.rank[raizJ]) this.pai[raizJ] = raizI;
        else {
            this.pai[raizJ] = raizI;
            this.rank[raizI]++;
        }
        return true;
    }
}

// PARTE 1: ALGORITMO DE KRUSKAL (Árvore Geradora Mínima)

function algoritmoKruskal(numVertices, arestas) {
    // 1. Ordenar as arestas pelo peso (do menor para o maior)
    // O formato de cada aresta é: [origem, destino, peso]
    arestas.sort((a, b) => a[2] - b[2]);

    const uf = new UnionFind(numVertices);
    const mst = []; // Vai guardar as arestas escolhidas
    let custoTotal = 0;

    // 2. Percorrer as arestas ordenadas
    for (let aresta of arestas) {
        const [origem, destino, peso] = aresta;

        // Se a união for bem-sucedida (ou seja, não formou ciclo)
        if (uf.union(origem, destino)) {
            mst.push(aresta);
            custoTotal += peso;
        }
    }

    console.log("=== RESULTADO DO ALGORITMO DE KRUSKAL ===");
    console.log("Arestas escolhidas para a Árvore Geradora Mínima:");
    mst.forEach(a => console.log(`Vértice ${a[0]} <-> Vértice ${a[1]} (Custo: ${a[2]})`));
    console.log(`Custo Total Mínimo: ${custoTotal}\n`);
    
    return mst;
}

// PARTE 2: DETEÇÃO DE CICLOS

function temCiclo(numVertices, arestas) {
    const uf = new UnionFind(numVertices);

    for (let aresta of arestas) {
        const [origem, destino] = aresta; // Aqui não precisamos do peso

        // A função union devolve 'false' se os dois nós já tiverem a mesma raiz
        if (!uf.union(origem, destino)) {
            console.log(`Aviso: Ciclo detetado ao tentar ligar ${origem} a ${destino}!`);
            return true;
        }
    }

    console.log("Nenhum ciclo foi detetado no grafo.");
    return false;
}

/*  (Simulação prática)
const totalVertices = 4; // Vértices numerados de 0 a 3

// Teste do Kruskal: [Origem, Destino, Peso]
const arestasComPeso = [
    [0, 1, 10],
    [0, 2, 6],
    [0, 3, 5],
    [1, 3, 15],
    [2, 3, 4]
];
algoritmoKruskal(totalVertices, arestasComPeso);

// Teste de Ciclos: [Origem, Destino]
const arestasSemCiclo = [[0, 1], [1, 2]];
const arestasComCiclo = [[0, 1], [1, 2], [2, 0]]; // 2 liga de volta a 0, fechando o triângulo

console.log("=== TESTE DE CICLOS ===");
temCiclo(3, arestasSemCiclo);
temCiclo(3, arestasComCiclo);
*/