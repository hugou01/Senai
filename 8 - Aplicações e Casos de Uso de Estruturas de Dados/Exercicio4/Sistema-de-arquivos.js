/*
  ANOTAÇÕES DE ESTUDO:
  - Porque usar Árvore B+ num Sistema de Ficheiros? 
  Num disco rígido com milhões de ficheiros, não podemos ler um a um. 
  A Árvore B+ guarda os nomes dos ficheiros em ordem alfabética. 
  Os nós internos funcionam como "placas de trânsito" (ex: "Ficheiros 
  de A a M vão por aqui").
  - As folhas contêm os Metadados do ficheiro (tamanho, data de criação, 
  e o setor físico no disco onde o ficheiro realmente está).
  - Desempenho: A inserção e remoção têm um ligeiro custo extra para 
  manter a árvore equilibrada (fazer os splits/divisões), mas a busca 
  torna-se incrivelmente rápida (O(log n)), o que compensa totalmente!
 */


// ESTRUTURAS BÁSICAS DA ÁRVORE B+

class Ficheiro {
    constructor(nome, conteudo) {
        this.nome = nome;
        this.conteudo = conteudo;
        this.tamanho = conteudo.length + " bytes";
        this.dataCriacao = new Date().toLocaleTimeString();
    }
}

class NoArvoreBMais {
    constructor(folha = true) {
        this.chaves = [];   // Nomes dos ficheiros
        this.valores = [];  // Objetos Ficheiro (só usado se for folha)
        this.filhos = [];   // Links para outros nós
        this.folha = folha;
        this.proximo = null; // Link para a próxima folha
    }
}

// Implementação simplificada para o Estudo de Caso
class SistemaArquivosBPlus {
    constructor(ordem = 3) {
        this.ordem = ordem;
        this.raiz = new NoArvoreBMais(true);
    }

    // INSERIR FICHEIRO
    inserir(nome, conteudo) {
        let ficheiro = new Ficheiro(nome, conteudo);
        let raizAtual = this.raiz;

        // Se a raiz está cheia, divide
        if (raizAtual.chaves.length === (2 * this.ordem) - 1) {
            let novaRaiz = new NoArvoreBMais(false);
            this.raiz = novaRaiz;
            novaRaiz.filhos.push(raizAtual);
            this._dividirFilho(novaRaiz, 0, raizAtual);
            this._inserirNaoCheio(novaRaiz, ficheiro);
        } else {
            this._inserirNaoCheio(raizAtual, ficheiro);
        }
    }

    _inserirNaoCheio(no, ficheiro) {
        let i = no.chaves.length - 1;

        if (no.folha) {
            // Encontra a posição certa alfabeticamente
            while (i >= 0 && ficheiro.nome.localeCompare(no.chaves[i]) < 0) {
                i--;
            }
            no.chaves.splice(i + 1, 0, ficheiro.nome);
            no.valores.splice(i + 1, 0, ficheiro);
        } else {
            while (i >= 0 && ficheiro.nome.localeCompare(no.chaves[i]) < 0) {
                i--;
            }
            i++;
            if (no.filhos[i].chaves.length === (2 * this.ordem) - 1) {
                this._dividirFilho(no, i, no.filhos[i]);
                if (ficheiro.nome.localeCompare(no.chaves[i]) > 0) i++;
            }
            this._inserirNaoCheio(no.filhos[i], ficheiro);
        }
    }

    _dividirFilho(pai, indice, filhoCheio) {
        let novoNo = new NoArvoreBMais(filhoCheio.folha);
        let meio = Math.floor(filhoCheio.chaves.length / 2);

        if (filhoCheio.folha) {
            let chaveQueSobe = filhoCheio.chaves[meio];
            novoNo.chaves = filhoCheio.chaves.splice(meio);
            novoNo.valores = filhoCheio.valores.splice(meio);
            
            novoNo.proximo = filhoCheio.proximo;
            filhoCheio.proximo = novoNo;

            pai.chaves.splice(indice, 0, chaveQueSobe);
            pai.filhos.splice(indice + 1, 0, novoNo);
        } else {
            let chaveQueSobe = filhoCheio.chaves[meio];
            novoNo.chaves = filhoCheio.chaves.splice(meio + 1);
            novoNo.filhos = filhoCheio.filhos.splice(meio + 1);
            filhoCheio.chaves.pop(); // Remove a chave que subiu
            
            pai.chaves.splice(indice, 0, chaveQueSobe);
            pai.filhos.splice(indice + 1, 0, novoNo);
        }
    }

