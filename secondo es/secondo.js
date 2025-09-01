const firstWord = prompt("Prima Parola:");
const secondWord = prompt("Seconda Parola:");

let scelta = "Questa è la scelta che hai fatto:";

console.log( scelta + " " + firstWord);
console.log( scelta + " " + secondWord);

if (firstWord.length > secondWord.length){
    console.log (secondWord)
    console.log(firstWord)
} else if (secondWord.length > firstWord.length){
    console.log(firstWord)
    console.log(secondWord)
}else if (firstWord.length === secondWord.length){
    console.log("Le due parole hanno la stessa lunghezza");
}else{
    console.log("C'è stato un errore.")
}