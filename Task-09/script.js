const box = document.getElementById('drag-box');

let isDragging = false;
let offsetX, offsetY;

box.addEventListener('mousedown', (e) => {
  isDragging = true;
  
  // Курсордың қорап ішіндегі орнын дәл есептеу
  offsetX = e.clientX - box.offsetLeft;
  offsetY = e.clientY - box.offsetTop;
  
  // Жылжыту кезінде ескі анимациялар кедергі келтірмеуі үшін
  box.style.transition = 'none';
});

document.addEventListener('mousemove', (e) => {
  if (!isDragging) return;

  // Жаңа орынды есептеу
  let x = e.clientX - offsetX;
  let y = e.clientY - offsetY;

  // Қорапты жылжыту
  box.style.left = `${x}px`;
  box.style.top = `${y}px`;
});

document.addEventListener('mouseup', () => {
  isDragging = false;
  // Жібергенде қайтадан "grab" стиліне келеді
  box.style.cursor = 'grab';
});