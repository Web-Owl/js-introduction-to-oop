
import _ from 'lodash'

// BEGIN (write your solution here)
class Cart {
  constructor() {
    this.items = []
  }
  addItem(item, count) {
    const items = this.getItems()
    items.push({ item, count })
  }
  getItems() {
    return this.items
  }
  getCount() {
    return _.sumBy(this.getItems(), ({count}) => count);
  }
  getCost() {
    return _.sumBy(this.getItems(), ({item, count}) => item.price * count);
  }
}

export default Cart
// END

const cart = new Cart();
cart.addItem({ name: 'car', price: 3 }, 5);
cart.addItem({ name: 'house', price: 10 }, 2);
cart.getItems().length; // 2
cart.getCost(); // 35
cart.getItems();
console.log(cart.getItems());
// [
//   { item: { name: 'car', price: 3 }, count: 5 },
//   { item: { name: 'house', price: 10 }, count: 2 },
// ]