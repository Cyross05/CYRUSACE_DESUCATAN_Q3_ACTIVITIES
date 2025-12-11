// //console.log("Welcome, to thr JavaScript World!");

// //Change text Content
// document.getElementById("btnText").addEventListener("click", function(){
//     document.getElementById("demo").textContent = "Hello, JavaScript!";
// });

// //Chamge Text Color
// document.getElementById("btnColor").addEventListener("click", function (){
//     document.getElementById("myDiv");
//     myDiv.style.color = "blue";
// });

// //Show and hide div
// document.getElementById("btnHide").addEventListener("click", function (){
//     document.getElementById("myDiv").style.display = "none";
// });
// document.getElementById("btnShow").addEventListener("click", function(){
//     document.getElementById("myDiv").style.display = "block"
// });

// //Change image source
// document.getElementById("btnImage").addEventListener("click", function(){
//     const img = document.getElementById("myImage");
//     img.src = img.src.includes("./image/img1.png") ?
//         "./image/img1.png" : "./image/img2.png";
// });

// //shor alerts
// document.getElementById("btnAlert").addEventListener("click", function(){
//     alert("Welcome to JavaScript hehe");
// });
// console.log("script loaded successfully!");
// const btn = document.getElementById('btn');
// btn.onclick = function(){
//     console.log('Button clicked!');
//     console.log('galing naman!')}


//     const input = document.getElementById('nameInput');
//     const greeting = document.getElementById('greeting');

//     input.addEventListener('input', () => {
//         greeting.textContent = 'Welcome to JavaScript! '
//     });

//     document.addEventListener('keydown', (event) => {
//         console.log('ang pinidot mo ay: ' + event.key);
//     })

     //Control Flow in JavaScript 
     //conditional statements (if/else/else-if)


//      //checking if the user is old enough to enter your site
//      const userAge = 19;
//      if (userAge >= 18){
//           console.log("Welcome to my site!");
//           // code block to be executed if condition is true
//      }else{
//           console.log("Sorry, you must be at less 18 years old above");
//      }
//      // grading system
//      const score = 98;
//      if(score >= 98){
//           console.log("With Highest Honors");
//      }else if(score >= 95){
//           console.log("With High Honors");
//      }else if(score >= 90){
//           console.log("With Honors");
//      }else{
//           console.log("Congratulations for doing your best");
//      }
//      //Switch Statements

// //Loops in JavaScript
// //#1 For Loop


// console.log("For Loop: ");
// for(let i = 0; i >= 5; i++){
     
//      console.log("Welcome to JavaScript!");
// }

// //#2 While Loop
// let j = 0;
// while(j < 5){
//      console.log("While Loop: ");
//      j++;
// }

// //#3 Do-While Loop
// let k = 0;
// console.log("Do-While Loop: ");
// do{
//      console.log("Welcome to JavaScript!");
//      k++;
// }while(k < 5);


// //#4 Nested For-Loop Part I
// for(let l = 0; l < 5; l++){
//      for(let m = 0; m < 5; m++){
//           console.log("Nested For-Loop PI")
//      }
//      console.log(" ")
// }


// //#5 Nested For-Loop Part II
// for(let l = 0; l < 3; l++){
//      for(let m = 0; m < 3; m++){
//           console.log("Nested For-Loop");
//           for(let n = 0; n < 3; n++){
//                console.log("Nested For-Loop")
//           }
//           console.log(" ")
//      }
//      console.log(" ")
// }


// //#6 If and Loop Statement
// for(let p = 0; p <= 10; p++){
//      if(p % 2 === 0){//check if even
//           console.log(p + " is even");
//      } else {
//           console.log(p + " is odd");
//      }
// }


// Example JavaScript Array
const cars = ["Honda", "Toyota", "Ford"];
// cars[0] = "Honda";
// cars[1] = "Toyota";
// cars[2] = "Ford";

//Adding and Removing elements
cars.push("Chevrolet");
cars.pop("Toyota");
//getting the number of elements
console.log(cars.length);


//Looping through an Array
const fruits = ["Apple", "Banana", "Orange", "Mango"];

for(let i = 0; i <= fruits.length -1; i++){
  console.log("Fruit #", i," ",fruits[i]);
};

//Mixing Elements Types;
const mixedArr = [12, "Hello", true, 95, 54, "World"];
console.log(mixedArr.length);

// using for loop vs for each
let scores = [90, 85, 78, 92, 88];
// using for loop
for(let j = 0; j < scores.length; j++){
     console.log("Index ", j, ":", scores);
};

// using for loop value only method
for(let score of scores){
     console.log("Scores: ", scores);
     let sum = 0;
 sum += score; 
//  sum = sum + score
let average = sum / scores. length;
// getting average
console.log("Sum: ", sum);
console.log("Average: ", average);

};

// using forEach Method
scores.forEach(function(scores, index){
   console.log("Index ", index, ":", score);

});

// searching Array
const colors = ["red", "blue", "green", "yellow"];
console.log(colors.indexOf("green"));
console.log(colors.includes("red"));

// using splice
// remove 1 element at index 1 and add "Black" at imdex 1
colors.splice(1,1, "Black")
console.log(colors);

// using map, filter, and reduce
const age = [18, 22, 16, 25, 30, 15];
console.log(age);

// map trasform each element
let ageNextYear = age.map(function(age){
     return age + 1;

});
console.log(ageNextYear);
// filter elements based on condition
let adultAges = age.filter(function(age){
     return age >= 18;
});
console.log(adultAges);

// reduce to get sum of all ages
let ageTotal = age.reduce(functiom(total, age){

});