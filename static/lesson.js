import Money from "./Money.js"

const money1 = new Money(100)
money1.getValue() // 100
money1.format() // "$100"
// Не меняет сам money1
money1.exchangeTo('eur').getValue() // 70

const money2 = new Money(200, 'eur')
const money3 = money2.add(money1) // 270

class MoneyWithStatic {
  static rates = {
     usd: {
      eur: 0.7,
    },
    eur: {
      usd: 1.2,
    },
  }

  static setRate(from, to, value) {
    this.rates[from][to] = value
  }
}

MoneyWithStatic.rates.usd.eur // 0.7
MoneyWithStatic.setRate('usd', 'eur', 0.8)
MoneyWithStatic.rates.usd.eur // 0.8