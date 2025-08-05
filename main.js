const politra1 = document.querySelectorAll('.politra1 .button');
const politra2 = document.querySelectorAll('.politra2 .button');
const items = document.querySelectorAll('.item');

const background = ['red', 'pink', 'blue', 'green', 'white'];
const square = ['red', 'pink', 'blue', 'green', 'white'];

politra1.forEach((button, i) => {
  button.style.background = background[i];
  button.addEventListener('click', () => {
    document.body.style.background = background[i];
  });
});


politra2.forEach((button, i) => {
  button.style.background = square[i];
  button.addEventListener('click', () => {
    for (let j = 0; j < 8; j++) {
      items[j].style.background = square[i];
    }
  });
});