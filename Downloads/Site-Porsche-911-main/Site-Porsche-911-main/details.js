const detailsButtons = document.querySelectorAll(".titulo");
const conteudos = document.querySelectorAll(".conteudo");
const backDetails = document.querySelectorAll(".backDetails");
const details = document.querySelectorAll(".details");

detailsButtons.forEach((button, index) => {
  button.addEventListener("click", function() {
    const conteudo = conteudos[index]; // Seleciona o conteúdo correspondente

    if (conteudo.style.display === "none" || conteudo.style.display === "") {
      conteudo.style.display = "block";
      button.classList.add("ativo"); // adiciona rotação no ícone
    } else {
      conteudo.style.display = "none";
      button.classList.remove("ativo");
    }
  });
});

backDetails.addEventListener("Click", () => {
    details.classList.remove("active");
})
