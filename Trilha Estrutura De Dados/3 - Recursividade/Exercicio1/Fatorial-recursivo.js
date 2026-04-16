function fatorial(n) {
    // Caso base: O fatorial de 1 (e de 0) é 1. Aqui a recursão para.
    if (n <= 1) { 
        return 1; 
    } 
    // Chamada recursiva: n multiplicado pelo fatorial do número anterior
    else {
        return n * fatorial(n - 1); 
    }
}