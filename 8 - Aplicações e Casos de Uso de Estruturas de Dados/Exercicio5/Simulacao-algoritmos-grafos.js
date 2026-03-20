/*
  ANOTAÇÕES DE ESTUDO:

  - Lista de Adjacência: Em vez de uma matriz gigante cheia de zeros, 
  usamos um Dicionário (Map) onde a chave é o Utilizador e o valor é 
  um Array com os seus amigos diretos. Poupa imensa memória!
  * - Busca em Largura (BFS): Utiliza uma Fila (Queue) para explorar os 
  vizinhos nível a nível. É o algoritmo padrão para encontrar o caminho 
  mais curto (menor número de "saltos" ou graus de separação) num grafo 
  sem pesos nas arestas.
 */

class RedeSocial {
    constructor() {
        // O Map vai guardar 'NomeDoUsuario' -> ['Amigo1', 'Amigo2', ...]
        this.listaAdjacencia = new Map();
    }

    // Adiciona um novo utilizador à rede (Vértice)
    adicionarUsuario(nome) {
        if (!this.listaAdjacencia.has(nome)) {
            this.listaAdjacencia.set(nome, []);
            console.log(`[Rede] Utilizador '${nome}' registado com sucesso.`);
        }
    }

    // Cria uma amizade entre dois utilizadores (Aresta Não-Direcionada)
    adicionarAmizade(usuario1, usuario2) {
        if (this.listaAdjacencia.has(usuario1) && this.listaAdjacencia.has(usuario2)) {
            // Como é não-direcionado, adicionamos de ambos os lados
            this.listaAdjacencia.get(usuario1).push(usuario2);
            this.listaAdjacencia.get(usuario2).push(usuario1);
            console.log(`[Rede] ${usuario1} e ${usuario2} agora são amigos!`);
        } else {
            console.log(`[Erro] Um ou ambos os utilizadores não existem.`);
        }
    }

    // Algoritmo BFS para encontrar a menor distância (Graus de Separação)
    encontrarMenorDistancia(origem, destino) {
        if (!this.listaAdjacencia.has(origem) || !this.listaAdjacencia.has(destino)) {
            return "Utilizadores não encontrados na rede.";
        }

        if (origem === destino) return 0; // A distância para a própria pessoa é 0

        // A fila vai guardar arrays no formato: [NomeDoUsuario, DistanciaAteEle]
        let fila = [[origem, 0]];
        
        // Um Set (conjunto) para guardar quem já visitámos, para não andarmos em círculos
        let visitados = new Set();
        visitados.add(origem);

        while (fila.length > 0) {
            // Tira o primeiro elemento da fila
            let [usuarioAtual, distancia] = fila.shift();

            // Pega na lista de amigos deste utilizador
            let amigos = this.listaAdjacencia.get(usuarioAtual);

            for (let amigo of amigos) {
                // Se o amigo for o destino que procuramos, encontrámos o caminho mais curto!
                if (amigo === destino) {
                    return distancia + 1;
                }

                // Se ainda não visitámos este amigo, adicionamo-lo à fila para explorar depois
                if (!visitados.has(amigo)) {
                    visitados.add(amigo);
                    fila.push([amigo, distancia + 1]);
                }
            }
        }

        // Se a fila esvaziou e não encontrámos, é porque não há ligação possível entre eles
        return -1; 
    }
}


// ÁREA DE TESTES E SIMULAÇÃO


console.log("=== INICIANDO SIMULAÇÃO DE REDE SOCIAL ===\n");