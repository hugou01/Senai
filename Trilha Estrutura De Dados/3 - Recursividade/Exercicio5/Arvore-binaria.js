function buscarNaArvore(node, valorProcurado) {
    /* Numa Árvore Binária de Busca, a regra de ouro é:
       Todos os valores à esquerda de um nó são menores que ele.
       Todos os valores à direita de um nó são maiores que ele. */

    /* Caso Médio / Melhor Caso: Se a árvore estiver equilibrada(ou seja, os lados esquerdo e direito têm mais ou menos o mesmo tamanho) 
    a cada passo eliminamos metade da árvore.A complexidade é O(log n).Pior Caso: Se a árvore estiver totalmente desequilibrada(por exemplo, 
    todos os nós só têm filhos à direita, parecendo uma linha reta), a árvore comporta - se como uma lista encadeada normal.
    Nesse cenário, o computador terá de passar por todos os nós, resultando numa complexidade de O(n).'' */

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