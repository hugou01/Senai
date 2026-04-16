/* A complexidade de tempo deste algoritmo é O(2) (Exponencial) 
Por que é tão mau? A relação de recorrência é T(n) = T(n-1) + T(n-2) + O(1) 
Isso significa que a função recalcula os mesmos valores repetidas vezes.*/

// Criamos um "cache" (memória) para guardar os valores que já conhecemos
let memoria = {};

function fibonacciOtimizado(n) {
    if (n === 0) return 0;
    if (n === 1) return 1;

    // Se o valor já estiver na memória, devolvemos logo! (Isso poupa muito tempo)
    if (memoria[n]) {
        return memoria[n];
    }

    // Se não estiver, calculamos e guardamos na memória para a próxima vez
    memoria[n] = fibonacciOtimizado(n - 1) + fibonacciOtimizado(n - 2);
    return memoria[n];
}