const envelope = document.querySelector(".envelope");
const carta = document.getElementById("carta");
const fechar = document.getElementById("fechar");
const musica = document.getElementById("musica");
const botaoSim = document.getElementById("sim");
const botaoNao = document.getElementById("nao");
const sucesso = document.getElementById("sucesso");
const dataAceite = document.getElementById("dataAceite");
const tempoJuntos = document.getElementById("tempoJuntos");
let contadorAtivo = false;
let chuvaAtiva = false;
const dataInicio = new Date("2026-06-12T22:30:00");
envelope.addEventListener("click", () => {
    carta.classList.add("abrir");
    musica.play().catch(() => {});
});
fechar.addEventListener("click", () => {
    carta.classList.remove("abrir");
    musica.pause();
    musica.currentTime = 0;
});
botaoSim.addEventListener("click", () => {
    if (contadorAtivo) return;
    contadorAtivo = true;
    document.querySelector(".texto").style.display = "none";
    document.querySelector(".pedido").style.display = "none";
    document.querySelector(".fechar").style.display = "none";
    document.querySelector(".carta h1").style.display = "none";
    sucesso.style.display = "flex";
    dataAceite.innerHTML =
        "❤️ Começou em:<br>" +
        dataInicio.toLocaleDateString("pt-BR") +
        " às " +
        dataInicio.toLocaleTimeString("pt-BR");
    iniciarContador();
    iniciarChuva();
});
botaoNao.addEventListener("mouseenter", fugirBotao);
botaoNao.addEventListener("touchstart", fugirBotao);
function fugirBotao() {
    const area = carta.getBoundingClientRect();
    const btn = botaoNao.getBoundingClientRect();
    const maxX = area.width - btn.width - 20;
    const maxY = area.height - btn.height - 20;
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    botaoNao.style.position = "absolute";
    botaoNao.style.left = x + "px";
    botaoNao.style.top = y + "px";
}
function iniciarContador() {
    atualizarTempo();
    setInterval(atualizarTempo, 1000);
}

function atualizarTempo() {
    const agora = new Date();
    const diff = agora - dataInicio;
    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diff / (1000 * 60)) % 60);
    const segundos = Math.floor((diff / 1000) % 60);
    tempoJuntos.innerHTML =
        `${dias} dias ❤️<br>` +
        `${horas} horas ❤️<br>` +
        `${minutos} minutos ❤️<br>` +
        `${segundos} segundos ❤️`;
}

function iniciarChuva() {

    if (chuvaAtiva) return;

    chuvaAtiva = true;

    setInterval(() => {

        const coracao = document.createElement("div");
        coracao.classList.add("coracao");

        const lista = ["❤️", "💖", "💕", "💗", "💝"];

        coracao.innerHTML =
            lista[Math.floor(Math.random() * lista.length)];

        coracao.style.left = Math.random() * 100 + "vw";
        coracao.style.fontSize =
            (20 + Math.random() * 20) + "px";

        document.body.appendChild(coracao);

        setTimeout(() => {
            coracao.remove();
        }, 5000);

    }, 250);
}