//object: store a key-value-paris,these property values are stored inside an object--property name=value.
let car={
    name:'Toyota', model:'corolla', year:2020
};
console.log(car["model"]); //bracket 
console.log(car.name);

//add one property
car.color=("black");
console.log(car);

//delete one property
delete car.model;
console.log(car);

//object methods: methods are function inside an object
let person={
    name:"Anu", age:25, gender:"male",
    greet:function(){
        console.log(this.gender, this.name);
    }
}
person.greet();