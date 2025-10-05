const printer = {
  name: 'Hexlet',
  print(greeting = 'hello') {
    console.log(`${greeting}, ${this.name}`)
  },
}

const print = printer.print
// Где-то внутри setTimeout
print()

// Прямой запуск
printer.print() // => "hello, Hexlet"

// setTimeout(printer.print, 1000)

setTimeout(() => printer.print(), 1000)

// Или без setTimeout
const fn = () => printer.print()
// Все работает потому что print() вызывается из printer
fn() // => "hello, Hexlet"


// Оборачивание в функцию помогает передать какие-то данные внутрь
const value = 'hi'
setTimeout(() => printer.print(value), 1000)
// => "hi, Hexlet"


// Контекстом является тот же объект printer, в котором определен метод
// Это довольно странно выглядит, но жизнь — сложная штука
// bind вызывается на функции и возвращает функцию
const boundPrint = printer.print.bind(printer)

// Теперь можно так
boundPrint() // => "hello, Hexlet"
setTimeout(boundPrint, 1000)
// Через секунду
// => "hello, Hexlet"

// Можно вызывать bind прямо по месту
// так как возвращается функция
setTimeout(printer.print.bind(printer), 1000)
// hello, Hexlet

setTimeout(printer.print.bind(printer, 'hi'), 1000)
// Через секунду
// => "hi, Hexlet"

const print1 = printer.print
print1.bind(printer)('hi') // => "hi, Hexlet"

// func.apply(thisArg, [ argsArray])
print.apply(printer, ['hi']) // hi, Hexlet

// func.call([thisArg[, arg1, arg2, ...argN]])
print.call(printer, 'hi') // hi, Hexlet

// Если контекста нет, то передают null
const numbers = [1, 10, 33, 9, 15]
const max = Math.max.apply(null, numbers) // 33

const numbers1 = [1, 10, 33, 9, 15]
const max1 = Math.max.call(null, ...numbers1) // 33