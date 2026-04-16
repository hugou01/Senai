/*
 
  ANOTAÇÕES DE ESTUDO:
  - Ao contrário do Encadeamento, aqui não usamos listas. Tudo fica 
  guardado diretamente no vetor principal da tabela.
  - Probing Linear (Sondagem Linear): Se o índice calculado já estiver 
  ocupado, olhamos para a próxima gaveta (índice + 1). Se chegar ao fim 
  da tabela, damos a volta para o índice 0.
 
  RESPOSTA TEÓRICA (Comportamento com a tabela quase cheia):
  À medida que inserimos mais elementos e a tabela se aproxima da sua 
  capacidade máxima, ocorre um problema chamado "Agrupamento Primário" 
  (Primary Clustering). Formam-se blocos longos de gavetas ocupadas seguidas. 
  Isto faz com que o desempenho degrade bastante: as buscas e inserções 
  passam a demorar muito mais (passando de O(1) para O(n) no pior caso), 
  pois o programa tem de verificar muitas gavetas uma a uma até encontrar 
  o que precisa ou um espaço vazio. Se a tabela encher completamente, o 
  loop ficaria infinito se não programarmos uma travagem de segurança.
 */

class TabelaHashProbingLinear {
    constructor(tamanho = 10) {
        this.tamanho = tamanho;
        // Preenchemos a tabela com 'null' para saber que as gavetas estão vazias
        this.tabela = new Array(tamanho).fill(null);
        this.quantidade = 0; // Controla quantos elementos já estão lá dentro
    }

    hash(chave) {
        let somaAscii = 0;
        let chaveStr = chave.toString();
        for (let i = 0; i < chaveStr.length; i++) {
            somaAscii += chaveStr.charCodeAt(i);
        }
        return somaAscii % this.tamanho;
    }

    // 1. INSERIR ELEMENTO 
    inserir(chave, valor) {
        // Prevenção de segurança: impede loop infinito se a tabela estiver cheia
        if (this.quantidade >= this.tamanho) {
            console.log("Erro: A tabela Hash está cheia!");
            return false;
        }

        let indiceInicial = this.hash(chave);
        let indice = indiceInicial;

        // Probing Linear: avança enquanto a gaveta não for nula e não for a nossa chave
        while (this.tabela[indice] !== null && this.tabela[indice].chave !== chave) {
            indice = (indice + 1) % this.tamanho; // O % garante que damos a volta se chegar ao fim
        }

        // Se encontrou uma gaveta vazia nova, aumenta o contador
        if (this.tabela[indice] === null) {
            this.quantidade++;
        }

        // Guarda o objeto (chave e valor) na gaveta encontrada
        this.tabela[indice] = { chave: chave, valor: valor };
        return true;
    }

    // 2. BUSCAR ELEMENTO
    buscar(chave) {
        let indiceInicial = this.hash(chave);
        let indice = indiceInicial;

        // Vai procurando enquanto houver gavetas ocupadas
        while (this.tabela[indice] !== null) {
            if (this.tabela[indice].chave === chave) {
                return this.tabela[indice].valor; // Encontrou!
            }
            
            indice = (indice + 1) % this.tamanho; // Procura na próxima gaveta
            
            // Se demos uma volta completa e regressámos ao início, significa que não existe
            if (indice === indiceInicial) break;
        }

        return null; // Não encontrou a chave
    }

    // 3. REMOVER ELEMENTO 
    remover(chave) {
        let indiceInicial = this.hash(chave);
        let indice = indiceInicial;

        while (this.tabela[indice] !== null) {
            if (this.tabela[indice].chave === chave) {
                // Remove o elemento definindo a gaveta novamente como null
                this.tabela[indice] = null; 
                this.quantidade--;
                return true;
            }
            indice = (indice + 1) % this.tamanho;
            
            if (indice === indiceInicial) break;
        }

        return false;
    }
}