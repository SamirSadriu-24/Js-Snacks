const firstNumber = parseInt(prompt("primo valore:"));
const secondNumber = parseInt(prompt("secondo valore:"));
const thirdNumber = parseInt(prompt("terzo valore:"));
const fourthNumber = parseInt(prompt("quarto valore:"));
const fifthNumber = parseInt(prompt("quinto valore:"));
let numeri = firstNumber + secondNumber + thirdNumber + fourthNumber + fifthNumber
console.log("La somma dei numeri forniti è:" )
console.log(numeri);

let somma = 0

for( i = 0; i < 5; i++){
    let numeri = (parseInt(prompt("Dammi un numero:")));
    let sommaFinale = somma += numeri;
    console.log(sommaFinale);
    console.clear()
    
    console.log("La tua somma finale dei numeri è:" + sommaFinale );
}
 
