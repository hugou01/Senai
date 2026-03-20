/*
 * EXERCÍCIO 1: Árvores Binárias e Árvore Binária de Busca (BST)

  A LÓGICA DA ÁRVORE BINÁRIA DE BUSCA (BST):
  - Inserção: Se o valor for menor que o nó atual, vai para a esquerda. 
  Se for maior, vai para a direita.
  - Busca: Segue a mesma lógica da inserção para encontrar o valor.
  - Remoção: É a operação mais complexa. Tem 3 casos possíveis:
  1. O nó a ser removido é uma folha (não tem filhos): Basta apagá-lo.
  2. O nó tem apenas um filho: Substituímos o nó pelo seu único filho.
  3. O nó tem dois filhos: Encontramos o menor valor da subárvore 
  à direita (o seu sucessor) para substituí-lo, mantendo a regra da BST.
  * OS PERCURSOS (Traversals):
  - In-Order: Esquerda -> Raiz -> Direita (Numa BST, imprime os números em ordem crescente).
  - Pre-Order: Raiz -> Esquerda -> Direita.
  - Post-Order: Esquerda -> Direita -> Raiz.
*/

// Estrutura básica de um Nó da árvore
class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

// Classe da Árvore Binária de Busca
class BinarySearchTree {
    constructor() {
        this.root = null; // A árvore começa vazia (sem raiz)
    }

    // PARTE 1: OPERAÇÕES DA BST (Inserir, Buscar, Remover)

    // 1. INSERIR
    insert(value) {
        const newNode = new Node(value);
        if (this.root === null) {
            this.root = newNode;
        } else {
            this._insertNode(this.root, newNode);
        }
    }

    _insertNode(node, newNode) {
        if (newNode.value < node.value) {
            if (node.left === null) node.left = newNode;
            else this._insertNode(node.left, newNode);
        } else {
            if (node.right === null) node.right = newNode;
            else this._insertNode(node.right, newNode);
        }
    }

    // 2. BUSCAR
    search(value) {
        return this._searchNode(this.root, value);
    }

    _searchNode(node, value) {
        if (node === null) return false;
        if (value < node.value) return this._searchNode(node.left, value);
        else if (value > node.value) return this._searchNode(node.right, value);
        else return true; // Valor encontrado!
    }

    // 3. REMOVER
    remove(value) {
        this.root = this._removeNode(this.root, value);
    }

    _removeNode(node, key) {
        if (node === null) return null;

        // Procurando o nó a ser removido
        if (key < node.value) {
            node.left = this._removeNode(node.left, key);
            return node;
        } else if (key > node.value) {
            node.right = this._removeNode(node.right, key);
            return node;
        } else {
            // Nó encontrado, tratar os 3 casos de remoção:

            // Caso 1: Nó folha (sem filhos)
            if (node.left === null && node.right === null) {
                node = null;
                return node;
            }

            // Caso 2: Nó com apenas 1 filho
            if (node.left === null) {
                node = node.right;
                return node;
            } else if (node.right === null) {
                node = node.left;
                return node;
            }

            // Caso 3: Nó com 2 filhos
            // Encontra o menor nó da subárvore à direita
            let aux = this._findMinNode(node.right);
            node.value = aux.value; // Copia o valor
            node.right = this._removeNode(node.right, aux.value); // Remove o nó duplicado
            return node;
        }
    }

    // Função auxiliar para encontrar o menor valor (usada na remoção)
    _findMinNode(node) {
        if (node.left === null) return node;
        else return this._findMinNode(node.left);
    }

    // PARTE 2: PERCURSOS (In-Order, Pre-Order, Post-Order)

    inOrder(node = this.root) {
        if (node !== null) {
            this.inOrder(node.left);
            console.log(node.value);
            this.inOrder(node.right);
        }
    }

    preOrder(node = this.root) {
        if (node !== null) {
            console.log(node.value);
            this.preOrder(node.left);
            this.preOrder(node.right);
        }
    }

    postOrder(node = this.root) {
        if (node !== null) {
            this.postOrder(node.left);
            this.postOrder(node.right);
            console.log(node.value);
        }
    }
}