/*
 
    EXPLICAÇÃO DOS CONCEITOS (Anotações de estudo):
 
    * 1. Lista de Adjacência:
  Em vez de criar uma matriz gigante cheia de zeros, usamos um 
  dicionário (Map) onde cada vértice (nó) guarda apenas uma 
  lista dos seus vizinhos diretos. Isso economiza muita memória!
 
  2. Buscas (DFS e BFS):
  - BFS (Busca em Largura): Explora os vizinhos por "camadas", como 
  se fosse uma onda na água. Usa uma Fila (Queue) - o primeiro a 
  entrar é o primeiro a ser visitado. Ótimo para achar o caminho 
  mais curto em grafos sem peso.
  - DFS (Busca em Profundidade): Vai o mais fundo possível num 
  caminho antes de voltar (backtracking). Usa a pilha de chamadas 
  (recursão). Bom para explorar labirintos.
 
  3. Dijkstra (Caminho mais curto):
  Usado num grafo direcionado com pesos nas conexões. Ele vai +
  calculando a distância mínima do início até cada nó vizinho, 
  escolhendo sempre o caminho mais "barato" até chegar no destino final.
 */

class Grafo {
    // Quando criamos o grafo, decidimos se ele tem "mão dupla" ou é direcionado
    constructor(direcionado = false) {
        this.listaAdjacencia = new Map();
        this.direcionado = direcionado;
    }

    // Adiciona um ponto/vértice no mapa
    adicionarVertice(v) {
        if (!this.listaAdjacencia.has(v)) {
            this.listaAdjacencia.set(v, []);
        }
    }

    // Cria uma conexão (aresta) entre dois vértices
    // Já coloquei um "peso" padrão de 1 para podermos usar no Dijkstra depois
    adicionarAresta(origem, destino, peso = 1) {
        // Se os vértices não existirem, a gente cria na hora
        this.adicionarVertice(origem);
        this.adicionarVertice(destino);

        // Adiciona o destino na lista da origem
        this.listaAdjacencia.get(origem).push({ no: destino, peso: peso });

        // Se o grafo for de mão dupla, adiciona a volta também
        if (!this.direcionado) {
            this.listaAdjacencia.get(destino).push({ no: origem, peso: peso });
        }
    }

    // BUSCA EM PROFUNDIDADE (DFS)

    dfs(inicio) {
        const visitados = new Set(); // Guarda quem já visitamos para não andar em círculos
        const resultado = [];

        // Função recursiva interna para facilitar
        const explorar = (vertice) => {
            if (!vertice) return;

            visitados.add(vertice);
            resultado.push(vertice); // Anota a visita

            // Pega a lista de vizinhos e mergulha neles
            const vizinhos = this.listaAdjacencia.get(vertice);
            for (let vizinho of vizinhos) {
                if (!visitados.has(vizinho.no)) {
                    explorar(vizinho.no);
                }
            }
        };

        explorar(inicio);
        return resultado; // Devolve a ordem em que passamos pelos nós
    }

    // BUSCA EM LARGURA (BFS)
    bfs(inicio) {
        const visitados = new Set();
        const fila = [inicio]; // Fila controla quem é o próximo a ser visitado
        const resultado = [];

        visitados.add(inicio);

        while (fila.length > 0) {
            // Tira o primeiro da fila
            const verticeAtual = fila.shift();
            resultado.push(verticeAtual);

            // Olha para todos os vizinhos dele
            const vizinhos = this.listaAdjacencia.get(verticeAtual);
            for (let vizinho of vizinhos) {
                // Se ainda não visitou, põe na fila para visitar depois
                if (!visitados.has(vizinho.no)) {
                    visitados.add(vizinho.no);
                    fila.push(vizinho.no);
                }
            }
        }

        return resultado;
    }

    // DIJKSTRA (Caminho mais curto entre 2 nós)

    dijkstra(inicio, destino) {
        const distancias = new Map();
        const anteriores = new Map(); // Ajuda a reconstruir a rota no final
        const naoVisitados = new Set(this.listaAdjacencia.keys());

        // Começamos assumindo que a distância para tudo é "infinita"
        for (let vertice of this.listaAdjacencia.keys()) {
            distancias.set(vertice, Infinity);
            anteriores.set(vertice, null);
        }
        // Mas a distância do ponto de partida para ele mesmo é 0
        distancias.set(inicio, 0);

        while (naoVisitados.size > 0) {
            // 1. Achar o nó não visitado que tem a menor distância acumulada
            let noAtual = null;
            let menorDistancia = Infinity;

            for (let vertice of naoVisitados) {
                if (distancias.get(vertice) < menorDistancia) {
                    menorDistancia = distancias.get(vertice);
                    noAtual = vertice;
                }
            }

            // Se não tem como chegar em mais ninguém, ou se chegamos no destino, paramos
            if (noAtual === null || noAtual === destino) {
                break;
            }

            // Marca como visitado tirando da lista
            naoVisitados.delete(noAtual);

            // 2. Olha para os vizinhos e atualiza o "custo" da viagem
            const vizinhos = this.listaAdjacencia.get(noAtual);
            for (let vizinho of vizinhos) {
                if (naoVisitados.has(vizinho.no)) {
                    // Distância até aqui + peso da aresta até o vizinho
                    let novaDistancia = distancias.get(noAtual) + vizinho.peso;

                    // Se achou um atalho (caminho mais barato), atualiza!
                    if (novaDistancia < distancias.get(vizinho.no)) {
                        distancias.set(vizinho.no, novaDistancia);
                        anteriores.set(vizinho.no, noAtual); // Anota por onde viemos
                    }
                }
            }
        }

        // 3. Montar a resposta final (o trajeto exato)
        const caminho = [];
        let passo = destino;

        // Vai voltando de trás para frente usando o mapa de 'anteriores'
        while (passo !== null) {
            caminho.unshift(passo); // Coloca no começo do array para ficar na ordem certa
            passo = anteriores.get(passo);
        }

        // Se o caminho só tem o destino final, é porque era impossível chegar lá
        if (caminho.length === 1 && caminho[0] !== inicio) {
            return { caminho: [], distancia: Infinity };
        }

        return {
            caminho: caminho,
            distancia: distancias.get(destino)
        };
    }
}