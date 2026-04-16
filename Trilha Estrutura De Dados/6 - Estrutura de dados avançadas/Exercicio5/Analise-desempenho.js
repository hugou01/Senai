/*
 
  1. Comparação de desempenho (Árvore B vs. Árvore AVL) num conjunto de dados muito grande:
  Resposta: Quando o conjunto de dados é MUITO grande (ao ponto de não caber todo 
  na memória RAM), a Árvore B oferece uma performance infinitamente superior. 
  A Árvore AVL é uma árvore binária, o que significa que cresce muito em altura. 
  Para encontrar um dado, o computador teria de dar muitos "saltos" entre nós. 
  A Árvore B, por outro lado, é "larga e baixa". Como cada nó guarda dezenas ou 
  centenas de chaves, a árvore fica muito mais achatada, exigindo muito menos 
  saltos para chegar à folha desejada.
 
  2. Por que a Árvore B é preferida para Banco de Dados em vez de AVL ou Red-Black?
  Resposta: O principal gargalo num sistema de bases de dados é a leitura/escrita 
  no disco rígido (HD/SSD), que é uma operação extremamente lenta. 
  Os discos rígidos leem dados em "blocos" (ou páginas). A Árvore B é desenhada 
  exatamente para aproveitar isso: o tamanho de um nó da Árvore B é configurado 
  para ser exatamente o tamanho de um bloco do disco. Assim, com uma única leitura 
  ao disco, o sistema carrega centenas de chaves (sinalizações) de uma vez. 
  Se usássemos uma AVL ou Red-Black, cada descida na árvore poderia significar 
  um novo (e lento) acesso ao disco, tornando o banco de dados insuportavelmente lento.
 */