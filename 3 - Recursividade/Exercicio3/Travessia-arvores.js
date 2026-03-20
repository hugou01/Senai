// 1. Percurso In-Order (Esquerda -> Raiz -> Direita)
function inOrder(node) {
    if (node !== null) {
        inOrder(node.left);
        console.log(node.value);
        inOrder(node.right);
    }
}

// 2. Percurso Pre-Order (Raiz -> Esquerda -> Direita)
function preOrder(node) {
    if (node !== null) {
        console.log(node.value);
        preOrder(node.left);
        preOrder(node.right);
    }
}

// 3. Percurso Post-Order (Esquerda -> Direita -> Raiz)
function postOrder(node) {
    if (node !== null) {
        postOrder(node.left);
        postOrder(node.right);
        console.log(node.value);
    }
}