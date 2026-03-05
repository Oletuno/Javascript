// PARAMETERS
//they are values that get passed as arguments when we invoke a function
// they help us to create functions that 

function greeting(name){
    console.log("Hello", name, "how have you been")
}

greeting("Marcus Oletuno")
greeting("jamleck kamau")
greeting("KIARIE")

console.log("=======================")
// function with parameters to calculate sum of 2 nos

function addition(number1, number2){
    sum = number1 + number2
    console.log("the sum of the number is :", sum)
}


addition(45,60)


function multiply(number1, number2){
    area = number1 * number2
    console.log("the area of the field is:", area)

}

multiply(20,12)

function simple interest(principle, rate,  time) {
        simple interest = (principle *rate  * time) / 100
        console.log("the simple interest is:", simple interest)
    }

    simple interest(1000, 5, 2)

