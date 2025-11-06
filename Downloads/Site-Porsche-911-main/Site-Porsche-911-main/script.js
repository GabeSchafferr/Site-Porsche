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

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("background-Img");

  const imagens = [
    "./assets/home-img.jpg",
    "./assets/home-img-2.jpg",
    "./assets/home-img-3.jpg" /* função trocar imagens header */,
  ];

  let indice = 0;

  function trocarImagem() {
    indice = (indice + 1) % imagens.length;
    header.style.backgroundImage = `url(${imagens[indice]})`;
  }

  // define a primeira imagem
  header.style.backgroundImage = `url(${imagens[0]})`;

  // troca a cada 5 segundos
  setInterval(trocarImagem, 5000);
});
