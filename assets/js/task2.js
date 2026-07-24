const userName = prompt("Введiть iм'я:");
const userSurname = prompt('Введiть прiзвище:');
const userSpecialty = prompt('Введiть вашу спецiальнiсть:');
const userCourse = Number(prompt('Введiть на якому ви курсi:'));
const userAvgScore = Number(prompt('Введiть середнiй бал:'));

const isStudent = prompt('Ви студент? 1 - Так; 2 - Нi :') === '1';

let hasPaid = false;
let isMentor = false;

if (isStudent === true) {
  hasPaid = prompt('Ви оплатили? 1 - Так; 2 - Нi :') === '1';
} else if (isStudent === false) {
  isMentor = prompt('Ви ментор? 1 - Так; 2 - Нi :') === '1';
}

let userAccess = '';

if (isMentor === true || (isStudent === true && hasPaid === true)) {
  userAccess = 'Доступ надано';
} else {
  userAccess = 'Доступу нема';
}

console.group('---Iнформацiя про користувача---');
console.log(
  'ПIБ: ',
  userName + ' ' + userSurname,
  typeof userName,
  typeof userSurname
);
console.log('Спецiальнiсть: ', userSpecialty, typeof userSpecialty);
console.log('Курс: ', userCourse, typeof userCourse);
console.log('Середнiй бал: ', userAvgScore, typeof userAvgScore);
console.log('Статус: ', userAccess);
console.groupEnd();
