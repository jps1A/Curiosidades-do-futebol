const botao = document.getElementById("botaoCuriosidade");
const curiosidade = document.getElementById("curiosidade");

const curiosidades = [
  "A primeira Copa do Mundo foi disputada em 1930, no Uruguai.",
  "O Brasil é o único país que participou de todas as Copas do Mundo.",
  "Um jogo oficial de futebol tem uma bola com circunferência entre 68 e 70 cm.",
  "O cartão vermelho foi usado pela primeira vez na Copa de 1970."
];

botao.addEventListener("click", () => {
  const aleatorio = Math.floor(Math.random() * curiosidades.length);
  curiosidade.textContent = curiosidades[aleatorio];
  curiosidade.classList.toggle("oculto");
});
