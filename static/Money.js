// export default function Money(value, currency = 'usd') {
//   this.value = value
//   this.currency = currency
// }

// Money.prototype.format = function format() {
//   // bad design (pass undefined to the function), but it is js
//   return this.getValue().toLocaleString(undefined, { style: 'currency', currency: this.getCurrency() })
// }

// Money.prototype.getValue = function getValue() {
//   return this.value
// }

// Money.prototype.getCurrency = function getCurrency() {
//   return this.currency
// }

// Money.prototype.exchangeTo = function exchangeTo(newCurrency) {
//   const currency = this.getCurrency()
//   const currentValue = this.getValue()
//   if (currency === newCurrency) {
//     return new Money(currentValue, currency)
//   }

//   const rates = {
//     usd: {
//       eur: 0.7,
//     },
//     eur: {
//       usd: 1.2,
//     },
//   }

//   const newValue = currentValue * rates[currency][newCurrency]
//   return new Money(newValue, newCurrency)
// }

// Money.prototype.add = function add(money) {
//   const currency = this.getCurrency()
//   const convertedMoney = money.exchangeTo(currency)
//   const additionalValue = convertedMoney.getValue()
//   return new Money(this.getValue() + additionalValue, currency)
// }

class Money {
  constructor(value, currency = 'usd') {
    this.value = value
    this.currency = currency
  }

  exchangeTo(newCurrency){
    if (this.currency === newCurrency) {
      return new Money(this.value, this.currency)
    }
    const newValue = this.value * this.constructor.rates[this.currency][newCurrency]
    return new Money(newValue, newCurrency)
  }
}

Money.rates = {
  usd: {
    eur: 0.7,
  },
  eur: {
    usd: 1.2,
  },
}

Money.rates.usd.eur = 0.71

Money.setRate = function setRate(from, to, value) {
  this.rates[from][to] = value
}

Money.setRate('usd', 'gbp', 0.6)

export default Money

