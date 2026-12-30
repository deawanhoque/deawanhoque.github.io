const screenImage = document.querySelector('.screen');
const choices = document.querySelectorAll('.switch button');
choices.forEach(choice => choice.addEventListener('click', () => {
  if (choice.getAttribute('aria-pressed') === 'true') return;
  choices.forEach(item => item.setAttribute('aria-pressed', String(item === choice)));
  screenImage.parentElement.dataset.model = choice.dataset.model;
  screenImage.src = choice.dataset.img;
  screenImage.alt = choice.dataset.alt;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    screenImage.animate([{opacity:.45, transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}], {duration:320,easing:'ease-out'});
}));
