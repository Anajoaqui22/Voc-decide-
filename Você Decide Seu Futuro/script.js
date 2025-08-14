const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
  {
    enunciado: `Você é Lucas, um jovem de 17 anos. Cresceu ouvindo falar de Deus, mas agora precisa tomar decisões que vão moldar seu futuro espiritual. 

É sexta-feira à noite. Um amigo da escola te convida para uma festa com bebida e música pesada. 
Enquanto isso, seu grupo de jovens te convida para um culto especial com louvor e uma palavra que, segundo disseram, “vai marcar sua vida”.

O que você decide?`,
    alternativas: [
      {
        texto: "Ir à festa com os amigos.",
        proxima: 1
      },
      {
        texto: "Ir ao culto com o grupo de jovens.",
        proxima: 2
      }
    ]
  },
  {
    enunciado: `Na festa, tudo parece divertido no começo. Mas você se sente deslocado. Um dos amigos te oferece bebida alcoólica. 
Você sabe que isso vai contra sua consciência e valores cristãos.

Você decide:`,
    alternativas: [
      {
        texto: "Beber para se enturmar.",
        afirmacao: "Você se sente culpado depois e percebe que tentou agradar pessoas ao invés de agradar a Deus. Isso te afasta um pouco espiritualmente. Você sente necessidade de mudança.",
        proxima: 5
      },
      {
        texto: "Recusar educadamente e ir embora.",
        afirmacao: "Deus honra sua decisão. Você vai para casa e sente paz. No domingo, decide voltar à igreja.",
        proxima: 5
      }
    ]
  },
  {
    enunciado: `No culto, você sente a presença de Deus como nunca antes. O pregador fala exatamente sobre “decisões que definem destinos”. 
Você sente que Deus está falando com você. 

Após o culto, um líder te convida para um grupo de discipulado. Você decide:`,
    alternativas: [
      {
        texto: "Aceitar o convite e entrar no grupo.",
        afirmacao: "Você começa a crescer na fé, faz novos amigos que te fortalecem espiritualmente e descobre dons que nem sabia que tinha.",
        proxima: 5
      },
      {
        texto: "Agradecer, mas dizer que não tem tempo.",
        afirmacao: "Você continua indo à igreja, mas sente que está perdendo algo mais profundo. Com o tempo, pensa em buscar novamente.",
        proxima: 5
      }
    ]
  },
  {
    enunciado: `Fim da jornada.`,
    alternativas: []
  }
];

let atual = 0;
let historiaFinal = "";

function mostraPergunta() {
  caixaAlternativas.innerHTML = "";
  if (atual >= perguntas.length || !perguntas[atual]) {
    mostraResultado();
    return;
  }

  const pergunta = perguntas[atual];
  caixaPerguntas.textContent = pergunta.enunciado;

  for (const alt of pergunta.alternativas) {
    const botao = document.createElement("button");
    botao.textContent = alt.texto;
    botao.addEventListener("click", () => {
      if (alt.afirmacao) {
        historiaFinal += alt.afirmacao + "\n\n";
      }
      atual = alt.proxima;
      mostraPergunta();
    });
    caixaAlternativas.appendChild(botao);
  }
}

function mostraResultado() {
  caixaPerguntas.textContent = "Conclusão da sua jornada:";
  textoResultado.textContent = historiaFinal.trim() || "Sua jornada terminou.";
  caixaAlternativas.innerHTML = "";

  // Versículo bônus
  const versiculo = document.createElement("p");
  versiculo.innerHTML = `📖 <strong>“Escolham hoje a quem irão servir.”</strong> – Josué 24:15`;
  textoResultado.appendChild(versiculo);
}

mostraPergunta();
