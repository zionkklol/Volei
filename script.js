function alternarTema() {
  document.body.classList.toggle('tema-escuro');
}

function mostrarCuriosidades() {
  const lista = document.getElementById("lista-curiosidades");
  lista.innerHTML = "";

  const curiosidades = [
    "O vôlei foi criado em 1895 por William G. Morgan.",
    "O Brasil já foi campeão mundial e olímpico.",
    "A bola pesa entre 260g e 280g.",
    "Um jogo oficial tem até 5 sets.",
    "O saque mais rápido registrado passou de 130 km/h!"
  ];

  curiosidades.forEach(texto => {
    const li = document.createElement("li");
    li.textContent = texto;
    lista.appendChild(li);
  });
}

// Quiz
const perguntas = [
  {
    pergunta: "Quantos jogadores há em uma equipe de vôlei em quadra?",
    opcoes: ["5", "6", "7"],
    correta: 1
  },
  {
    pergunta: "Qual posição é responsável por defender e não pode atacar?",
    opcoes: ["Levantador", "Líbero", "Ponteiro"],
    correta: 1
  },
  {
    pergunta: "Qual país é uma potência mundial no vôlei masculino e feminino?",
    opcoes: ["França", "Brasil", "EUA"],
    correta: 1
  }
];

let perguntaAtual = 0;

function carregarPergunta() {
  const p = perguntas[perguntaAtual];
  document.getElementById("pergunta").textContent = p.pergunta;

  const opcoesDiv = document.getElementById("opcoes");
  opcoesDiv.innerHTML = "";

  p.opcoes.forEach((op, index) => {
    const btn = document.createElement("button");
    btn.textContent = op;
    btn.onclick = () => verificarResposta(index);
    opcoesDiv.appendChild(btn);
  });

  document.getElementById("resultado").textContent = "";
}

function verificarResposta(selecionada) {
  const correta = perguntas[perguntaAtual].correta;
  const resultado = document.getElementById("resultado");

  if (selecionada === correta) {
    resultado.textContent = "✅ Resposta correta!";
    resultado.style.color = "green";
  } else {
    resultado.textContent = "❌ Resposta errada.";
    resultado.style.color = "red";
  }
}

function proximaPergunta() {
  perguntaAtual = (perguntaAtual + 1) % perguntas.length;
  carregarPergunta();
}

carregarPergunta();
