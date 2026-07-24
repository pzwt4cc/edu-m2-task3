const userName = prompt("Введiть iм'я:");
const userSurname = prompt('Введiть прiзвище:');
const userSpecialty = prompt('Введiть вашу спецiальнiсть:');
const userCourse = Number(prompt('Введiть на якому ви курсi:'));
const userAvgScore = Number(prompt('Введiть середнiй бал:'));

console.group('---Iнформацiя про користувача---');
console.log('ПIБ:', userName + ' ' + userSurname, typeof userName, typeof userSurname);
console.log('Спецiальнiсть:', userSpecialty, typeof userSpecialty);
console.log('Курс', userCourse, typeof userCourse);
console.log('Середнiй бал:', userAvgScore, typeof userAvgScore);
console.groupEnd();
