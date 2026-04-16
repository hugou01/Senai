function verificarParenteses(expressao) {
    let pilha = [];
    for (let char of expressao) {
        if (char === '(') {
            pilha.push('(');
        } else if (char === ')') {
            if (pilha.length === 0) return false; // Fechou sem abrir
            pilha.pop();
        }
    }
    return pilha.length === 0; // Se sobrar algo, está desbalanceado
}

// Exemplo de uso:
console.log(verificarParenteses("((1+2) * (3/4))")); // true