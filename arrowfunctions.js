/* arrow functions is used to shorter form of function. 
As it shown in below  
*/
// Normal function
function add(a, b) {
    return a + b;
}       
console.log(add(2, 3)); // Output: 5

// Arrow function with single parameter
const square = x => x * x;
console.log(square(4)); // Output: 16


// Arrow function with no parameters
const greet = () => console.log("Hello, World!");
greet(); // Output: Hello, World!


// Arrow function with multiple parameters
const multiply = (a, b) => a * b;
console.log(multiply(5, 6)); // Output: 30