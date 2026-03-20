/* A Lógica da Recursão:
Caso base: Onde é que paramos? Paramos quando chegarmos ao fim da lista. 
Se o nó atual for vazio (null), não há nada para somar, logo devolvemos 0.
Chamada recursiva: A soma total é igual ao valor do nó onde estou agora (node.value) 
MAIS a soma de todos os nós que vêm a seguir (node.next).*/


function sumList(node) {
    // Caso base: se chegámos ao fim da lista (ou se está vazia), não soma nada
    if (node === null) {
        return 0; 
    } 
    // Chamada recursiva: valor atual + a soma do resto da lista
    else {
        return node.value + sumList(node.next); 
    }
}