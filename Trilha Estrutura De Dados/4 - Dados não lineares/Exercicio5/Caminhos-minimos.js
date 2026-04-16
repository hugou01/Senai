/*
  EXERCÍCIO 5: Caminhos Mínimos (Dijkstra e Floyd-Warshall)

 
  ANOTAÇÕES DE ESTUDO:
  * 1. Algoritmo de Dijkstra (Caminho de um vértice para todos os outros):
  A ideia aqui é pegar num nó de partida e ir calculando o "custo" 
  para chegar a todos os outros nós do grafo. Sempre que encontramos 
  um atalho (um caminho com peso menor), atualizamos a nossa tabela 
  de distâncias. É excelente para GPS, mas só funciona se não houver 
  pesos negativos nas estradas (arestas).
 
  2. Algoritmo de Floyd-Warshall (Caminhos entre todos os pares):
  Enquanto o Dijkstra foca-se num único ponto de partida, o 
  Floyd-Warshall descobre as distâncias mais curtas de TODOS para TODOS.
  Ele funciona com base numa matriz de adjacência. A lógica genial 
  por trás dele é: "Será que ir do ponto A ao ponto B é mais rápido 
  se eu fizer uma escala no ponto C?". Ele testa isto para todas as 
  combinações possíveis usando 3 loops (ciclos) aninhados (k, i, j).
 */


// 1. DIJKSTRA (Um para Todos)

// Nota: Esta função recebe um grafo em formato de lista de adjacência
// e devolve um objeto com as distâncias mínimas do nó inicial para o resto.

function dijkstraParaTodos(grafoListaAdjacencia, inicio) {
    const distancias = {};
    const visitados = new Set();
    const vertices = Object.keys(grafoListaAdjacencia);

    // Começamos por definir a distância para todos os pontos como Infinita,
    // exceto para o ponto de partida, que é 0.
    vertices.forEach(v => {
        distancias[v] = Infinity;
    });
    distancias[inicio] = 0;

    while (true) {
        let noAtual = null;
        let menorDistancia = Infinity;

        // Procura o nó não visitado que está mais próximo
        vertices.forEach(v => {
            if (!visitados.has(v) && distancias[v] < menorDistancia) {
                menorDistancia = distancias[v];
                noAtual = v;
            }
        });

        // Se já não houver nós alcançáveis para visitar, paramos o ciclo
        if (noAtual === null) break;

        // Marca o nó atual como visitado para não voltarmos aqui
        visitados.add(noAtual);

        // Analisa os vizinhos do nó atual
        const vizinhos = grafoListaAdjacencia[noAtual] || [];
        for (let vizinho of vizinhos) {
            const { no, peso } = vizinho;
            
            if (!visitados.has(no)) {
                // Calcula a distância acumulada até ao vizinho
                const novaDistancia = distancias[noAtual] + peso;
                
                // Se encontrámos um caminho mais rápido, atualizamos!
                if (novaDistancia < distancias[no]) {
                    distancias[no] = novaDistancia;
                }
            }
        }
    }

    return distancias; // Devolve a tabela com as distâncias finais
}


// 2. FLOYD-WARSHALL (Todos para Todos)

// Nota: Esta função recebe uma Matriz de Adjacência.
// Onde não houver ligação direta, o valor deve ser Infinity.
// A diagonal principal (A para A, B para B) deve ser sempre 0.

function floydWarshall(matriz) {
    const numVertices = matriz.length;
    
    // Criamos uma cópia da matriz original para guardar os resultados,
    // assim não estragamos os dados iniciais.
    let dist = [];
    for (let i = 0; i < numVertices; i++) {
        dist[i] = [...matriz[i]];
    }

    // A magia da Programação Dinâmica:
    // k = nó intermediário (a nossa "escala")
    // i = nó de origem
    // j = nó de destino
    for (let k = 0; k < numVertices; k++) {
        for (let i = 0; i < numVertices; i++) {
            for (let j = 0; j < numVertices; j++) {
                
                // Se o caminho passando por 'k' for válido e for mais curto
                // do que o caminho que já conhecíamos de 'i' para 'j', atualizamos.
                if (dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                }
                
            }
        }
    }

    return dist; // Devolve a matriz final com todas as distâncias mais curtas
}