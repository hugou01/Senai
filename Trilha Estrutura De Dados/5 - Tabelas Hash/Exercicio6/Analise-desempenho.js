/*
  RESPOSTA TEÓRICA (Anotações de estudo):
  Pergunta: Como o tamanho da tabela afeta o desempenho?
  Resposta: O tamanho da tabela afeta diretamente o número de colisões. 
  Se inserirmos 500 elementos numa tabela de tamanho 50, o Fator de Carga 
  será 10 (500/50), o que significa que cada posição terá, em média, 
  uma lista de 10 elementos. Isto faz com que as buscas e remoções se 
  tornem mais lentas (tendendo a O(n) dentro de cada lista). 
  Ao aumentarmos o tamanho para 250, o Fator de Carga cai para 2, 
  reduzindo drasticamente as colisões e tornando as operações de busca 
  e remoção muito mais rápidas, aproximando-se do tempo ideal O(1).
 */

// Classe simplificada para o teste usando Encadeamento
class TabelaHashTeste {
    constructor(tamanho) {
        this.tamanho = tamanho;
        this.tabela = new Array(tamanho);
    }

    hash(chave) {
        return chave % this.tamanho;
    }

    inserir(chave, valor) {
        const indice = this.hash(chave);
        if (!this.tabela[indice]) this.tabela[indice] = [];
        this.tabela[indice].push({ chave, valor });
    }

    buscar(chave) {
        const indice = this.hash(chave);
        if (this.tabela[indice]) {
            for (let i = 0; i < this.tabela[indice].length; i++) {
                if (this.tabela[indice][i].chave === chave) return true;
            }
        }
        return false;
    }

    remover(chave) {
        const indice = this.hash(chave);
        if (this.tabela[indice]) {
            for (let i = 0; i < this.tabela[indice].length; i++) {
                if (this.tabela[indice][i].chave === chave) {
                    this.tabela[indice].splice(i, 1);
                    return true;
                }
            }
        }
        return false;
    }
}

// Função para executar a simulação de desempenho
function analisarDesempenho() {
    const QTD_ELEMENTOS = 500;
    const tamanhos = [50, 100, 250];

    // Gerar 500 números aleatórios para usar como chaves
    const dadosTeste = [];
    for (let i = 0; i < QTD_ELEMENTOS; i++) {
        dadosTeste.push(Math.floor(Math.random() * 1000000));
    }

    console.log("=== INÍCIO DA ANÁLISE DE DESEMPENHO ===");

    // Testar para cada um dos tamanhos pedidos (50, 100, 250)
    for (let tamanho of tamanhos) {
        console.log(`\n--- Testando Tabela com Tamanho: ${tamanho} ---`);
        const tabela = new TabelaHashTeste(tamanho);

        // 1. Inserir os 500 elementos
        for (let chave of dadosTeste) {
            tabela.inserir(chave, "ValorQualquer");
        }

        // 2. Medir tempo de Busca
        const tempoInicioBusca = performance.now();
        for (let chave of dadosTeste) {
            tabela.buscar(chave);
        }
        const tempoFimBusca = performance.now();
        console.log(`Tempo total para 500 buscas: ${(tempoFimBusca - tempoInicioBusca).toFixed(3)} ms`);

        // 3. Medir tempo de Remoção
        const tempoInicioRemocao = performance.now();
        for (let chave of dadosTeste) {
            tabela.remover(chave);
        }
        const tempoFimRemocao = performance.now();
        console.log(`Tempo total para 500 remoções: ${(tempoFimRemocao - tempoInicioRemocao).toFixed(3)} ms`);
    }
}

// Para veres a magia a acontecer, basta descomentar a linha abaixo:
// analisarDesempenho();