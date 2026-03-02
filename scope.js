//scope:in where a variable can be used
var name="John";   //decleared globally
function greet(){
    console.log(name);
}
greet();

//global scope: a variable can be access outside in the function
let age=21;
function greeting(){
    console.log(age);
}
greeting();

//using function expression
const add = (a, b) =>{
    console.log(a + b);
}
add(2, 5);

//using return
function div(c, d){
    return c/d;
}
let res= div (12, 3);
console.log(res);

//function scope r local scope: it can be accessed inside the function
function sub(){
    let names="Ambi";
    console.log(names);
}
sub();

//block scope: only declared with const or let inside the function, var can declared outside the function.
if(true){
    let message="hello";
    console.log(message);
}

function divider(){
    const vote=18;
    console.log(vote);
}
divider();