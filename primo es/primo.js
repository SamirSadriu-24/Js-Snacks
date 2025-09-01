
const firstValue = parseInt(prompt("Inserisci primo elemento."));
const secondValue = parseInt(prompt("Inserisci primo elemento."));

console.log("Questo è il tuo primo numero scelto" + " " + firstValue);
console.log("Questo è il tuo secondo numero scelto" + " " + secondValue);

if (firstValue > secondValue){
    console.log(firstValue + " " + "Il primo numero è il più grande");
} else if (firstValue < secondValue){
    console.log(secondValue + " " + "Il secondo numero è il più grande");
}else if (firstValue === secondValue ){
    console.log("I numeri hanno la stessa grandezza.");
}else {
    console.log("C'è stato un errore.");
}

