const boton = document.querySelector('#boton-gracias');
const mensaje = document.querySelector('#mensaje');

boton.addEventListener('click', () => {
  mensaje.textContent = '¡Gracias por visitar mi página!';
});
