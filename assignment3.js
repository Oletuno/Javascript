// ARROW FUNCTIONS
// it is a concise alternative to a traditional function expression in JS introduced .It uses a fat arrow syntax to separate the parameteres from functio and has a unique behaviour

// no parameters
const sayHello = () => "Hello, World!";

// one parameter
const double = n => n * 2;

// multiple parameters
const sum = (a, b) => a + b;

// concise body
const add = (a, b) => a + b;

// block body
const addAndLog = (a, b) => {
  const result = a + b;
  console.log(result);
  return result;
};


// When to Use Arrow Functions
//Arrow functions are particularly useful in the following scenarios: 

//Callbacks: Their concise syntax and lexical this binding make them ideal for array methods like map(), filter(), and reduce(), and for event handlers or asynchronous operations where preserving the correct this context is a common issue with traditional functions.
//Short, one-line functions: They reduce boilerplate code, improving readability. 

function multiply(a,b) { // 'a' and 'b' are parameters
  return 5 * 10;
}

// When calling the function:
let result = multiply(5, 10); 


