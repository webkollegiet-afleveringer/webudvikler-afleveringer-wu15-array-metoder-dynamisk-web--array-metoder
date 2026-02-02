let catsArray = ["Ollie", "Sophie", "Salem", "Tiger", "Binx", "Pumpkin", "Penny", "Lenny", "Sniffles"];
let dogsArray = ["Barney", "Molly", "Baxter", "Polly", "Buddy", "Suki", "Watson"];
let fruitsArray = ["Banana", "Orange", "Pineapple", "Mango", "Plum", "Apricot"]
let numbersArray = [12, 4, 45, 17, 2, 26, 7, 55, 48, 32, 21]

// --- Løs opgaverne herunder --- 

//opg.1 
// let newNumbers = numbersArray.filter(number => number > 20);
let newNumbers = numbersArray.filter(function (number) { number > 20 });
console.log(newNumbers)

//opg.2
console.log(catsArray);
//opg.3a
console.log(dogsArray.includes("Trixie"));
//opg.3b
console.log(dogsArray.includes("Baxter"));
//opg.4a
if (catsArray.includes("Bagheera")) {
    console.log("Bagheera")
} else {
    console.log("undefined")
}
// opgave 5
let multipliedNumbers = numbersArray.map((x) => x * 2);
console.log(multipliedNumbers);

//opgave 6

console.log(dogsArray.join(""));

//opgave 7a

console.log(fruitsArray.indexOf("Mango"))

//opgave 7b

console.log(fruitsArray.indexOf("Blåbær"))

//opgave 8

let newDogsArray = ["Barney", "Molly", "Baxter", "Buddy", "Suki", "Watson"];
console.log(newDogsArray)