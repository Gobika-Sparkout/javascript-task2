//function:reusable block of code, to perform a particular task.
function greet(name){
    console.log("hello " + name);
}
greet("Anu");
greet("Banu");

//another one eg
function area(l,b){
    console.log(l*b);
}
area(10,20);

// another way 
var x=12;
var y=14;
function area(x,y){
    console.log(x*y);
}
area(12,14);

//function expression : stores a function in a variable
var greeting= function(names){
    console.log("Hello , " + names);
}
greeting("Abi");


//parameter: variable is listed inside the paranthesis() in a function , 
 // used to receive a value when function is called
const multiple = (a, b) => {
    console.log(a * b);
}
multiple(2, 3);

//return statement: send a value from the function.
function sub(a, b){
    return a-b;
}
console.log(sub(14, 12));
// let result =sub(14, 12);
// console.log(result);

