const coffeeDrinkMenu = Number(
  prompt(`
  1 — Чай (50 грн)
  2 — Кава (70 грн)
  3 — Сік (60 грн) 
  4 — Вода (30 грн)
  `)
);

let drinkName = '';
let drinkPrice = 0;

switch (coffeeDrinkMenu) {
  case 1:
    drinkName = 'Чай';
    drinkPrice = 50;
    break;
  case 2:
    drinkName = 'Кава';
    drinkPrice = 70;
    break;
  case 3:
    drinkName = 'Сік';
    drinkPrice = 60;
    break;
  case 4:
    drinkName = 'Вода';
    drinkPrice = 30;
    break;
  default:
    alert('ПОМИЛКА! Такого пункту меню не існує');
}

if (drinkName !== '') {
  console.group('===== Замовлення =====');
  console.log('Напій:', drinkName);
  console.log('Вартість:', drinkPrice + ' грн');
  console.groupEnd();
}
