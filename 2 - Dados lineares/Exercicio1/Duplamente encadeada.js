class ListaDuplamenteEncadeada {
    constructor() {
        this.cabeca = null; // Início
        this.cauda = null;  // Fim
    }

    // Inserir no Início
    inserirNoInicio(valor) {
        const novoNo = new NoDuplo(valor);
        if (!this.cabeca) {
            this.cabeca = novoNo;
            this.cauda = novoNo;
        } else {
            novoNo.proximo = this.cabeca;
            this.cabeca.anterior = novoNo;
            this.cabeca = novoNo;
        }
        console.log(`Inserido ${valor} no início.`);
    }

    // Remover do Final
    removerDoFinal() {
        if (!this.cauda) return "Lista vazia!";

        const valorRemovido = this.cauda.valor;
        if (this.cabeca === this.cauda) {
            this.cabeca = null;
            this.cauda = null;
        } else {
            this.cauda = this.cauda.anterior;
            this.cauda.proximo = null;
        }
        console.log(`Removido ${valorRemovido} do final.`);
        return valorRemovido;
    }

    // Percorrer em ambas as direções
    imprimirDirecoes() {
        // Para frente
        let direta = "Direta: ";
        let atual = this.cabeca;
        while (atual) {
            direta += `${atual.valor} <-> `;
            atual = atual.proximo;
        }
        
        // Para trás
        let inversa = "Inversa: ";
        let tras = this.cauda;
        while (tras) {
            inversa += `${tras.valor} <-> `;
            tras = tras.anterior;
        }

        console.log(direta + "NULL");
        console.log(inversa + "NULL");
    }
}

// --- Exemplo de Teste ---
const minhaLista = new ListaDuplamenteEncadeada();
minhaLista.inserirNoInicio(10);
minhaLista.inserirNoInicio(20);
minhaLista.inserirNoInicio(30);

minhaLista.imprimirDirecoes(); 
// Saída: 30 <-> 20 <-> 10
// Inversa: 10 <-> 20 <-> 30

minhaLista.removerDoFinal();
minhaLista.imprimirDirecoes();