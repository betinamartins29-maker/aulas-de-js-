let nome= 'Betina Martins de Carvalho'
let curso= 'Instituto Percorre'
const pi = 3.141592

console.log(pi.toFixed(2));
// fixed para fixar o número de casas decimais
console.log(curso.charAt(0));
// charAt para mostrar o caractere na posição indicada pode ser parenteses ou colchetes, 
// ambos funcionam, mas o charAt é mais recomendado.
// usado para mostrar o primeiro caractere do curso, que é o "I" começa a conta a partir do zero.
console.log(curso.charAt(7));

console.log(curso.length);
// length para mostrar a quantidade de caracteres
console.log (nome.length);

console.log (typeof nome);
// typeof para mostrar o tipo da variável, no caso string
console.log (typeof pi);
// typeof para mostrar o tipo da variável, no caso number

console.log(curso.toLowerCase());
// toLowerCase para mostrar o curso em letras minúsculas
console.log(curso.toUpperCase());
// toUpperCase para mostrar o curso em letras maiúsculas

console.log(curso.substring(9));
// substring para mostrar a partir do caractere indicado, no caso a partir do "P" do Instituto Percorre
console.log(nome.substring(8, 11));
// substring para mostrar a partir do caractere indicado, no caso a partir do 
// "B" do nome até o caractere indicado.

let sobrenome = nome.split(' ');
// split para separar o nome em partes, 
// no caso separa o nome em três partes: Betina, Martins e de Carvalho

console.log (nome);
// para mostrar o nome completo
console.log(sobrenome);
// para mostrar o sobrenome separado em partes,
//  no caso Martins, de e Carvalho

let nicolli_martins = 'Nicolli Martins de Carvalho'
let casada = nicolli_martins.replace('Martins', 'Vieira')
// replace para substituir uma parte do nome por outra,
// no caso substitui Martins por Vieira;

console.log(nicolli_martins);
console.log(casada);
