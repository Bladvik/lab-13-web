// let x = 1;
// let y = 2;
// let res1 = String(x) + String(y);
// console.log(res1); // "12"
// console.log(typeof res1); // "string"
// let res2 = Boolean(x) + String(y);
// console.log(res2); // "true2"
// console.log(typeof res2); // "string"
// let res3 = Boolean(x && y);
// console.log(res3); // true
// console.log(typeof res3); // "boolean"
// let res4 = x+ y - 'd';
// console.log(res4); // NaN
// console.log(typeof res4); // "number"

// // sav 2 

// let num = Number(prompt("Введіть число:"));

// if (num > 0 && num % 2 == 0) {
//     console.log("Число є парним додатним");
// } else {
//     console.log("Число НЕ є парним додатним");
// }

// if (num % 7 == 0) {
//     console.log("Число кратне 7");
// } else {
//     console.log("Число НЕ кратне 7");
// }

// sav 3

// let question = prompt('Вам виповнилося 18 років??? (ok - так, cancel - ні)');
// if (question >= 18){
// console.log("Вам 18+ років !!!")
// }else{
//     console.log("вам ще не виповнилося 18 вам залишилося - " + (18 - question) + " роки");
// }

// sav 4

let a = Number(prompt("Введіть сторону a:"));
let b = Number(prompt("Введіть сторону b:"));
let c = Number(prompt("Введіть сторону c:"));


if (
    isNaN(a) || isNaN(b) || isNaN(c) ||
    a <= 0 || b <= 0 || c <= 0 ||
    a + b <= c || a + c <= b || b + c <= a
) {
    console.log("Incorrect data");
} else {

    
    let p = (a + b + c) / 2;
    let area = Math.sqrt(p * (p - a) * (p - b) * (p - c));
    console.log("Площа трикутника:", area.toFixed(3));

   
    let sides = [a, b, c].sort((x, y) => x - y);

    if (Math.abs(sides[0]**2 + sides[1]**2 - sides[2]**2) < 0.0001) {
        console.log("Трикутник є прямокутним");
    } else {
        console.log("Трикутник не є прямокутним");
    }
}

// sav 5

let hour = new Date().getHours();
console.log("Поточна година: " + hour);


let greeting1;

if (hour >= 23 || hour < 5) {
    greeting1 = "Доброї ночі";
} else if (hour >= 5 && hour < 11) {
    greeting1 = "Доброго ранку";
} else if (hour >= 11 && hour < 17) {
    greeting1 = "Доброго дня";
} else {
    greeting1 = "Доброго вечора";
}

console.log(greeting1);

let greeting2 = (hour >= 23 || hour < 5) ? "Доброї ночі" :
                (hour >= 5 && hour < 11) ? "Доброго ранку" :
                (hour >= 11 && hour < 17) ? "Доброго дня" :
                "Доброго вечора";

console.log(greeting2);