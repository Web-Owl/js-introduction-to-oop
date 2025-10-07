class MoneyWithStatic {
  static rates = {
    usd: {
      eur: 0.7
    },
    eur: {
      usd: 1.2
    }
  }
  static setRate(from, to, value) {
    this.rates[from][to] = value
  }

  constructor(value, currency = 'usd') {
    this.value = value
    this.currency = currency
  }
  exchangeTo(newCurrency) {
    if (this.currency === newCurrency) {
      return new MoneyWithStatic(this.value, this.currency)
    }
    const newValue = this.value * this.constructor.rates[this.currency][newCurrency]
    return new MoneyWithStatic(newValue, newCurrency)
  }
  getValue() {
    return this.value
  }
}

export default MoneyWithStatic

const money1 = new MoneyWithStatic(100)
console.log(money1.getValue()) // => 100
// Не меняет сам money1
console.log(money1.exchangeTo('eur').getValue()) // 70
console.log(money1.getValue()) // => 100