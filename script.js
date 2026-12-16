const botao = document.querySelector("#botao");
const paragrafo = document.querySelector("#texto");
const textoOriginal = paragrafo.textContent;
const textoNovo = "GTA San Andreas é um jogo á frente do seu tempo, muitos jogos atuais não tem tantas mecânicas como o GTA San Andreas";

botao.addEventListener("click", () => {
    if (paragrafo.textContent === textoOriginal) {
        paragrafo.textContent = textoNovo;
    } else {
        paragrafo.textContent = textoOriginal;
    }
});