    // BUSCAR FICHEIRO 
    buscar(nome, no = this.raiz) {
        let i = 0;
        while (i < no.chaves.length && nome.localeCompare(no.chaves[i]) > 0) {
            i++;
        }

        if (no.folha) {
            if (i < no.chaves.length && no.chaves[i] === nome) {
                return no.valores[i];
            }
            return null; // Ficheiro não encontrado
        } else {
            return this.buscar(nome, no.filhos[i]);
        }
    }
    
    // REMOVER FICHEIRO
    // A remoção completa numa B+ é complexa (envolve merges e empréstimos).
    // Aqui fazemos uma remoção lógica nas folhas para simular a operação.
    remover(nome, no = this.raiz) {
        let i = 0;
        while (i < no.chaves.length && nome.localeCompare(no.chaves[i]) > 0) {
            i++;
        }

        if (no.folha) {
            if (i < no.chaves.length && no.chaves[i] === nome) {
                no.chaves.splice(i, 1);
                no.valores.splice(i, 1);
                return true;
            }
            return false;
        } else {
            return this.remover(nome, no.filhos[i]);
        }
    }
}

// ÁREA DE TESTES E SIMULAÇÃO DE DESEMPENHO

function testarSistemaDeArquivos() {
    const fs = new SistemaArquivosBPlus(5); // Ordem maior para aguentar mais ficheiros por nó
    
    console.log("=== SIMULAÇÃO DE SISTEMA DE ARQUIVOS ===");
    
    // 1. Inserir alguns ficheiros para teste de lógica
    fs.inserir("relatorio.pdf", "Conteúdo confidencial do relatório");
    fs.inserir("foto_ferias.png", "Dados binários da imagem");
    fs.inserir("musica.mp3", "La la la");
    
    console.log("\n> Buscando ficheiros:");
    console.log(fs.buscar("relatorio.pdf"));
    console.log(fs.buscar("jogo.exe")); // Esperado: null
    
    console.log("\n> Removendo 'musica.mp3':");
    console.log("Removido? ", fs.remover("musica.mp3"));
    console.log("Buscando novamente: ", fs.buscar("musica.mp3"));

    // 2. Teste de Desempenho (Medir impacto de inserções e remoções em massa)
    console.log("\n=== TESTE DE DESEMPENHO (10.000 Ficheiros) ===");
    
    const totalFicheiros = 10000;
    const nomesFicheiros = [];
    for (let i = 0; i < totalFicheiros; i++) {
        nomesFicheiros.push(`ficheiro_teste_${i}.txt`);
    }

    // Medir Tempo de Inserção
    console.time("Tempo de Inserção (10k Ficheiros)");
    for (let nome of nomesFicheiros) {
        fs.inserir(nome, "Conteudo padrao de teste");
    }
    console.timeEnd("Tempo de Inserção (10k Ficheiros)");

    // Medir Tempo de Busca
    console.time("Tempo de Busca (Busca por ficheiro no meio)");
    const encontrado = fs.buscar("ficheiro_teste_5000.txt");
    console.timeEnd("Tempo de Busca (Busca por ficheiro no meio)");
    console.log(`Ficheiro encontrado com tamanho: ${encontrado.tamanho}`);

    // Medir Tempo de Remoção
    console.time("Tempo de Remoção (Apagar 1000 Ficheiros)");
    for (let i = 0; i < 1000; i++) {
        fs.remover(nomesFicheiros[i]);
    }
    console.timeEnd("Tempo de Remoção (Apagar 1000 Ficheiros)");
    
    console.log("\nConclusão: A inserção inicial tem um custo pelo balanceamento da árvore,");
    console.log("mas a busca é quase instantânea, o que é perfeito para Sistemas de Ficheiros!");
}

// Descomenta a linha abaixo para correr o simulador!
// testarSistemaDeArquivos();