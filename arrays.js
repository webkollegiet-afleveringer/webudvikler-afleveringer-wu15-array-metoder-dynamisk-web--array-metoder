let catsArray = ["Ollie", "Sophie", "Salem", "Tiger", "Binx", "Pumpkin", "Penny", "Lenny"];
let dogsArray = ["Barney", "Molly", "Baxter", "Polly", "Buddy", "Suki", "Watson"];
let fruitsArray = ["Banana", "Orange", "Pineapple", "Mango", "Plum", "Apricot"]
let numbersArray = [12, 4, 45, 17, 2, 26, 7, 55, 48, 32, 21]

// --- Løs opgaverne herunder --- 


// --- opgave 1 ---

function greaterThan20(value) {
   return value >= 20;
};

let newNumbers = numbersArray.filter(greaterThan20);

console.log("Opgave 1", newNumbers);



// --- opgave 2 ---

catsArray.push("Sniffles");

console.log("Opgave 2", catsArray);



// --- opgave 3 ---

console.log("Opgave 3a", dogsArray.includes("Trixie"));

console.log("Opgave 3b", dogsArray.includes("Baxter"));



// --- opgave 4 ---

console.log("Opgave 4a", catsArray.find((cat) => cat === "Bagheera"));

console.log("Opgave 4b", catsArray.find((cat) => cat === "Salem"));



// --- opgave 5 ---

let numbersArrayTimes3 = numbersArray.map((value) => value * 3);

console.log("Opgave 5", numbersArrayTimes3);



// --- opgave 6 ---

console.log("Opgave 6", dogsArray.join(""));



// --- opgave 7 ---

console.log("Opgave 7a", fruitsArray.findIndex((fruit) => fruit === "Mango"));

console.log("Opgave 7b", fruitsArray.findIndex((fruit) => fruit === "Blåbær"));



// --- opgave 8 ---

dogsArray.splice(dogsArray.findIndex((dog) => dog === "Polly"), 1);

console.log("Opgave 8", dogsArray);
