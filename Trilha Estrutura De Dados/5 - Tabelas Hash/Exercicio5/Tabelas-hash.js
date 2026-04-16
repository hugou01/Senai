/*

  ANOTAÇÕES DE ESTUDO:
  - Um Dicionário é o exemplo clássico do uso de uma Tabela Hash!
  - A palavra (texto) funciona como a nossa "chave" e o seu 
  significado funciona como o "valor".
  - Usamos o Encadeamento (Chaining): Se duas palavras diferentes 
  gerarem o mesmo número de índice (colisão), guardamos ambas 
  numa lista dentro dessa mesma "gaveta", garantindo que nenhuma 
  palavra se perde ou é apagada por engano.
 */

class Dicionario {
    constructor(tamanho = 50) {
        this.tamanho = tamanho;
        this.tabela = new Array(tamanho);
    }

    // Função Hash para converter a palavra num índice numérico
    hash(palavra) {
        let somaAscii = 0;
        // Convertemos para minúsculas para evitar que "Gato" e "gato" gerem índices diferentes
        let palavraFormatada = palavra.toLowerCase();
        
        for (let i = 0; i < palavraFormatada.length; i++) {
            somaAscii += palavraFormatada.charCodeAt(i);
        }
        return somaAscii % this.tamanho;
    }

    // 1. ARMAZENAR PALAVRA E SIGNIFICADO
    adicionarPalavra(palavra, significado) {
        const indice = this.hash(palavra);

        // Se a gaveta estiver vazia, cria uma lista (início do encadeamento)
        if (!this.tabela[indice]) {
            this.tabela[indice] = [];
        }

        // Verifica se a palavra já existe na lista. Se sim, apenas atualiza o significado.
        for (let i = 0; i < this.tabela[indice].length; i++) {
            if (this.tabela[indice][i].palavra.toLowerCase() === palavra.toLowerCase()) {
                this.tabela[indice][i].significado = significado;
                return;
            }
        }

        // Se a palavra for nova, adiciona-a ao final da lista
        this.tabela[indice].push({ palavra: palavra, significado: significado });
    }

    // 2. RECUPERAR / BUSCAR (Com tratamento para palavras inexistentes) 
    buscarPalavra(palavra) {
        const indice = this.hash(palavra);

        // Se houver alguma coisa nesta gaveta, vamos procurar na lista
        if (this.tabela[indice]) {
            for (let i = 0; i < this.tabela[indice].length; i++) {
                if (this.tabela[indice][i].palavra.toLowerCase() === palavra.toLowerCase()) {
                    return `Significado de ${palavra}: ${this.tabela[indice][i].significado}`;
                }
            }
        }

        // Se a gaveta estiver vazia ou percorrermos a lista toda e não a encontrarmos:
        return `Aviso: A palavra '${palavra}' não foi encontrada no dicionário.`;
    }

    // 3. REMOVER PALAVRA
    removerPalavra(palavra) {
        const indice = this.hash(palavra);

        // Procura a palavra na lista daquela gaveta
        if (this.tabela[indice]) {
            for (let i = 0; i < this.tabela[indice].length; i++) {
                if (this.tabela[indice][i].palavra.toLowerCase() === palavra.toLowerCase()) {
                    // Remove 1 elemento na posição 'i'
                    this.tabela[indice].splice(i, 1);
                    return `Sucesso: A palavra '${palavra}' foi removida do dicionário.`;
                }
            }
        }

        return `Erro: Não é possível remover '${palavra}', pois ela não existe no dicionário.`;
    }
}
/*
const meuDicionario = new Dicionario();

// Inserindo palavras
meuDicionario.adicionarPalavra("Algoritmo", "Conjunto de regras para resolver um problema.");
meuDicionario.adicionarPalavra("Bug", "Falha ou erro no código de um programa.");

// Buscando
console.log(meuDicionario.buscarPalavra("Algoritmo"));
console.log(meuDicionario.buscarPalavra("Internet")); // Vai dar o aviso de não encontrada

// Removendo
console.log(meuDicionario.removerPalavra("Bug"));
console.log(meuDicionario.buscarPalavra("Bug")); // Agora vai dizer que não foi encontrada
*/