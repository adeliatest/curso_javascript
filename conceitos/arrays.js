// valores separados por vírgula
// console.log() para imprimir
// para acessar - o índice começa em 0: console.log(variavel[0])

const paises = ['Brasil', 'Cuba', 'Holanda']

//imprime a lista inteira
console.log(paises)

// imprime de acordo com o índice (posição)
console.log(paises[2])

// tamanho da array
console.log(paises.length)

// concatenação de strings
console.log('Nome do país: ' + paises[2])

// adiciona elemento no final do array
paises.push('Finlândia')
console.log(paises)

// remove o último elemento do array
paises.pop()
console.log(paises)

// adiciona elemento no início do array
paises.unshift('França')
console.log(paises)