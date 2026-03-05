// JavaScript modules are individual files that help organize and structure code into smaller, reusable pieces. They allow developers to export specific functions, variables, classes, or objects from one file and import them into other files, preventing naming conflicts and global scope pollution. 

// Export an "add" function
export function add(a, b) {
  return a + b;
}

// Import an "add" function
import { add } from './math.js';
let result = add(2, 3);

// Export name and age
export const name = "Jesse";
export const age = 40;

// message.js
const message = () => {
  const name = "Jesse";
  const age = 40;
  return name + ' is ' + age + 'years old.';
};

export default message;

// arrow functios with no parameters
// If there are no parameters, parentheses are required.
const hello = () => "Hello World!";


// This will return undefined
const myFunction = (x, y) => { x * y };

// This wull return undefined
const myFunction = (x, y) => return x * y;

// This will return the expected result
const myFunction = (x, y) => { return x * y };

