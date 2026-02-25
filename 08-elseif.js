// else if.js
// Learning else if on javascript

// challange
// make a variable number
// depend on the value of the variable and log the tect if the number
// ones, tens, hundreds and if the number more than hundreds then log the number instead

// example
// 14 log 'tens'
// 5 log 'ones'
// 1000 log '1000'

const number = 9999;

if (number < 10) {
    console.log('ones')
} else if (number < 100) {
    console.log ('tens')
} else if (number < 1000) {
    console.log ('hundreds')
} else {
    console.log (number)
};