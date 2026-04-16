/*
 * ANOTAÇÕES DE ESTUDO:
 * - O Encadeamento resolve colisões guardando uma lista dentro de 
 * cada posição da tabela.
 * - Em JavaScript, usamos arrays simples [] para representar estas listas.
 * - Cada elemento da lista será um par [chave, valor].
 */

class TabelaHashEncadeamento {
    constructor(tamanho = 10) {
        this.tamanho = tamanho;
        // Cria a tabela vazia com o tamanho especificado
        this.tabela = new Array(tamanho);
    }

    // Função de Hash (usando a soma ASCII para aceitar palavras)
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
        const indice = this.hash(chave);

        // Se a "gaveta" ainda estiver vazia, criamos uma lista (array)
        if (!this.tabela[indice]) {
            this.tabela[indice] = [];
        }

        // Antes de adicionar, verificamos se a chave já existe lá dentro.
        // Se existir, apenas atualizamos o valor.
        for (let i = 0; i < this.tabela[indice].length; i++) {
            if (this.tabela[indice][i][0] === chave) {
                this.tabela[indice][i][1] = valor;
                return; // Sai da função
            }
        }

        // Se não existir, adicionamos o novo par [chave, valor] ao final da lista
        this.tabela[indice].push([chave, valor]);
    }

    // 2. BUSCAR ELEMENTO 
    buscar(chave) {
        const indice = this.hash(chave);

        // Se a gaveta estiver vazia, a chave com certeza não está cá
        if (!this.tabela[indice]) {
            return null;
        }

        // Percorre a lista que está dentro da gaveta à procura da chave
        for (let i = 0; i < this.tabela[indice].length; i++) {
            if (this.tabela[indice][i][0] === chave) {
                return this.tabela[indice][i][1]; // Devolve o valor associado
            }
        }

        // Se percorreu a lista toda e não encontrou
        return null;
    }

    // --- 3. REMOVER ELEMENTO ---
    remover(chave) {
        const indice = this.hash(chave);

        if (!this.tabela[indice]) {
            return false; // Não há nada para remover
        }

        // Percorre a lista à procura da chave
        for (let i = 0; i < this.tabela[indice].length; i++) {
            if (this.tabela[indice][i][0] === chave) {
                // Remove 1 elemento na posição 'i' usando o método splice()
                this.tabela[indice].splice(i, 1);
                return true; // Removido com sucesso
            }
        }

        return false; // A chave não foi encontrada na lista
    }
}