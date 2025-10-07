const obj = {
  sayHello: () => console.log('hello!'),
}

obj.sayHello()

'hexlet'.toUpperCase() // "HEXLET"

const name = new String('hexlet')
console.log(`${name}`) // "hexlet"

// Его можно вызвать самостоятельно
name.valueOf() // "hexlet"

const number = new Number(100)
number.valueOf() // 100
console.log(number.valueOf());
const bool = new Boolean(true)
bool.valueOf() // true
const newName = `${number + 0} is a big number` // "100 is a big number!"

number.valueOf = () => 99999
console.log(newName);