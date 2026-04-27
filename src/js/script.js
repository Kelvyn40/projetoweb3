//método de limpeza e validação 

const email ="    fiap@email.com     ";
const emaillimpo= email.trim(); //remove espaços (inicio e fim)
console.log(emaillimpo)

//Validar: verifica se o domínio é valido

if(emaillimpo.includes("@")){
    console.log("email valido")
}else{
    console.log("email invalido")
}

//metodo de transformação de texto (split, tolowCase,join)

const tituloArtigo= "Aprendendo Javascript RAIZ DEV";
//DEIXA O TEXTO EM MAIUSCULO OU MINUSCULO tolowCase
const texto1 =tituloArtigo.toLowerCase();
console.log(texto1);
//transforma um texto em array ou seja em uma lista
const texto2= tituloArtigo.split(" ");
console.log(texto2)

//o join faz o inverso ele junta tudo em uma unica string 
const texto3 = texto2.join(" ");
console.log(texto3)

//método tofixed
const precoProduto=199.99;
const desconto= 0.15; //15%
const precoFinal = precoProduto * (1 - desconto);
console.log(precoFinal);
console.log('R$ ${precoFinal.toFixed(2)}')