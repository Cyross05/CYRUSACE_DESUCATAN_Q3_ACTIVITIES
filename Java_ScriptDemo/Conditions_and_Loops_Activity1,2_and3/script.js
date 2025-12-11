// Activity 1: Sort the Three Numbers
let num1 = 0;
let num2 = -1;
let num3 = 4;
let sort;
console.log("Activity 1: Sort Three Numbers [0, -1, 4]");
if(num1 >= num2 && num1 >= num3){
    if(num2  >= num3){
    sort = [num1, num2, num3];
    } else {
        sort = [num1, num2, num3];
    }

} else if(num2 >= num1 && num2 >= num3){
    if(num1 >= num3){
    sort = [num2, num1, num3];
    } else {
        sort = [num2, num3, num1];

    }
} else {
    if(num1 >= num3){
        sort = [num3, num1, num2];
    } else {
        sort = [num3, num1, num2];
    }
    
}

console.log("Output: " + sort);
console.log("");
console.log("");
// Activity 2: Largest of Five Numbers
console.log("Activity 2: Largest of FIve numbers [-5, -2, -6, 0, -1]");
let ey = -5;
let bi = -2;
let si = -6;
let di = 0;
let e = -1;
console.log("Output: " + di);
console.log("");
console.log("");



// Activity 3: FizzBuzz
console.log("Activity 3: FIZZBUZZ");
console.log("Output: ");
let broda = 0;
let otherNum = "";
for(let a = 1; a <= 100; a++){
     if(a % 3 === 0 && a % 5 === 0){
          otherNum = "Fizz and Buzz";
     } else if(a % 3 === 0){
          otherNum = "Fizz";
     } else if(a % 5 === 0){
          otherNum = "Buzz";
     } else {
         otherNum = a;
     }
     console.log(otherNum);
}