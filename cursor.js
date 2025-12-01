const cursorDot = document.querySelector('.cursor-dot');
const clickRing = document.querySelector('.click-ring');

// Move cursor dot
document.addEventListener('mousemove', (e) => {
  cursorDot.style.left = `${e.clientX}px`;
  cursorDot.style.top = `${e.clientY}px`;

  clickRing.style.left = `${e.clientX}px`;
  clickRing.style.top = `${e.clientY}px`;
});

// Click ripple
document.addEventListener('click', () => {
  clickRing.classList.remove('active'); // reset animation
  void clickRing.offsetWidth; // force reflow so animation can re-trigger
  clickRing.classList.add('active');
});
