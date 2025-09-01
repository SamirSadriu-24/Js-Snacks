// const numeriDispari = [];

// for (i = 0; i < 6; i++) {
//     let numero = parseInt(prompt("Inserisci un Numero"));
//     console.log(numero);
//     if (numero % 2 !== 0){
//         numeriDispari.push(numero);
//     }else{

//     }
// }
// console.log(numeriDispari);

// console.clear();

numeriUneven = []

i = 0;
while (i < 6) {
    let number = parseInt(prompt("Give me a number"));
    console.log(number);
    i++;


    if (number % 2 !== 0) {
        numeriUneven.push(number);
    }
}
console.log(numeriUneven);