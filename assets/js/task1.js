const price = Number(prompt('Введiть цiну товару:'));
const count = Number(prompt('Введiть кiлькiсть товару:'));
const totalPrice = price * count;

let percentSale = 0;

if (totalPrice >= 500 && totalPrice < 800) {
  percentSale = 0.03;
} else if (totalPrice >= 800) {
  percentSale = 0.05;
} else {
  percentSale = 0;
}

const priceSale = totalPrice * percentSale;
const priceInSale = totalPrice - totalPrice * percentSale;

console.group('---Про замовлення---');
console.log('Сума без знижки:', totalPrice);
console.log('Сума знижки:', priceSale);
console.log('Сума до сплати:', priceInSale);
console.groupEnd();
