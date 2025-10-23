export default class BurgersManager {
  constructor() {
    this.burgers = [
      { id: 1, name: 'Clásica', price: 2500 },
      { id: 2, name: 'Doble Cheddar', price: 3200 },
      { id: 3, name: 'Bacon Deluxe', price: 3500 },
    ];
    this.nextId = 4;
  }

  getBurgers() {
    return this.burgers;
  }

  addBurger(burger) {
    const newBurger = { id: this.nextId++, ...burger };
    this.burgers.push(newBurger);
  }

  deleteBurger(id) {
    this.burgers = this.burgers.filter(b => b.id !== Number(id));
  }
}