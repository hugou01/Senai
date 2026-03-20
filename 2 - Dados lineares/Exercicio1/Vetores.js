// Criando o vetor com 10 posições
let meuVetor = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

// Função de busca
function buscarNoVetor(valor) {
    const index = meuVetor.indexOf(valor);
    return index !== -1 ? `Valor encontrado na posição ${index}` : "Valor não encontrado";
}

// Função de remoção por posição
function removerDaPosicao(index) {
    if (index >= 0 && index < meuVetor.length) {
        meuVetor.splice(index, 1);
        return `Elemento removido. Novo vetor: ${meuVetor}`;
    }
    return "Posição inválida";
}   