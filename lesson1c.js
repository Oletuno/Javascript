let height = 5.8

console.log(height)

// string
let name = "marcus oletuno"
console.log("the name is: ", name)
 console.log(typeof(name))

//  floating point
// it is no with decimal
let quantity = 35.5
console.log("the quantity of sugar bought is:", quantity)
console.log(typeof(quantity))

// boolean:it returns true or false

let isadult = true
let isregistered = false
console.log("is James an adult " isadult)
console.log("is he registered as a voter", isregistered)

console.log(typeof(isadult))

// undefined:datra type declared but no value assigned to it
let county;
console.log("the county is:", county)
// null data type:it is data type that contains null vcalues
let username = null
console.log("the username is:", username)

// object and array datatype

// a) object data type:store data in key value pairs
let student = {
    name:"victor"
    age:22
    course:"computer science"
    isGraduated:false
}

// how to access the values in an object.
// 1)dot notation
console.log(student.name);  //victor
console.log(student.age)    //22

// 2)bracket notation
console.log(student["course"]); //computer science
console.log(student["isGraduated"]); //false
