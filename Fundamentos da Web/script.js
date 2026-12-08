const botao = document.querySelector("#botao-curtir");
const contador = document.querySelector("#contador");
let curtidas = 0;

botao.addEventListener("click", () => {
  curtidas = curtidas + 1;
  contador.textContent = curtidas + " curtidas";
});
