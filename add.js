// let num1 = 5;
// let num2 = 10;
// let sum = num1 + num2;
// console.log("The sum is: " + sum);

function factorial(n){
    if(n == 0 || n === 1) {
        return 1;
    } else {    
        let result = 1; 
        for(let i = 2; i <= n; i++){
            result *= i;
        }  
        return result; 
}
}
let number = 5;
let fact = factorial(number);
console.log("The factorial of " + number + " is: " + fact);