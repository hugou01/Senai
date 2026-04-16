
function fibonacci(n) {
    // Casos base:
    if (n === 0) {
        return 0;
    } else if (n === 1) {
        return 1;
    } 
    // Chamada recursiva: soma os dois anteriores
    else {
        return fibonacci(n - 1) + fibonacci(n - 2);
    }
}