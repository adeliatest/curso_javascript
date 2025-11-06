// 3 tipos - var, let, const
// recebem dados do tipo: string, numeros, boolean, listas, objetos, funções
// não é uma linguagem tipada, ou seja, as variáveis recebem qualquer tipo de dados e esses podem ser alterados em seguida 

// pode ser alterada
// (escopo global - acessível dentro da função ou fora)
// retorna (Undefined) ao tentar ser acessada antes de sua declaração
// permite redeclarar a mesma variável no mesmo escopo
var nome = 'Juca'
nome = 'Alfredo'

// pode ser alterada
// (escopo de bloco - acessível apenas no bloco onde são declaradas)
// retorna erro (ReferenceError) ao tentar ser acessada antes de sua declaração
// não permite redeclarar a mesma variável no mesmo escopo (SyntaxError)
let idade = 22
idade = 25

// não pode ser alterada
const nacionalidade = 'Brasileiro'
nacionalidade = 'São Paulo'