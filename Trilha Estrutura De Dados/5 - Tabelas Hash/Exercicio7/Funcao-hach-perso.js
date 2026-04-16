/*
  RESPOSTA TEÓRICA (Anotações de estudo):
  1. Qual a proporção de colisões observada?

  R: Se usássemos uma função simples de soma (como nos exercícios anteriores),
  a proporção de colisões seria muito alta, especialmente para palavras com 
  as mesmas letras (anagramas). Com a função melhorada abaixo, a proporção 
  cai drasticamente, aproximando-se de uma distribuição ideal, onde a maioria 
  dos índices da tabela de 100 posições recebe pelo menos um item, sem 
  sobrecarregar nenhuma gaveta
 
  2. Como você ajustaria a função para melhorar a distribuição?
  
  R: O ajuste principal é introduzir um "Fator Primo" (como o 31) e 
  considerar a Posição da letra. Em vez de apenas somar, multiplicamos o 
  valor acumulado pelo número primo antes de somar a próxima letra. 
  Assim, "AMOR" e "ROMA" geram resultados completamente diferentes, 
  espalhando os dados de forma muito mais uniforme pela tabela
 */

class TesteHash {
    constructor(tamanhoTabela = 100) {
        this.tamanhoTabela = tamanhoTabela;
        // Cria um array para contar quantos itens caíram em cada posição
        this.distribuicao = new Array(tamanhoTabela).fill(0);
        this.totalColisoes = 0;
    }

    // A nossa nova e melhorada Função de Hash!
    hashPersonalizada(texto) {
        let hash = 0;
        const FATOR_PRIMO = 31; // O segredo para evitar colisões

        for (let i = 0; i < texto.length; i++) {
            // Multiplica o hash atual pelo fator primo e soma a nova letra
            hash = (hash * FATOR_PRIMO + texto.charCodeAt(i)) % this.tamanhoTabela;
        }

        return hash;
    }

    // Função para testar um conjunto de dados e contar colisões
    testarConjuntoDeDados(listaDePalavras) {
        // Limpa os dados de testes anteriores
        this.distribuicao.fill(0);
        this.totalColisoes = 0;

        for (let palavra of listaDePalavras) {
            let indice = this.hashPersonalizada(palavra);
            
            // Se já havia algo nesta gaveta, conta como colisão
            if (this.distribuicao[indice] > 0) {
                this.totalColisoes++;
            }
            
            // Adiciona +1 à contagem desta gaveta
            this.distribuicao[indice]++;
        }

        this.mostrarResultados(listaDePalavras.length);
    }

    mostrarResultados(totalPalavras) {
        console.log(`=== RESULTADOS DO TESTE DE HASH ===`);
        console.log(`Total de palavras testadas: ${totalPalavras}`);
        console.log(`Tamanho da Tabela: ${this.tamanhoTabela}`);
        console.log(`Total de Colisões: ${this.totalColisoes}`);
        
        let proporcao = ((this.totalColisoes / totalPalavras) * 100).toFixed(2);
        console.log(`Taxa de Colisão: ${proporcao}%\n`);
    }
}

// CÓDIGO DE TESTE (Simulando o uso real)

/*
const testador = new TesteHash(100);

// Gerar dados de teste variados (nomes parecidos, anagramas, etc)
const dadosParaTestar = [
    "gato", "toga", "gota", // Anagramas
    "joao", "maria", "pedro", "ana", "carlos", "beatriz",
    "programacao", "javascript", "windsurf", "tabela", "hash",
    "teste1", "teste2", "teste3", "teste4", "teste5"
];

// Com uma função de soma simples, "gato", "toga" e "gota" 
// causariam 2 colisões certas. Com a nossa função, elas espalham-se!
testador.testarConjuntoDeDados(dadosParaTestar);
*/