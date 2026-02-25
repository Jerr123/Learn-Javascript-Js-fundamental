// function.js
// Learning function on javascript

// function used for do something like make string lower case to stringg uppercas or double a number
// to use function please use verb
// 1. get 
// 2. set
// 3. update
// 4. handle
// 5. generate

// challange
// make function log your name. then call this function

function myName() {
    console.log('Yeremia Krisna')
};

myName();

// challange 
// make function that get argument number
// if number = 0 then log netral
// if number > 0 then log positive
// if number < 0 then log negative

function getNumberType (number) {
    if (number === 0) {
        console.log('netral');
    } else if (number > 0) {
        console.log('positif');
    } else {
        console.log('negative');
    }
}

getNumberType (-0)

// challange 2 parameter
// make function that have 2 parameter (x and y)
// this function will log text with format "x plus y = z"\

function generateXPlusY (x, y) {
    const z = (x + y) 
    console.log(x + ' plus ' + y + ' the result is', + z)
}

generateXPlusY (6, 123)