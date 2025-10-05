function make1(numer, denom) {
	return {
		numer,
		denom,
		setNumer(newNumer) {
			this.numer = newNumer
		},
		getNumer() {
			return this.numer
		},
		setDenom(newDenom) {
      this.denom = newDenom
		},
		getDenom() {
			return this.denom
		},
		toString() {
			return `${this.getNumer()}/${this.getDenom()}`
		},
		add(rational) {
			const { numer: numer1, denom: denom1 } = this
			const { numer: numer2, denom: denom2 } = rational;

			return make1(numer1 * denom2 + numer2 * denom1, denom1 * denom2)
		}
	}
}

// teacher

// BEGIN
const make = (numer, denom) => ({
  numer,
  denom,
  setNumer(newNumer) {
    this.numer = newNumer
  },
  setDenom(newDenom) {
    this.denom = newDenom
  },
  getNumer() {
    return this.numer
  },
  getDenom() {
    return this.denom
  },
  toString() {
    return `${this.getNumer()}/${this.getDenom()}`
  },
  add(rational) {
    const newNumer = this.getNumer() * rational.getDenom() + rational.getNumer() * this.getDenom()
    const newDenom = this.getDenom() * rational.getDenom()
    return make(newNumer, newDenom)
  },
})

export default [make, make1]