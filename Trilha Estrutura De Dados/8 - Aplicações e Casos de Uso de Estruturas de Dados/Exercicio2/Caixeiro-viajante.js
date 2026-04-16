/*

  ANOTAÇÕES DE ESTUDO:
  1. Força Bruta (Brute Force):
  - Testa absolutamente todas as permutações possíveis de rotas[cite: 296].
  - Complexidade O(n!), o que significa que para 5 cidades testa 120 rotas, 
  mas para 10 cidades testaria mais de 3 milhões! É inviável para mapas grandes.
 
  2. Vizinho Mais Próximo (Nearest Neighbor):
  - Abordagem "Gulosa" (Greedy). O viajante escolhe sempre a cidade mais 
  próxima no momento.
  - É extremamente rápido, mas a rota final pode não ser a mais otimizada 
  de todas, servindo apenas como uma boa "aproximação".
 */


// FUNÇÕES AUXILIARES (Matriz de Distâncias)

// Cria uma matriz simétrica de distâncias aleatórias entre 'n' cidades
function gerarMatrizDistancias(n) {
    const matriz = Array.from({ length: n }, () => Array(n).fill(0));
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            const dist = Math.floor(Math.random() * 90) + 10; // Distância entre 10 e 100
            matriz[i][j] = dist;
            matriz[j][i] = dist;
        }
    }
    return matriz;
}

// PARTE 1: FORÇA BRUTA (Solução Exata)

function tspForcaBruta(matriz) {
    const n = matriz.length;
    const cidades = Array.from({ length: n - 1 }, (_, i) => i + 1); // Cidades de 1 a N-1 (0 é a origem)
    
    let menorCusto = Infinity;
    let melhorRota = [];

    // Função recursiva para gerar todas as permutações de rotas possíveis
    function permutar(arr, rotaAtual) {
        if (arr.length === 0) {
            // Calcula o custo da rota completa (começa em 0, passa pela rota, volta a 0)
            let custoAtual = matriz[rotaAtual];
            for (let i = 0; i < rotaAtual.length - 1; i++) {
                custoAtual += matriz[rotaAtual[i]][rotaAtual[i+1]];
            }
            custoAtual += matriz[rotaAtual[rotaAtual.length - 1]]; // Volta à origem

            if (custoAtual < menorCusto) {
                menorCusto = custoAtual;
                melhorRota = [0, ...rotaAtual, 0];
            }
            return;
        }

        for (let i = 0; i < arr.length; i++) {
            const copia = [...arr];
            const proximaCidade = copia.splice(i, 1);
            permutar(copia, [...rotaAtual, proximaCidade]);
        }
    }

    permutar(cidades, []);
    return { custo: menorCusto, rota: melhorRota };
}

// PARTE 2: VIZINHO MAIS PRÓXIMO (Heurística)

function tspVizinhoMaisProximo(matriz) {
    const n = matriz.length;
    const visitadas = new Array(n).fill(false);
    let cidadeAtual = 0; // Começamos na cidade 0
    visitadas = true;
    
    let custoTotal = 0;
    const rota =;

    // Precisamos visitar n-1 cidades restantes
    for (let passo = 1; passo < n; passo++) {
        let cidadeMaisProxima = -1;
        let menorDistancia = Infinity;

        // Procura a cidade não visitada mais próxima da atual
        for (let i = 0; i < n; i++) {
            if (!visitadas[i] && matriz[cidadeAtual][i] < menorDistancia) {
                menorDistancia = matriz[cidadeAtual][i];
                cidadeMaisProxima = i;
            }
        }

        // Vai para a cidade mais próxima encontrada
        visitadas[cidadeMaisProxima] = true;
        custoTotal += menorDistancia;
        rota.push(cidadeMaisProxima);
        cidadeAtual = cidadeMaisProxima;
    }

    // Regressa à cidade de origem
    custoTotal += matriz[cidadeAtual];
    rota.push(0);

    return { custo: custoTotal, rota: rota };
}


// ÁREA DE TESTES E COMPARAÇÕES

console.log("=== TESTE 1: 5 Cidades (Força Bruta vs Vizinho Mais Próximo) ===");
const matriz5 = gerarMatrizDistancias(5);
const t0_fb = performance.now();
const resForcaBruta5 = tspForcaBruta(matriz5);
const t1_fb = performance.now();

const t0_vmp = performance.now();
const resVizinho5 = tspVizinhoMaisProximo(matriz5);
const t1_vmp = performance.now();

console.log(`[Força Bruta] Rota: ${resForcaBruta5.rota.join(" -> ")} | Custo: ${resForcaBruta5.custo} | Tempo: ${(t1_fb - t0_fb).toFixed(2)} ms`);
console.log(`[Vizinho Próximo] Rota: ${resVizinho5.rota.join(" -> ")} | Custo: ${resVizinho5.custo} | Tempo: ${(t1_vmp - t0_vmp).toFixed(2)} ms`);


console.log("\n=== TESTE 2: 10 Cidades (Apenas Vizinho Mais Próximo) ===");
console.log("(Nota: Força Bruta para 10 cidades demoraria imenso tempo a calcular!)");
const matriz10 = gerarMatrizDistancias(10);
const t0_vmp10 = performance.now();
const resVizinho10 = tspVizinhoMaisProximo(matriz10);
const t1_vmp10 = performance.now();

console.log(`[Vizinho Próximo 10 Cidades] Rota: ${resVizinho10.rota.join(" -> ")} | Custo: ${resVizinho10.custo} | Tempo: ${(t1_vmp10 - t0_vmp10).toFixed(2)} ms`);