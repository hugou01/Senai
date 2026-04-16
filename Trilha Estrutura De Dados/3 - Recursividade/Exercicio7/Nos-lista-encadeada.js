/*
   A LÓGICA DA CONTAGEM:
  - Caso Base: Se não houver elo (ou seja, se o nó for null), a 
  contagem é 0.
  - Passo Recursivo: Se houver um elo, você conta 1 (que é o elo 
  onde está agora) e soma isso ao resultado de contar o resto da 
  corrente (o node.next).
 
    A RESPOSTA TEÓRICA (Análise de Desempenho):
  - Complexidade de Tempo: O(n) (Tempo Linear). O algoritmo precisa 
  de visitar cada um dos "n" nós da lista encadeada exatamente uma 
  vez para efetuar a contagem.
  - Complexidade de Espaço: O(n) (Espaço Linear). Como estamos a 
  utilizar recursividade, o computador precisa de guardar cada 
  chamada da função na memória (na pilha de chamadas). Se a lista 
  tiver "n" nós, haverá "n" chamadas empilhadas na memória.
 */

function contarNos(node) {
    // Caso base: se a lista estiver vazia ou chegarmos ao final
    if (node === null) {
        return 0;
    }
    // Chamada recursiva: conta 1 para o nó atual + a contagem dos restantes
    else {
        return 1 + contarNos(node.next);
    }
}