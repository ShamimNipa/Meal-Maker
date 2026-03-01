const menu ={
  _meal : '',
  _price: 0,
  set meal(mealToCheck) {
    if (typeof mealToCheck === 'string') {
      this._meal = mealToCheck;
    } else {
      console.log('Meal must be a string.');
    }
  },
  set price(priceToCheck) {
    if (typeof priceToCheck === 'number') {
      this._price = priceToCheck;
    } else {
      console.log('Price must be a number.');
    }
  }
};

menu.meal = 'Grilled Chicken';
menu.price = 18;

console.log(menu);
const meals = ['Pizza', 'Burger', 'Sushi', 'Steak'];
const prices = [8, 10, 15, 20];

const randomIndex = Math.floor(Math.random() * meals.length);

menu.meal = meals[randomIndex];
menu.price = prices[randomIndex];

console.log(menu.todaysSpecial);
