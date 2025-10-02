const balloons = document.querySelectorAll('.balloon');
const blackboard = document.querySelector('.blackboard');

balloons.forEach(balloon => {
  // Posición aleatoria inicial
  balloon.style.top = Math.random() * 60 + '%';
  balloon.style.left = Math.random() * 80 + '%';

  balloon.addEventListener('click', () => {
    const letter = document.createElement('div');
    letter.textContent = balloon.dataset.text;
    letter.className = 'dragging';
    letter.style.left = balloon.style.left;
    letter.style.top = balloon.style.top;
    document.body.appendChild(letter);
    balloon.style.display = 'none';

    // Drag manual
    letter.onmousedown = function(event) {
      event.preventDefault();
      let shiftX = event.clientX - letter.getBoundingClientRect().left;
      let shiftY = event.clientY - letter.getBoundingClientRect().top;

      function moveAt(pageX, pageY) {
        letter.style.left = pageX - shiftX + 'px';
        letter.style.top = pageY - shiftY + 'px';
      }

      function onMouseMove(event) {
        moveAt(event.pageX, event.pageY);
      }

      document.addEventListener('mousemove', onMouseMove);

      letter.onmouseup = function() {
        document.removeEventListener('mousemove', onMouseMove);
        letter.onmouseup = null;

        // Si se suelta sobre la pizarra
        const boardRect = blackboard.getBoundingClientRect();
        const letterRect = letter.getBoundingClientRect();
        if (
          letterRect.bottom > boardRect.top &&
          letterRect.top < boardRect.bottom &&
          letterRect.left > boardRect.left &&
          letterRect.right < boardRect.right
        ) {
          blackboard.textContent += ' ' + letter.textContent;
          letter.remove();
        }
      };
    };
  });
});
