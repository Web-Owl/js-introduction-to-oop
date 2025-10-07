function Company(name, email) {
  this.name = name
  this.email = email
};


Company.prototype.getName = function getName() {
  return this.name
}

Company.prototype.getEmail = function getEmail() {
  return this.email
}

Company.prototype.setEmail = function setEmail(newEmail) {
  this.email = newEmail
}

const company = new Company('Hexlet')

console.log(company.getName());