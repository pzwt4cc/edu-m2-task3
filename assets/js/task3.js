const coffeeDrinkMenu = Number(
  prompt(`
  1 — Чай (50 грн)
  2 — Кава (70 грн)
  3 — Сік (60 грн) 
  4 — Вода (30 грн)
  `)
);

switch (coffeeDrinkMenu) {
  case 1:
    console.group('===== Замовлення =====');
    console.log('Напій: Чай');
    console.log('Вартість: 50 грн');
    console.groupEnd();
    break;
  case 2:
    console.group('===== Замовлення =====');
    console.log('Напій: Кава');
    console.log('Вартість: 70 грн');
    console.groupEnd();
    break;
  case 3:
    console.group('===== Замовлення =====');
    console.log('Напій: Сік');
    console.log('Вартість: 60 грн');
    console.groupEnd();
    break;
  case 4:
    console.group('===== Замовлення =====');
    console.log('Напій: Вода');
    console.log('Вартість: 30 грн');
    console.groupEnd();
    break;
  default:
    alert('ПОМИЛКА! Такого пункту меню не існує');
    break;
}
