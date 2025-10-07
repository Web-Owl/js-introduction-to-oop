class Company {
  employees = []
  constructor(name, email) {
    this.name = name
    this.email = email
    this.employees = []
  }

  getName() {
    return this.name
  }

  getEmail() {
    return this.email
  }

  setEmail(newEmail) {
    this.email = newEmail
  }
  getEmployees() {
    return this.employees
  }
}


const company = new Company('Hexlet')
console.log(company.getName())

company.getEmployees() // []

function Company1() {
  this.employees = []
}
const company1 = new Company1()
console.log(company.getEmployees()) // []

Company.prototype.greeting = function greeting() {
  return `Hello, ${this.name}!`
}

console.log(company.greeting()) // => "Hello, Hexlet!"