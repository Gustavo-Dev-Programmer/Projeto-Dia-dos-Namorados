/* ================================= */
/* CONTADOR DE TEMPO JUNTOS */
/* ================================= */

const dataNamoro = new Date("2024-02-07T00:00:00");

function atualizarContador() {

    const hoje = new Date();

    let anos = hoje.getFullYear() - dataNamoro.getFullYear();
    let meses = hoje.getMonth() - dataNamoro.getMonth();
    let dias = hoje.getDate() - dataNamoro.getDate();

    if (dias < 0) {

        meses--;

        const ultimoMes = new Date(
            hoje.getFullYear(),
            hoje.getMonth(),
            0
        );

        dias += ultimoMes.getDate();
    }

    if (meses < 0) {

        anos--;
        meses += 12;
    }

    document.getElementById("tempoJuntos").innerHTML = `
    
        ❤️ ${anos} ano(s)
        <br>
        ❤️ ${meses} mês(es)
        <br>
        ❤️ ${dias} dia(s)
        <br><br>
        Juntos desde 07/02/2024
    
    `;
}

atualizarContador();

setInterval(atualizarContador, 1000);

/* ================================= */
/* CORAÇÕES FLUTUANTES */
/* ================================= */

const heartsContainer =
    document.querySelector(".hearts-container");

function criarCoracao() {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.bottom = "-50px";

    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    heart.style.opacity = Math.random();

    heart.style.pointerEvents = "none";

    heart.style.zIndex = "-1";

    const duracao =
        Math.random() * 5 + 6;

    heart.style.transition =
        `transform ${duracao}s linear,
         opacity ${duracao}s linear`;

    heartsContainer.appendChild(heart);

    setTimeout(() => {

        heart.style.transform =
            `translateY(-110vh)`;

        heart.style.opacity = "0";

    }, 100);

    setTimeout(() => {

        heart.remove();

    }, duracao * 1000);
}

setInterval(criarCoracao, 400);

/* ================================= */
/* MODAL DAS FOTOS */
/* ================================= */

const modal =
    document.getElementById("modal");

const modalImg =
    document.getElementById("modalImg");

const fechar =
    document.getElementById("fechar");

const imagens =
    document.querySelectorAll(".gallery img");

imagens.forEach(img => {

    img.addEventListener("click", () => {

        modal.style.display = "flex";

        modalImg.src = img.src;
    });
});

fechar.addEventListener("click", () => {

    modal.style.display = "none";
});

modal.addEventListener("click", (e) => {

    if (e.target === modal) {

        modal.style.display = "none";
    }
});

/* ================================= */
/* EFEITO DE DIGITAÇÃO */
/* ================================= */

const textoOriginal =
    "Cada momento ao seu lado se tornou uma das minhas lembranças favoritas.";

const textoElemento =
    document.querySelector(".hero-text");

textoElemento.innerHTML = "";

let indice = 0;

function escreverTexto() {

    if (indice < textoOriginal.length) {

        textoElemento.innerHTML +=
            textoOriginal.charAt(indice);

        indice++;

        setTimeout(escreverTexto, 50);
    }
}

window.addEventListener("load", () => {

    escreverTexto();
});

/* ================================= */
/* ANIMAÇÃO AO ROLAR */
/* ================================= */

const elementos =
    document.querySelectorAll(
        ".timeline-card, .mensagem, .gallery img, .carta-box"
    );

const observer =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0)";
            }
        });

    }, {
        threshold: 0.2
    });

elementos.forEach(el => {

    el.style.opacity = "0";

    el.style.transform =
        "translateY(40px)";

    el.style.transition =
        "all .8s ease";

    observer.observe(el);
});

/* ================================= */
/* MENSAGENS ROMÂNTICAS */
/* ================================= */

const mensagens = [

    "❤️ Você é meu lugar favorito.",

    "🌹 Meu melhor dia sempre tem você.",

    "✨ Obrigado por existir.",

    "💖 Você faz minha vida mais bonita.",

    "❤️ Eu escolheria você mil vezes.",

    "🌙 Meu futuro favorito é ao seu lado.",

    "💍 Você é a melhor parte dos meus dias."
];

function mostrarMensagemAleatoria() {

    const caixas =
        document.querySelectorAll(".mensagem");

    caixas.forEach(caixa => {

        const aleatoria =
            mensagens[
                Math.floor(
                    Math.random() *
                    mensagens.length
                )
            ];

        caixa.innerHTML = aleatoria;
    });
}

mostrarMensagemAleatoria();

/* ================================= */
/* SCROLL SUAVE BOTÕES */
/* ================================= */

document
.querySelectorAll('a[href^="#"]')
.forEach(link => {

    link.addEventListener("click", function(e) {

        e.preventDefault();

        const destino =
            document.querySelector(
                this.getAttribute("href")
            );

        destino.scrollIntoView({

            behavior: "smooth"
        });
    });
});

/* ================================= */
/* EFEITO DE BRILHO NO TÍTULO */
/* ================================= */

const titulo =
    document.querySelector(".title");

setInterval(() => {

    titulo.style.textShadow =
        `0 0 ${Math.random() * 40 + 20}px
         rgba(255,255,255,.8)`;

}, 1200);

/* ================================= */
/* CONSOLE ❤️ */
/* ================================= */

console.log(`
❤️ Gustavo & Lana ❤️

Desde 07/02/2024

Que esta página seja uma lembrança
eterna do amor de vocês.

❤️
`);