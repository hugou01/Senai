/*
  ANOTAÇÕES DE ESTUDO:
  - Grau mínimo t = 2. Isso significa que cada nó pode ter no máximo 
  2t - 1 = 3 chaves. Ao chegar a 4 chaves, o nó divide-se (split).
  - Diferença para a Árvore B normal:
  1. Todos os valores reais residem nas FOLHAS.
  2. Os nós internos guardam apenas CÓPIAS de algumas chaves para 
  servirem de "guias" ou "sinalização".
  3. As folhas estão ligadas entre si (propriedade 'proximo'), 
  formando uma lista encadeada no nível mais baixo.
 */

class NoArvoreBMais {
    constructor(folha = true) {
        this.chaves = [];   // Guarda os valores/guias
        this.filhos = [];   // Guarda as referências para os nós abaixo
        this.folha = folha; // Indica se é uma folha (onde ficam os dados reais)
        this.proximo = null; // Link para a próxima folha (só usado se for folha)
    }
}

class ArvoreBMais {
    constructor(t = 2) {
        this.t = t;
        this.maxChaves = 2 * t - 1; // Máximo = 3 chaves
        this.raiz = new NoArvoreBMais(true);
    }
    // INSERÇÃO

    inserir(chave) {
        let raizAtual = this.raiz;

        // Se a raiz está cheia (já tem o máximo de chaves), temos de dividi-la
        if (raizAtual.chaves.length === this.maxChaves) {
            let novaRaiz = new NoArvoreBMais(false);
            this.raiz = novaRaiz;
            novaRaiz.filhos.push(raizAtual);
            this._dividirFilho(novaRaiz, 0, raizAtual);
            this._inserirNaoCheio(novaRaiz, chave);
        } else {
            this._inserirNaoCheio(raizAtual, chave);
        }
    }

    _inserirNaoCheio(no, chave) {
        if (no.folha) {
            // Se for folha, simplesmente inserimos a chave no sítio certo (ordenado)
            no.chaves.push(chave);
            no.chaves.sort((a, b) => a - b);
        } else {
            // Se for nó interno, descobrimos por qual filho descer
            let i = no.chaves.length - 1;
            while (i >= 0 && chave < no.chaves[i]) {
                i--;
            }
            i++; // Índice do filho por onde vamos descer

            // Se o filho estiver cheio, divide-o primeiro
            if (no.filhos[i].chaves.length === this.maxChaves) {
                this._dividirFilho(no, i, no.filhos[i]);
                // Depois de dividir, a chave do meio subiu. Vemos se precisamos ir para a direita
                if (chave >= no.chaves[i]) {
                    i++;
                }
            }
            this._inserirNaoCheio(no.filhos[i], chave);
        }
    }

    _dividirFilho(pai, indice, filhoCheio) {
        let novoNo = new NoArvoreBMais(filhoCheio.folha);
        let meio = Math.floor(filhoCheio.chaves.length / 2);

        if (filhoCheio.folha) {
            // Regra do SPLIT para FOLHAS na Árvore B+:
            // O valor do meio SOBE para o pai, mas TAMBÉM FICA na folha direita!
            let chaveQueSobe = filhoCheio.chaves[meio];
            
            // A metade direita vai para o novo nó (incluindo o meio)
            novoNo.chaves = filhoCheio.chaves.splice(meio);
            
            // Refazer as ligações da lista encadeada das folhas
            novoNo.proximo = filhoCheio.proximo;
            filhoCheio.proximo = novoNo;

            // Insere a chave guia no pai e liga o novo filho
            pai.chaves.splice(indice, 0, chaveQueSobe);
            pai.filhos.splice(indice + 1, 0, novoNo);

        } else {
            // Regra do SPLIT para NÓS INTERNOS:
            // O valor do meio SOBE e é REMOVIDO do nó de baixo (igual à Árvore B normal)
            let chaveQueSobe = filhoCheio.chaves[meio];
            
            novoNo.chaves = filhoCheio.chaves.splice(meio + 1); // Pega do meio pra frente
            novoNo.filhos = filhoCheio.filhos.splice(meio + 1); // Pega os filhos correspondentes
            
            filhoCheio.chaves.pop(); // Remove o valor do meio que subiu
            
            pai.chaves.splice(indice, 0, chaveQueSobe);
            pai.filhos.splice(indice + 1, 0, novoNo);
        }
    }

    // EXIBIR ESTRUTURA DA ÁRVORE (Para os testes)
    mostrarEstrutura(no = this.raiz, nivel = 0) {
        let espaco = "    ".repeat(nivel);
        let tipo = no.folha ? "[FOLHA]" : "[NÓ INTERNO]";
        
        // Exibe os valores da caixa atual
        console.log(`${espaco}${tipo} Chaves: (${no.chaves.join(", ")})`);
        
        // Se tiver filhos, chama a função recursivamente para desenhá-los
        if (!no.folha) {
            for (let i = 0; i < no.filhos.length; i++) {
                this.mostrarEstrutura(no.filhos[i], nivel + 1);
            }
        }
    }
}

// ÁREA DE TESTES (Exigida no exercício)

function testarArvoreBMais() {
    console.log("=== INICIANDO ÁRVORE B+ (Grau t=2) ===");
    const arvore = new ArvoreBMais(2);

    // Valores exigidos pelo professor no exercício
    const valores =;

    // Mostrar estrutura após CADA inserção
    for (let valor of valores) {
        console.log(`\n> Inserindo valor: ${valor}`);
        arvore.inserir(valor);
        arvore.mostrarEstrutura();
    }
}

// Descomenta a linha abaixo para executar o teste e ver a organização!
// testarArvoreBMais();