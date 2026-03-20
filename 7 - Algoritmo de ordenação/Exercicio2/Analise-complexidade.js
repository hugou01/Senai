/*

 
 * RESPOSTAS TEÓRICAS (Anotações de estudo):
 
 * 1. Complexidade de tempo para o Bubble Sort (Lista de 100 elementos) 
  e como muda se já estiver ordenada:
  * Resposta: A complexidade padrão (pior caso e caso médio) do Bubble Sort 
  é O(n²). Para uma lista de 100 elementos, o algoritmo faria cerca de 
  100 * 100 = 10.000 operações (comparações e trocas).
  NO ENTANTO, se a lista já estiver ordenada e o Bubble Sort for bem 
  implementado (com uma variável "flag" que verifica se houve alguma troca), 
  a complexidade cai drasticamente para O(n) no melhor caso. O computador 
  faz apenas 1 passagem (cerca de 100 comparações), percebe que não precisa 
  trocar nada e para o algoritmo imediatamente.
 
  2. Comparação do número de comparações entre Selection Sort e 
  Insertion Sort numa lista de 10 elementos:
  * Resposta: 
  - O Selection Sort é "cego" em relação à ordenação dos dados. Ele fará 
  SEMPRE o mesmo número de comparações, independentemente de a lista estar 
  ordenada ou não. A fórmula é (n * (n - 1)) / 2. Para 10 elementos: 
  (10 * 9) / 2 = 45 comparações exatas.
  * - O Insertion Sort é inteligente. No pior cenário (lista em ordem decrescente), 
  ele também fará as 45 comparações. Mas no melhor cenário (lista já ordenada), 
  ele faz apenas n - 1 comparações, ou seja, 9 comparações! Num cenário médio, 
  o Insertion Sort fará cerca de metade das comparações do Selection Sort, 
 * sendo muito mais eficiente na prática para listas pequenas.
 */