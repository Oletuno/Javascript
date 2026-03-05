console.log(5 === "5"); // false
console.log(true === 1); // false

let distance = 350;
 
let amount;

if (distance >= 0 && distance <=100) {
    amount = 5;
}
elseif (distance >= 101 && distance <= 500) {
    amount = 10;
}
elseif (distance >= 501 && distance <= 1000) {
    amount = 20;
}
elseif (distance >=1001) {
    amount = 40;
}
else {
    amount = "invalid distance"
}