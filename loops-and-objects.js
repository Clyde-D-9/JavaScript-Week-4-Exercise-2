// Create a function called sum. The function will take in a parameter and calculate all the numbers from 0 -> the parameter. You must check if the parameter is an integer first before any calculation is made.

function sum(num){
    
    if (typeof num !== "number" || num % 1 !== 0) {
        return "The value passed is not a number";
    } else {
        let result = 0;

        for (i=0; i <= num; i++){
            result += i;    
    }
    return result;
    }
}
let answer = sum(9);
console.log(answer);

// Create a function called 'factorial' that takes in a number as a parameter. The function will print the factorial of the entered number.

function factorial(number){
    let result = 1;

    for (let i=number; i >= 1; i--){
        result *= i;
    }
    return result;
}

let outcome = factorial(4)
console.log(outcome)

// Create a function called funkyMath. If this function is called with 2 arguments the function will subtract the first from the second. If the function is called with 3 arguments, it will add all 3 numbers together. If the function is  called with 4 arguments, it will add together argument 1 and 2, 3 and 4 separately. Then divide them accordingly.

function funkyMath(num1, num2, num3, num4){

    if (arguments.length === 2) {
        return num2 - num1;
    } 
    else if (arguments.length === 3){
        return num1 + num2 + num3;
    }
    else if (arguments.length === 4) {
        
        let firstTotal = num1 + num2;
        let secondTotal = num3 + num4;

        return firstTotal / secondTotal;
    }
}

console.log(funkyMath(4, 13));
console.log(funkyMath(3, 4, 9));
console.log(funkyMath(23, 27, 9, 10));

// Create a loop that will remove all the odd numbers from the array and add them to a new array.

let numbers = [1, 2, 33, 45, 6, 44];

let evenNumbers = [];

    for(let i=0; i < numbers.length; i++) {
        if (numbers[i] % 2 === 0){
            evenNumbers.push(numbers[i]);
        }

    }
evenNumbers.sort((a, b) => a - b);

console.log(evenNumbers)

// Create an object called 'me' with the properties of first name, last name, age, favourite colour, dream car

let me = {
    firstName: "Clyde",
    lastName: "Davids",
    age: 25,
    favouriteColour: "Purple",
    dreamCar: "Mitsubishi",
}

// Create and add a new property and value of 'favourite food' to the object

me ["favouriteFood"] = "Pizza";

// Delete the age property from the object

delete me.age;