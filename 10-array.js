// array.js
// Learning array on javascript

// array = [];
// inside array has element.

const usernames = [
    'yandy',
    'dimas',
    'mita',
];

const text = 'ada total ' + usernames.length + ' username'
const hasMita = usernames.includes('mita')
console.log (text)
console.log (hasMita)

//challange
// use usernamae that you use before
// make variable 'newUsernames' that is string
// if 'newUsernames' already has in the array username
// log 'username already taken'
// if not log 'username available'

const newUsernames = 'andhika'

if (usernames.includes(newUsernames)) {
    console.log('usernames already taken')
} else {
    console.log('username available')
}

// the more effective way
// const newUsernames = 'andhika';
// const isTaken = usernames.includes(newUsernames);

// if (isTaken) ....

// challange
// make array about your favFood
// use bracket notation, log text with format
// 'my second favorite food is ..'

const favFood = [
    'meatball',
    'lalapan',
    'ice cream',
    'teler ice',
]

const textFavFood = 'my second favorite food is ' + favFood[1]

console.log(textFavFood)

