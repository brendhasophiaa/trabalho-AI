const $ = (id) => document.getElementById(id);

const characters = {
  leo: { name: "Leonardo", short: "Leo", role: "O divertido", affinity: 0 },
  clara: { name: "Clara", short: "Clara", role: "A observadora", affinity: 0 },
  theo: { name: "Theo", short: "Theo", role: "O misterioso", affinity: 0 }
};

const scenes = [
  {
    chapter: "CAPÍTULO 1", title: "Um novo começo", art: "O primeiro dia",
    speaker: "Narrador", mood: "✧",
    text: (name) => `O corredor está cheio de vozes e passos apressados. Primeiro dia em uma escola nova — e você, ${name}, prometeu a si mesma que tentaria sair da zona de conforto.\n\nAo procurar sua sala, três pessoas chamam sua atenção. Um garoto deixa cair uma pilha de livros, uma menina sorri para você perto da janela e alguém, encostado no armário, observa tudo em silêncio.`,
    choices: [
      { label: "Ajudar o garoto com os livros.", target: "leo", reply: "“Nossa, salvou minha vida! Sou o Leonardo, mas pode me chamar de Leo.”", next: 1, points: 2 },
      { label: "Retribuir o sorriso da menina.", target: "clara", reply: "“Oi! Você é nova, né? Sou a Clara. Quer sentar comigo?”", next: 1, points: 2 },
      { label: "Perguntar ao garoto quieto onde fica a sala.", target: "theo", reply: "“Sala 12. Também estou indo pra lá.” Ele dá um pequeno sorriso. “Sou Theo.”", next: 1, points: 2 }
    ]
  },
  {
    chapter: "CAPÍTULO 1", title: "Pequenos sinais", art: "Um intervalo inesperado",
    speaker: "Narrador", mood: "♡",
    text: (name) => `O sinal do intervalo toca. Você está guardando seus materiais quando ${name === "Sofia" ? "seu celular vibra" : "alguém chama seu nome"}.\n\nÉ uma mensagem no grupo da turma: “Pessoal, vamos nos encontrar no pátio depois da aula?”. Logo depois, uma notificação privada aparece de alguém que você conheceu hoje.`,
    choices: [
      { label: "Responder com entusiasmo e chamar todo mundo.", target: "clara", reply: "Clara: “Amei! Acho que vai ser divertido conhecer melhor a turma.”", next: 2, points: 1 },
      { label: "Mandar uma piada para quebrar o gelo.", target: "leo", reply: "Leo: “KKKK já gostei de você. Senso de humor é essencial.”", next: 2, points: 1 },
      { label: "Responder em particular: “Você também vai?”", target: "theo", reply: "Theo: “Vou. Talvez a gente possa conversar um pouco por lá.”", next: 2, points: 1 }
    ]
  },
  {
    chapter: "CAPÍTULO 2", title: "Depois da aula", art: "O pátio ao entardecer",
    speaker: "Narrador", mood: "☼",
    text: () => `O pátio está mais tranquilo agora. A luz do fim da tarde deixa tudo com um ar de cena de filme. Você encontra o grupo perto de uma árvore, mas percebe que uma pessoa ficou um pouco afastada.\n\nÉ a sua chance de escolher com quem quer passar esse momento.`,
    choices: [
      { label: "Sentar ao lado de Leo e ouvir suas histórias.", target: "leo", reply: "Leo conta histórias engraçadas e, entre uma risada e outra, pergunta sobre seus sonhos.", next: 3, points: 2 },
      { label: "Ficar com Clara e conversar sobre música e planos.", target: "clara", reply: "Clara compartilha sua playlist favorita e vocês descobrem gostos em comum.", next: 3, points: 2 },
      { label: "Se aproximar de Theo e perguntar o que ele está pensando.", target: "theo", reply: "Theo olha para o céu antes de responder: “Às vezes, é bom encontrar alguém que não tenha pressa de preencher o silêncio.”", next: 3, points: 2 }
    ]
  },
  {
    chapter: "CAPÍTULO 2", title: "Uma conversa sincera", art: "Entre palavras e silêncios",
    speaker: "Narrador", mood: "✉",
    text: () => `A conversa fica mais pessoal. A pessoa ao seu lado parece querer dizer algo, mas hesita por um instante.\n\n“Posso te perguntar uma coisa? O que você mais valoriza quando conhece alguém?”`,
    choices: [
      { label: "“Gosto de pessoas que me fazem rir e ser eu mesma.”", target: "leo", reply: "Leo sorri: “Então espero continuar fazendo você rir.”", next: 4, points: 2 },
      { label: "“Acho importante poder confiar e conversar sobre tudo.”", target: "clara", reply: "Clara concorda: “Uma amizade de verdade começa assim.”", next: 4, points: 2 },
      { label: "“Prefiro atitudes sinceras a palavras bonitas.”", target: "theo", reply: "Theo responde com calma: “Também penso assim. O tempo mostra quem fica.”", next: 4, points: 2 }
    ]
  },
  {
    chapter: "CAPÍTULO 3", title: "O que fica no coração", art: "Uma escolha especial",
    speaker: "Narrador", mood: "♡",
    text: () => `Os dias passam e a escola já não parece tão desconhecida. Você fez novas amizades e percebeu que alguns encontros têm um significado especial.\n\nNo fim da semana, chega um convite para fazer algo depois da aula. Você pode escolher como quer continuar essa história.`,
    choices: [
      { label: "Aceitar um passeio descontraído com Leo.", target: "leo", reply: "Leo abre um sorriso: “Prometo escolher um lugar legal. Vai ser nosso primeiro passeio!”", next: 5, points: 2 },
      { label: "Convidar Clara para uma tarde de conversa.", target: "clara", reply: "Clara fica animada: “Já tenho mil assuntos para colocar em dia!”", next: 5, points: 2 },
      { label: "Aceitar caminhar com Theo depois da aula.", target: "theo", reply: "Theo sorri discretamente: “Acho que vai ser uma tarde muito boa.”", next: 5, points: 2 }
    ]
  },
  {
    chapter: "CAPÍTULO 3", title: "Entre olhares", art: "Continua...",
    speaker: "Narrador", mood: "✧",
    text: () => `Antes de ir embora, você olha para as pessoas que conheceu. Cada uma trouxe algo diferente para seus dias: leveza, acolhimento e novas perspectivas.\n\nVocê entende que uma boa história não precisa ter todas as respostas agora. O mais importante é continuar sendo você mesma e descobrir, com o tempo, quais laços merecem crescer.`,
    choices: [
      { label: "Guardar esse momento e descobrir o que vem depois.", target: "none", reply: "Às vezes, o começo mais bonito é aquele que ainda tem muito para acontecer.", next: "end", points: 0 }
    ]
  }
];

