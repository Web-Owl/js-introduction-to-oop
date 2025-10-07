// @ts-check
// BEGIN (write your solution here)
function Money(value, currency = 'usd') {
  this.value = value;
  this.currency = currency;
}

Money.prototype.getValue = function() {
  return this.value;
};

Money.prototype.getCurrency = function() {
  return this.currency;
};

Money.prototype.exchangeTo = function(newCurrency) {
  if (this.currency === newCurrency) {
    return new Money(this.value, this.currency);
  }
  const rates = {
    usd: { eur: 0.7 },
    eur: { usd: 1.2 },
  };
  const rate = rates[this.currency][newCurrency];
  const newValue = this.value * rate;
  return new Money(newValue, newCurrency);
};

Money.prototype.add = function(otherMoney) {
  const otherInThisCurrency = otherMoney.exchangeTo(this.currency);
  const sum = this.value + otherInThisCurrency.getValue();
  return new Money(sum, this.currency);
};

Money.prototype.format = function() {
  return this.value.toLocaleString(undefined, {
    style: 'currency',
    currency: this.currency.toUpperCase(),
  });
};

export default Money;
// END


// Teacher
export default function Money(value, currency = 'usd') {
  this.value = value
  this.currency = currency
}

Money.prototype.format = function format() {
  // bad design (pass undefined to the function), but it is js
  return this.getValue().toLocaleString(undefined, { style: 'currency', currency: this.getCurrency() })
}

Money.prototype.getValue = function getValue() {
  return this.value
}

Money.prototype.getCurrency = function getCurrency() {
  return this.currency
}

Money.prototype.exchangeTo = function exchangeTo(newCurrency) {
  const currency = this.getCurrency()
  const currentValue = this.getValue()
  if (currency === newCurrency) {
    return new Money(currentValue, currency)
  }

  const rates = {
    usd: {
      eur: 0.7,
    },
    eur: {
      usd: 1.2,
    },
  }

  const newValue = currentValue * rates[currency][newCurrency]
  return new Money(newValue, newCurrency)
}

Money.prototype.add = function add(money) {
  const currency = this.getCurrency()
  const convertedMoney = money.exchangeTo(currency)
  const additionalValue = convertedMoney.getValue()
  return new Money(this.getValue() + additionalValue, currency)
}