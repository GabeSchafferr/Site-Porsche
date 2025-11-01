AOS.init({
  duration: 1000,
  once: true,
});

const button = document.querySelector(".menuIcon");
const menuLateral = document.querySelector(".menu-lateral");
const conteudo = document.querySelector(".conteudo");
const background = document.querySelector(".background");
const backMenu = document.querySelector(".back-menu");

button.addEventListener("click", () => {
  menuLateral.classList.add("active");
  button.classList.add("active");
  background.classList.add("active");
  conteudo.classList.add("active");
});

background.addEventListener("click", () => {
  menuLateral.classList.remove("active");
  button.classList.remove("active");
  background.classList.remove("active");
  conteudo.classList.remove("active");
});

backMenu.addEventListener("click", () => {
  menuLateral.classList.remove("active");
  button.classList.remove("active");
  background.classList.remove("active");
  conteudo.classList.remove("active");
});
