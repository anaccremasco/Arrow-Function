//dobrar número

const dobrar = n => n * 2;

console.log(dobrar(5));

//criar uma saudação

const saudacao = nome => `Olá, ${nome}`;
console.log(saudacao("Ana"));

//somar dois valores

const  soma = (a, b) => a + b;
console.log(soma(10, 5));

//verificar se é par

const par = n => n % 2 === 0;
console.log(par(49));
console.log(par(12));


//converter

const converter = celcius => (celcius * 9/5) + 32;
console.log(converter(29))