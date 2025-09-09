onload = () => {
  document.body.classList.remove("container");

  const nombre = document.querySelector('.nombre-isabel');

  if (nombre) {
    nombre.addEventListener('click', () => {
      for (let i = 0; i < 10; i++) {
        const heart = document.createElement('span');
        heart.innerHTML = "💙";
        heart.style.position = "absolute";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = Math.random() * window.innerHeight + "px";
        heart.style.fontSize = Math.random() * 24 + 16 + "px";
        heart.style.animation = "flotarCorazon 3s linear forwards";
        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 3000);
      }
    });
  }
};