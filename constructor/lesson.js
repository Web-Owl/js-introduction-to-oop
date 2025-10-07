// Реальное устройство будет значительно сложнее
// файл: company.js

// Конструктор (в общем смысле этого слова)
const make = (name, website) => {
  return { name, website }
}

// Селекторы
const getName = company => company.name
const getWebsite = company => company.website

import { make, getName } from './company.js'

const company = make('Hexlet', 'https://hexlet.io')
console.log(getName(company)) // Hexlet

// инкапсюляция

// Реальное устройство будет значительно сложнее
// файл: company.js

const make = (name, website) => {
  return {
    name,
    website,
    getName() {
      return this.name
    },
    getWebsite() {
      return this.website
    },
  }
}

import { make } from './company.js'

const company = make('Hexlet', 'https://hexlet.io')
console.log(company.getName()) // Hexlet

function getName() {
  return this.name
}

function getWebsite() {
  return this.website
}

// С точки зрения использования ничего не поменялось, но зато перестали копироваться функции.
const make = (name, website) => {
  return {
    name,
    website,
    getName,
    getWebsite,
  }
}


// Такую функцию принято называть конструктором (хотя технически это обычная функция с контекстом)
// Конструкторы пишутся с заглавной буквы
function Company(name, website) {
  this.name = name
  this.website = website
  // Методы по-прежнему определены снаружи как обычные функции
  this.getName = getName
  this.getWebsite = getWebsite
}

const company = new Company('Hexlet', 'https://hexlet.io')
console.log(company.getName()) // Hexlet

// Упрощенная иллюстрация работы new внутри интерпретатора при таком вызове:
// new Company();

const obj = {}
Company.bind(obj)(name, website) // этот вызов просто наполнил this (равный obj) нужными данными
return obj


// Специальный синтаксис создания массивов
// Массивы это объекты, вспомните свойство length
const numbers = [10, 3, -3, 0] // литерал

// Объектный способ создания через конструктор
// Результат ниже эквивалентен тому что происходит выше
const numbers = [10, 3, -3, 0]

// У дат нет литералов, они создаются как объекты
const date = new Date('December 17, 1995 03:24:00')
// У дат очень много методов
date.getMonth() // 11, в JS месяцы нумеруются с нуля

// Так можно создавать даже функции
// Последний аргумент это тело, все предыдущие – аргументы
const sum = new Function('a', 'b', 'return a + b')
sum(2, 6) // 8

const f = () => {}
// TypeError: function is not a constructor
const obj = new f()