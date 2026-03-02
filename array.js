//Array:stores a multiple value in single variable, it can be any datatypes
let fruit=['Apple','Mango','Cherry','Graphs']
    console.log(fruit[2]);

//Any datatype
let mixed=[10,"Anu",true]
    console.log(mixed[1]);

//push:add one element at end
fruit.push("orange");
console.log(fruit);

//pop:remove element at end 
fruit.pop();
console.log(fruit);

//add one element at beggining
fruit.unshift("Guava");
console.log(fruit);

//remove element at beggining
fruit.shift();
console.log(fruit);

//reversing order
fruit.reverse();
console.log(fruit);

//slice an array: take a pat of an array and make a new array without changing the original array
let newfruit=fruit.slice(0,1);
console.log(newfruit);   //output: ["Mango"]

//indexof: tells the position of an array
console.log(fruit.indexOf('Mango'));
console.log(fruit.indexOf('banana')); //if the element is not found it will returns -1

//map():Transform every item in an array and return a new array
let numbers=[1,2,3,4];
let result=numbers.map(numbers => numbers * 2);
console.log(result);

//in normal method:
let no=[1,2,3,4];
function multiplybythree(num){
    return num * 3;
}
let results=no.map(multiplybythree);
console.log(results);

//filter():select only the items  that will meet a conditions and return an new array
let nos=[2,3,4,5,6,7,8];
let even=nos.filter(nos => nos % 2===0);
console.log(even);

//number greater than 3
var odd=[1,2,3,4,5,6,7];
function greaterthanthree(nums){
    return nums > 3;
}
let output=odd.filter(greaterthanthree);
console.log(output);

//reduce():combine all items into a single value
let array=[1,2,3,4,5,6,7,8];
let sum=array.reduce(function(acc , num){
    return acc + num;
},0);
console.log(sum);