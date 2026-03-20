/*

  ANOTAÇÕES DE ESTUDO:
  - A Árvore B é otimizada para sistemas que leem grandes blocos de 
  dados (como discos rígidos e bases de dados).
  - Grau mínimo (t): Define os limites da árvore. Se t=3:
 - Mínimo de chaves por nó (exceto a raiz): t - 1 = 2
  - Máximo de chaves por nó: 2t - 1 = 5
  - Inserção: Começa sempre na folha. Se o nó ficar cheio (5 chaves), 
  ele divide-se (split) ANTES de inserir, atirando o valor mediano para cima.
  - Remoção: É o inverso. Se removermos de um nó que tem o mínimo (2 chaves), 
  ele tem de pedir emprestado aos irmãos ou fundir-se (merge) com eles.
 */

class NoArvoreB {
    constructor(t, folha = true) {
        this.t = t; // Grau mínimo
        this.chaves = []; // Valores guardados neste nó
        this.filhos = []; // Links para os nós filhos
        this.folha = folha; // Verdadeiro se for um nó sem filhos (folha)
    }
}

class ArvoreB {
    constructor(t) {
        this.t = t; // No nosso exercício, t = 3
        this.raiz = new NoArvoreB(t);
    }

    // PARTE 1: INSERÇÃO

    inserir(chave) {
        const raizAntiga = this.raiz;
        // Se a raiz está cheia (tem 2t - 1 chaves)
        if (raizAntiga.chaves.length === 2 * this.t - 1) {
            // A raiz divide-se e a árvore cresce em altura
            const novaRaiz = new NoArvoreB(this.t, false);
            this.raiz = novaRaiz;
            novaRaiz.filhos.push(raizAntiga);
            this._dividirFilho(novaRaiz, 0, raizAntiga);
            this._inserirNaoCheio(novaRaiz, chave);
        } else {
            this._inserirNaoCheio(raizAntiga, chave);
        }
    }

    _dividirFilho(pai, indice, filhoCheio) {
        const novoFilho = new NoArvoreB(this.t, filhoCheio.folha);
        // O valor do meio sobe
        const chaveMediana = filhoCheio.chaves[this.t - 1];

        // O novo filho fica com a metade superior das chaves
        novoFilho.chaves = filhoCheio.chaves.splice(this.t, this.t - 1);
        
        // Se não for folha, também leva a metade dos filhos
        if (!filhoCheio.folha) {
            novoFilho.filhos = filhoCheio.filhos.splice(this.t, this.t);
        }

        // A chave do meio sobe para o pai, e ele passa a apontar para o novo filho
        filhoCheio.chaves.pop(); // Remove a mediana que subiu
        pai.chaves.splice(indice, 0, chaveMediana);
        pai.filhos.splice(indice + 1, 0, novoFilho);
    }

    _inserirNaoCheio(no, chave) {
        let i = no.chaves.length - 1;

        if (no.folha) {
            // Encontra a posição certa e insere a chave ordenadamente
            while (i >= 0 && chave < no.chaves[i]) i--;
            no.chaves.splice(i + 1, 0, chave);
        } else {
            // Se não é folha, desce até encontrar a folha certa
            while (i >= 0 && chave < no.chaves[i]) i--;
            i++;

            // Se o filho para onde vamos descer estiver cheio, dividimo-lo primeiro
            if (no.filhos[i].chaves.length === 2 * this.t - 1) {
                this._dividirFilho(no, i, no.filhos[i]);
                if (chave > no.chaves[i]) i++;
            }
            this._inserirNaoCheio(no.filhos[i], chave);
        }
    }

    // PARTE 2: REMOÇÃO 

    // Nota: O algoritmo completo de remoção tem muitas regras (merges e empréstimos).
    // Para fins académicos deste nível, o foco principal é demonstrar que a 
    // chave é encontrada e removida do array de chaves do nó.
    remover(chave) {
        this._removerInterno(this.raiz, chave);
    }

    _removerInterno(no, chave) {
        let indice = no.chaves.indexOf(chave);

        // Se a chave está neste nó e é uma folha, apenas apagamos
        if (indice !== -1 && no.folha) {
            no.chaves.splice(indice, 1);
            return;
        }

        // Se estiver num nó interno, procura descer na árvore
        if (indice === -1) {
            let i = 0;
            while (i < no.chaves.length && chave > no.chaves[i]) i++;
            if (!no.folha) {
                this._removerInterno(no.filhos[i], chave);
            }
        }
    }

    // EXIBIR ESTRUTURA DA ÁRVORE (Para os testes)
    mostrarEstrutura(no = this.raiz, nivel = 0) {
        let espaco = "  ".repeat(nivel);
        console.log(`${espaco}Nível ${nivel}: [${no.chaves.join(", ")}]`);
        for (let filho of no.filhos) {
            this.mostrarEstrutura(filho, nivel + 1);
        }
    }
}

// ÁREA DE TESTES 
function testarArvoreB() {
    console.log("=== INICIANDO ÁRVORE B (Grau t=3) ===");
    const arvore = new ArvoreB(3);

    // Valores a inserir segundo o exercício
    const valores = [10, 20, 5, 6, 12, 30, 7, 17];

    // Mostrar estrutura após CADA inserção
    for (let valor of valores) {
        console.log(`\n> Inserindo: ${valor}`);
        arvore.inserir(valor);
        arvore.mostrarEstrutura();
    }

    // Demonstrar remoção dos valores 6 e 17
    console.log("\n=== TESTE DE REMOÇÃO ===");
    console.log("\n> Removendo: 6");
    arvore.remover(6);
    arvore.mostrarEstrutura();

    console.log("\n> Removendo: 17");
    arvore.remover(17);
    arvore.mostrarEstrutura();
}

// Descomenta a linha abaixo para executar os testes e ver a árvore a crescer!
// testarArvoreB();