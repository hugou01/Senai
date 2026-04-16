class FilaBanco {
    constructor() {
        this.clientes = [];
    }

    enqueue(nome) {
        this.clientes.push(nome);
        console.log(`${nome} entrou na fila.`);
    }

    dequeue() {
        if (this.clientes.length === 0) return "Fila vazia!";
        let atendido = this.clientes.shift();
        console.log(`Atendendo agora: ${atendido}`);
        return atendido;
    }
}