class User {
  constructor(name) {
    this.name = name;
  }

  name() {
    return this.name;
  }
}

const user = new User('Tirion');
console.log(user.name()); // => ?