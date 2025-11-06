// exercicio - estrutura de decisão

// Percorrer uma lista de lugares
// Contendo: ['João Pessoa', 'São Paulo', 'Recife', 'Natal']
// Para cada item, verificar se a cidade João Pessoa está presente na lista
// Printar nome da cidade
// Caso esteja, avisar
// Caso não seja o item procurado, avisar
// Numero da execução
// =============
// Execução: 1
// Cidade: Recife
// Encontrado / Não encontrado
// -------------------------

const cidades = ['São Paulo', 'Recife', 'João Pessoa', 'Natal']

cidades.forEach((cidade, indice) => {
    // será imprimido de qualquer forma
    console.log(`Execução: ${indice + 1}`)
    console.log(`Cidade: ${cidade}`)

    // condição para checar se é a cidade que procuramos
    if (cidade == 'João Pessoa') {
        console.log('Encontrado!')
    } else {
        console.log('Não encontrado!')
    }

    console.log('-----------------')
});
