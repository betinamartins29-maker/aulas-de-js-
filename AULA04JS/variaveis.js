console.log('Olá, mundo!');
// variaveis são como caixas onde guardamos informações para usar depois
// para criar uma variável, usamos a palavra-chave 'var', 'let' ou 'const'
// const: é uma variável que não pode ser trocada ao longo do tempo, ou seja, seu valor é fixo.
// let: é uma variável que pode ser trocada ao longo do tempo ex: endereço, idade, nome, etc
// var: é uma variável que pode ser trocada ao longo do tempo, mas tem um escopo diferente das outras duas, 
// ou seja, ela é global ou local dependendo de onde for declarada, mas é recomendado 
// usar let ou const para evitar problemas de escopo e não usar var, pois ela é mais antiga e pode causar confusão.

//const nome = 'Fernanda';
//let idade = 22;
var cidade = '3 de maio';

//tipos de dados: string, number, boolean, null, undefined, object, array

// string: é um tipo de dado que representa uma sequência de caracteres, ou seja, um texto. 
console.log('Eu sou uma string!'); // mais um log para quebrar a linha e acento de crase, que permite usar quebras de linha e interpolação de variáveis.
console.log (`Eu sou uma string!`); // outra forma de criar uma string, usando crase, 
// que permite usar quebras de linha e interpolação de variáveis.



// number: é um tipo de dado que representa um número, seja ele negativo inteiro ou decimal.
let numerointeiro = 10;
let numerodecimal = 3.14;  //trocar . no lugar da vírgula para criar um número decimal, 
// pois o JavaScript usa o ponto como separador decimal. não precisa chamar let de novo para criar outra variável, 
// basta usar o nome da variável e atribuir um novo valor.
let numeronegativo = -5;

console.log (25>30) // boolean: é um tipo de dado que representa um valor lógico, ou seja, verdadeiro ou falso.
console.log (25<30);

const nome = 'Betina';
let idade = 28;
const cpf= '123.456.789-00';
 console.log (`Meu nome é ${nome} e minha idade é ${idade} anos.`); // interpolação de variáveis: é uma forma de inserir o valor de uma variável dentro de uma string, usando a sintaxe ${variável}.

//console.log (`Meu nome é ${nome} e minha idade é ${idade} anos.`); // interpolação de variáveis: é uma forma de inserir o valor de uma variável dentro de uma string, usando a sintaxe ${variável}.