let currentScene = 0;
let player = "Você";
let soundOn = false;
let audioContext = null;

function playTone(freq = 520) {
  if (!soundOn) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.frequency.value = freq; osc.type = "sine";
    gain.gain.setValueAtTime(.045, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + .16);
    osc.connect(gain); gain.connect(audioContext.destination);
    osc.start(); osc.stop(audioContext.currentTime + .17);
  } catch (_) {}
}

function renderAffinity() {
  $("affinityList").innerHTML = Object.entries(characters).map(([key, person]) => `
    <div class="affinity-person">
      <div class="affinity-name"><span>${person.short}</span><small>${person.affinity}</small></div>
      <div class="affinity-bar"><div class="affinity-value" style="width:${Math.min(100, person.affinity * 10)}%"></div></div>
    </div>`).join("");
}

function renderScene() {
  const scene = scenes[currentScene];
  $("chapterLabel").textContent = scene.chapter;
  $("sceneTitle").textContent = scene.title;
  $("artCaption").textContent = scene.art;
  $("speaker").textContent = scene.speaker;
  $("mood").textContent = scene.mood;
  $("storyText").textContent = scene.text(player);
  $("sceneCount").textContent = `CENA ${currentScene + 1} DE ${scenes.length}`;
  $("progressBar").style.width = `${(currentScene / (scenes.length - 1)) * 100}%`;
  $("choices").innerHTML = "";
  scene.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.type = "button"; button.className = "choice-button";
    button.innerHTML = `<span class="choice-number">0${index + 1}</span>${choice.label}`;
    button.addEventListener("click", () => choose(choice));
    $("choices").appendChild(button);
  });
  renderAffinity();
}

function choose(choice) {
  playTone(620);
  if (choice.target !== "none") characters[choice.target].affinity += choice.points;
  if (choice.reply) {
    $("speaker").textContent = characters[choice.target]?.name || "Narrador";
    $("storyText").textContent = choice.reply;
    $("choices").innerHTML = "";
    const next = document.createElement("button");
    next.type = "button"; next.className = "choice-button";
    next.innerHTML = '<span class="choice-number">→</span>Continuar';
    next.addEventListener("click", () => {
      if (choice.next === "end") showEnding();
      else { currentScene = choice.next; renderScene(); }
    });
    $("choices").appendChild(next);
    renderAffinity();
  }
}

function showEnding() {
  $("gameScreen").classList.add("hidden");
  $("endingScreen").classList.remove("hidden");
  const sorted = Object.values(characters).sort((a,b) => b.affinity - a.affinity);
  const best = sorted[0];
  let title = "Uma história que está só começando";
  let message = `Você terminou este capítulo cercada de novas possibilidades. ${best.affinity > 0 ? `${best.name} foi uma das pessoas com quem você mais criou conexão.` : "Você preferiu conhecer todo mundo sem pressa."} Não existe um caminho certo: suas escolhas construíram uma história só sua.`;
  if (best.affinity >= 5) {
    title = `Um laço especial com ${best.short}`;
    message = `Entre conversas, risadas e pequenos gestos, você e ${best.name} criaram uma conexão especial. Ainda há muito para descobrir, mas algo bonito começou a florescer.`;
  }
  $("endingTitle").textContent = title;
  $("endingText").textContent = message;
  $("endingRelationships").innerHTML = sorted.map(p => `<span class="ending-chip">${p.name}<b>${p.affinity} ♥</b></span>`).join("");
  playTone(740);
}

function startGame() {
  player = $("playerName").value.trim() || "Sofia";
  currentScene = 0;
  Object.values(characters).forEach(p => p.affinity = 0);
  $("startScreen").classList.add("hidden");
  $("endingScreen").classList.add("hidden");
  $("gameScreen").classList.remove("hidden");
  renderScene();
}

$("startButton").addEventListener("click", startGame);
$("playerName").addEventListener("keydown", e => { if (e.key === "Enter") startGame(); });
$("restartButton").addEventListener("click", () => {
  if (confirm("Quer recomeçar a história? Seu progresso atual será reiniciado.")) startGame();
});
$("playAgainButton").addEventListener("click", () => {
  $("endingScreen").classList.add("hidden");
  $("startScreen").classList.remove("hidden");
});
$("soundToggle").addEventListener("click", () => {
  soundOn = !soundOn;
  $("soundToggle").innerHTML = soundOn ? "♫ <span>Som ligado</span>" : "♫ <span>Som</span>";
  playTone();
});
