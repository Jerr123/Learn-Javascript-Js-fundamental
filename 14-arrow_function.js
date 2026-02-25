// arrow function
// learn arrow function on javascript

// arrow function is alternative way to write function
// => is return
// cna write without {}

// challange
// rewrite these to arrow function

// function sayBye(name) {
//    console.log('bye, ' + name);
// };

// function add(x, y) {
//     return x + y;
// };

const sayBye = (name) => {
    console.log('bye, ' + name)
};

const add = (x, y) => {
    return x + y;
}

// challange 2
// make arrow function with 2 argument that are a name (string) and age (number)
// this function must return string with format '__ is age __'
// dont use braces and keyword return

const name = 'jerry'
const age = 24

const nameAge = (name, age) => name + ' ' + age + ' years old.'

const newText = nameAge ('jerry', 24);
console.log(newText)