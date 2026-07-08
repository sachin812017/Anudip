let x = parseInt(prompt("Enter first number:"));
let y = parseInt(prompt("Enter second number:"));
let c = parseInt(prompt("Enter third number:"));

if(x == y && y == c){
    console.log("Triangle is Equilateral");
}else if(x == y || y == c || x == c){
    console.log("Triangle is Isosceles");
} else {
    console.log("Triangle is Scalene");
}