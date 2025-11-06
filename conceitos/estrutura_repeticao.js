// for - foreach - while


const lugares = ['João Pessoa', 'Cabedelo', 'Bancários', 'Altiplano']

// for each
// sempre começa em 0 (utilizar index + 1 caso queira começar em 1)
// de acordo com o tamanho do array
lugares.forEach((lugar, index) => {
    console.log('Index:' + index)
    console.log(lugar)
})

// for normal
for (let indice = 0; indice < 10; indice++) {
    console.log(indice)
}

// for + array
// imprime as cidades de acordo com indice da array
for (let indice = 0; indice < lugares.length; indice++) {
    console.log(lugares[indice])
}


