/* Imagine que tem 3 hastes: Origem (onde estão os discos), 
Destino (para onde quer levá-los) e Auxiliar (para ajudar na manobra). 
A regra é que um disco maior nunca pode ficar em cima de um disco mais pequeno. */

function torreDeHanoi(n, origem, destino, auxiliar) {
    // Caso base: Se for apenas 1 disco, movemos diretamente para o destino
    if (n === 1) {
        console.log(`Mover disco 1 da haste ${origem} para a haste ${destino}`);
        return;
    }

    // Passo 1: Mover n-1 discos para a haste auxiliar
    torreDeHanoi(n - 1, origem, auxiliar, destino);

    // Passo 2: Mover o disco que sobrou na base para o destino final
    console.log(`Mover disco ${n} da haste ${origem} para a haste ${destino}`);

    // Passo 3: Mover os n-1 discos da haste auxiliar para o destino
    torreDeHanoi(n - 1, auxiliar, destino, origem);
}

// Exemplo de como chamar a função para 3 discos:
// torreDeHanoi(3, 'A', 'C', 'B');


/*Número de movimentos necessários: 

Para qualquer número de discos n, o número exato de movimentos necessários para resolver
 o puzzle é 2^n - 1. (Por exemplo, para 3 discos, são 2^3 - 1 = 7 movimentos).
 Complexidade de tempo: Como o número de movimentos duplica a cada disco extra que adicionamos, 
 a complexidade de tempo é exponencial, ou seja, O(2^n).
Isto significa que, se tentar resolver o problema com 64 discos, o computador demoraria milhares de milhões de anos a terminar */