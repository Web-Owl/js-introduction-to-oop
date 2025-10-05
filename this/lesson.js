// Определение стрелочной функции и присваивание константе
const f = () => 'i am an arrow function';

// Определение обычной анонимной функции
function() {
  return 'i am a regular function without name';
}

// Определение обычной именованной функции
function f() {
  return 'i am a regular function with name';
}

const company = { name: 'Hexlet' }
// Создание функции, которая сразу же присваивается свойству getName и становится методом
company.getName = function () {
  return 'Hexlet'
}

// Вызов метода
company.getName() // "Hexlet"


// При создании объекта
const obj = {
  getName: function () {
    return 'Hexlet'
  },
}

// Через присваивание константы
const company = { name: 'Hexlet' }

function getHexlet() {
  return 'Hexlet'
};
// Имя не принципиально
company.getName = getHexlet

company.getName() // "Hexlet"

company.getName() // "Hexlet"
company.name = 'Hexlet Plus'
// Имя поменяли, но очевидно, что возврат остался прежний
company.getName() // "Hexlet"

const company = { name: 'Hexlet', employees: [] }
company.getName = function getName() {
  return this.name
}

company.getName() // "Hexlet"
company.name = 'Hexlet Plus'
company.getName() // "Hexlet Plus"

company.setName = function setName(name) {
  this.name = name
}

company.getName() // "Hexlet"
company.setName('Hexlet Plus')
company.getName() // "Hexlet Plus"

// Добавление нового сотрудника
company.addEmployee = function addEmployee(user) {
  // Важно, что на момент вызова, employees уже добавлен в company
  this.employees.push(user)
}

const user = { name: 'Petya' }
company.addEmployee(user)
company.employees // [{ name: 'Petya' }]

// Или через метод

company.getEmployees = function () {
  return this.employees
}

company.getEmployees() // [{ name: 'Petya' }]

const company1 = { name: 'Hexlet', getName: function getName() { return this.name } }
const company2 = { name: 'Hexlet Plus' }

company1.getName() // "Hexlet"

company2.getName = company1.getName

// В обоих случаях одна и та же функция
company2.getName() // "Hexlet Plus"
company1.getName() // "Hexlet"

const sayHi = () => 'Hi!'
sayHi.call() // "Hi!"

const getName = function getName() {
  return this.name
}

const company1 = { name: 'Hexlet' }
// Функция вызывается напрямую, она не является методом
getName.call(company1) // "Hexlet"

const company2 = { name: 'Hexlet Plus' }
getName.call(company2) // "Hexlet Plus"

const company = { name: 'Hexlet', getName: function getName() { return this.name } }

const company = {
  name: 'Hexlet',
  country: {
    name: 'Finland',
    getName: function getName() {
      return this.name
    },
  },
}

console.log(company.country.getName()) // => ?

const { country } = company
console.log(country.getName()) // "Finland"

const company = {
  name: 'Hexlet',
  getName() {
    return this.name
  },
  // То же самое что
  // getName: function getName() {
  //   return this.name;
  // },
}