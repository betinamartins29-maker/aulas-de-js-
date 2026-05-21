alert ("Olá!")
let nome = prompt ("Qual é o seu nome?")
//alert ("Olá, " + nome + ")
alert (`Olá, ${nome}!`)

let nota1 =Number(prompt ('digite sua primeira nota:'))
let nota2 = Number(prompt ('digite sua segunda nota:'))
//number para reconhecer como número, 
// sem o number ele reconhece como string e não faz a conta

let media = (nota1 + nota2) / 2
alert (`Sua média é ${media}`)
//para calcular a média, entre as duas notas, tem que somar as notas e dividir por 2, porque são 2 notas.


Number 
//pode ser usado number para converter string em número,
// para reconhecer o que foi digitado como número e não como texto.
parseFloat 
// parseFloat é usado para converter string em número decimal,
//  para reconhecer o que foi digitado como número com casas decimais.
parseInt
// parseInt é usado para converter string em número inteiro,
//  para reconhecer o que foi digitado como número sem casas decimais.