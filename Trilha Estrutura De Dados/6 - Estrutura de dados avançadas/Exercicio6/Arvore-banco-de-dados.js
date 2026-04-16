/*

 
  1. Como uma Árvore B pode ser usada para implementar um índice de banco de dados?

  Resposta: Um índice numa base de dados funciona exatamente como o índice 
  remissivo no final de um livro grosso. Sem o índice, se quiséssemos encontrar 
  a página onde se fala de "Estruturas de Dados", teríamos de ler o livro 
  todo desde a página 1 (uma operação chamada 'Full Table Scan', que é super lenta).
  * Usando uma Árvore B (ou B+), a base de dados cria uma estrutura hierárquica. 
  A raiz e os nós internos guardam apenas os "guias" (por exemplo, intervalos de IDs), 
  e as folhas guardam o endereço exato no disco rígido onde o registo completo 
  está gravado. Como a Árvore B é muito "larga e baixa", com apenas 3 ou 4 descidas 
  (lendo grandes blocos de dados de cada vez para a memória RAM), o sistema 
  consegue encontrar qualquer registo no meio de milhões ou milhares de milhões 
  de linhas em milissegundos.
 
  2. Cenário Prático (Exemplo de Aplicação):
  
  Imagine-se um cenário de um sistema de um Banco (instituição financeira) com 
  uma tabela de "Clientes" contendo 50 milhões de registos. Se procurarmos pelo 
  Cliente com o ID = 45.000.123 sem um índice, o disco rígido teria de verificar 
  linha a linha. 
  Com um índice baseado em Árvore B+ na coluna "ID":
  - O sistema lê o nó Raiz e vê que o ID 45.000.123 está no ramo à direita.
  - Desce para o nó interno correspondente e refina a busca.
  - Chega à Folha correspondente, que contém um "ponteiro" (link direto) 
  para o setor exato do disco rígido onde os dados do cliente (Nome, Saldo, etc.) 
  estão guardados. 
  Resultado: O cliente é encontrado em menos de 5 milissegundos, com apenas 
  3 ou 4 acessos ao disco.
 */