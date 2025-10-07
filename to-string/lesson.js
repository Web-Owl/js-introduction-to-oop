const company = { name: 'Hexlet' }
company.toString() // "[object Object]"
// Использование объекта в строке приводит к автоматическому вызову
console.log(`I love ${company}!`) // "I love [object Object]!"

const company1 = {
  name: 'Hexlet',
  toString() {
    return this.name
  },
}

company1.toString() // "Hexlet"
console.log(`I love ${company1}!`) // "I love Hexlet!"

function Company(name) {
  this.name = name
};

Company.prototype.toString = function toString() {
  return this.name
}

const company2 = new Company('Hexlet')
console.log(`I love ${company2}!`) // "I love Hexlet!"

console.log(JSON.stringify(company)) // => '{"name":"Hexlet"}'