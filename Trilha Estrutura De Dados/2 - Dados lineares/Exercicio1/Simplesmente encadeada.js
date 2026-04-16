class No {
    constructor(valor) {
        this.valor = valor;
        this.proximo = null;
    }
}

class ListaEncadeada {
    constructor() {
        this.cabeca = null;
    }

    inserirNoInicio(valor) {
        let novoNo = new No(valor);
        novoNo.proximo = this.cabeca;
        this.cabeca = novoNo;
    }

    inserirNoFinal(valor) {
        let novoNo = new No(valor);
        if (!this.cabeca) {
            this.cabeca = novoNo;
            return;
        }
        let atual = this.cabeca;
        while (atual.proximo) {
            atual = atual.proximo;
        }
        atual.proximo = novoNo;
    }

    buscarPorValor(valor) {
        let atual = this.cabeca;
        while (atual) {
            if (atual.valor === valor) return true;
            atual = atual.proximo;
        }
        return false;
    }
}