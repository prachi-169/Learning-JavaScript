//let,const,var
// let cannot be redeclared but can be reassigned 
// const cannot be redcelared and cannot be reassigned
//var can be redecalred and can be resassgined but it is function scooped and can lead to bugs.
//  function scoop is when a variable is only acceceble within the function it is declared in.
// ES6 came in 2015, which introduced const and let which are block scooped.
// we have to give a value to const variable at the time of initialization.
let Fullname="John";
let age=25;
let price=199.90;
let x=null;
let y=undefined;
let isFollow=true;
const pi=3.147;
typeof Fullname;
typeof age;
typeof price;
typeof x;
typeof y;
typeof isFollow;
typeof pi;
console.log("Hello, " + Fullname + "! You are " + age + " years old.");
console.log("The price is $" + price.toFixed(2) + ".");
console.log("x is " + x);
console.log("y is " + y);
console.log("isFollow is " + isFollow);
console.log("pi is " + pi);