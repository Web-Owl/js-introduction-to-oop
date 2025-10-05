const each = (coll, callback) => {
  coll.forEach(item => {
    callback.call(item)
  });
}


const objects = [
  { name: 'Karl' },
  { name: 'Mia' },
];
each(objects, function callback() {
  this.name = this.name.split('').reverse().join('');
});

console.log(objects);

// teacher

// BEGIN
export default (objects, callback) => objects.forEach(object => callback.call(object))
// END