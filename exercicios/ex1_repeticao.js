// exercicio - estrutura de repetição

// - Percorrer uma lista de nomes, contendo os nomes: 
// Eduardo, Maria, Fernando, Joao e Francisco
// Numero da execução, começando em 1
// Nome que está sendo executado
// Separadores
// ========
// Execução: 1
// Nome: Eduardo
// ---------------

const nomes = ['Eduardo', 'Maria', 'Fernando', 'Joao', 'Francisco']

// resolução do vídeo
nomes.forEach((nome, indice) => {
    console.log(`Execução: ${indice + 1}`)
    console.log(`Nome: ${nome[indice]}`)
    console.log('===============')
})

// minha resolução antes de ver o vídeo (não imprime o primeiro nome da array)
for (let execucao = 1; execucao < nomes.length; execucao++) {
    console.log(`Execução: ${execucao}`)
    console.log(`Nome: ${nomes[execucao]}`)
    console.log('===============')
}