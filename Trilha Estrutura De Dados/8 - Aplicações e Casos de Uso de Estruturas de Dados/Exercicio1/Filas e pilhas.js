/*
  ANOTAÇÕES DE ESTUDO:
  1. Fila de Impressão (Queue - FIFO):
  - FIFO significa "First In, First Out" (O primeiro a entrar é o primeiro a sair).
  - Usamos o método 'push' para colocar documentos no fim da fila e o 'shift' 
  para retirar (imprimir) o documento que está no início.
  * 2. Navegação de Browser (Stack - LIFO):
  - LIFO significa "Last In, First Out" (O último a entrar é o primeiro a sair).
  - Para o "Voltar" e "Avançar", precisamos de DUAS pilhas:
  a) Pilha de Histórico (Páginas anteriores)
  b) Pilha de Futuro (Páginas para onde podemos "Avançar" se voltarmos atrás)

 */


// PARTE 1: FILA DE IMPRESSÃO 

class FilaImpressao {
    constructor() {
        this.documentos = [];
    }

    // Adiciona um documento ao final da fila
    adicionarDocumento(nomeDocumento) {
        this.documentos.push(nomeDocumento);
        console.log(`[Impressora] Documento '${nomeDocumento}' adicionado à fila.`);
    }

    // Imprime o documento mais antigo (o primeiro da fila)
    imprimirDocumento() {
        if (this.documentos.length === 0) {
            console.log("[Impressora] A fila está vazia. Não há nada para imprimir.");
            return null;
        }
        // O método shift() remove e devolve o primeiro elemento do array
        const docImpresso = this.documentos.shift();
        console.log(`[Impressora] A imprimir agora: '${docImpresso}'... Concluído!`);
        return docImpresso;
    }

    verFila() {
        console.log(`[Impressora] Fila atual: [${this.documentos.join(", ")}]`);
    }
}

// PARTE 2: NAVEGADOR DE BROWSER (LIFO)

class NavegadorBrowser {
    constructor() {
        this.historico = []; // Pilha das páginas visitadas
        this.futuro = [];    // Pilha das páginas para onde podemos avançar
        this.paginaAtual = null;
    }

    // Visitar uma página nova
    visitar(url) {
        if (this.paginaAtual !== null) {
            // Guarda a página onde estávamos no histórico antes de ir para a nova
            this.historico.push(this.paginaAtual);
        }
        this.paginaAtual = url;
        // Sempre que visitamos uma página nova, apagamos o histórico "Avançar"
        this.futuro = []; 
        console.log(`[Browser] A visitar: ${this.paginaAtual}`);
    }

    // Funcionalidade de "Voltar"
    voltar() {
        if (this.historico.length === 0) {
            console.log("[Browser] Aviso: Não há páginas anteriores no histórico.");
            return;
        }
        // Guarda a página atual no "futuro" para podermos avançar de volta
        this.futuro.push(this.paginaAtual);
        // Retira a última página do histórico e define como atual
        this.paginaAtual = this.historico.pop();
        console.log(`[Browser] Voltaste para: ${this.paginaAtual}`);
    }

    // Funcionalidade de "Avançar"
    avancar() {
        if (this.futuro.length === 0) {
            console.log("[Browser] Aviso: Não há páginas à frente para avançar.");
            return;
        }
        // Guarda a página atual de volta no histórico
        this.historico.push(this.paginaAtual);
        // Retira a página do topo do "futuro" e define como atual
        this.paginaAtual = this.futuro.pop();
        console.log(`[Browser] Avançaste para: ${this.paginaAtual}`);
    }

    estadoAtual() {
        console.log(`   -> [Estado Browser] Atual: ${this.paginaAtual} | Histórico: [${this.historico}] | Futuro: [${this.futuro}]`);
    }
}

// ÁREA DE TESTES

console.log("=== TESTE 1: FILA DE IMPRESSÃO ===");
const impressora = new FilaImpressao();
impressora.adicionarDocumento("Trabalho_UniSENAI.pdf");
impressora.adicionarDocumento("Curriculo.docx");
impressora.verFila();
impressora.imprimirDocumento(); // Imprime o Trabalho
impressora.adicionarDocumento("Fatura_Luz.pdf");
impressora.verFila();
impressora.imprimirDocumento(); // Imprime o Curriculo

console.log("\n=== TESTE 2: NAVEGADOR DE BROWSER ===");
const meuBrowser = new NavegadorBrowser();
meuBrowser.visitar("google.com");
meuBrowser.visitar("wikipedia.org");
meuBrowser.visitar("github.com");
meuBrowser.estadoAtual();

console.log("\n-- A clicar no botão Voltar 2 vezes --");
meuBrowser.voltar(); // Volta para wikipedia
meuBrowser.voltar(); // Volta para google
meuBrowser.estadoAtual();

console.log("\n-- A clicar no botão Avançar 1 vez --");
meuBrowser.avancar(); // Avança para wikipedia
meuBrowser.estadoAtual();

console.log("\n-- A clicar num link novo a partir da wikipedia --");
meuBrowser.visitar("stackoverflow.com"); // Apaga o github do futuro!
meuBrowser.estadoAtual();