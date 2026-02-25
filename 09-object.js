// object.js
// Learning object on javascript

// object = {}
// inside object theres a propety and inside property theres a key and value 
// example 
// const = product {name: 'banana', cost: 25000}

// accessing propeties
// 1. dot notation (.) this focus for now
// 2. bracket notation ([])

// chalange
// make an object 'person' with thesae property
// name (string)
// age (number)
// years date (number)
// has job or not (boolean)


const person = {
    personName: 'andhika pratama',
    personAge: 25,
    dateOfBirth: 2000,
    hasJob: false
}

const text = person.personName + ' ' + 'lahir pada tahun ' + person.dateOfBirth

console.log (person.personAge)
console.log (person.hasJob)
console.log (text)
