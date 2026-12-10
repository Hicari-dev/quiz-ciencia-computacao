const QUESTIONS = [
  {
    category: "Lógica de Programação",
    question:
      "Qual será o resultado da expressão lógica (true && false) || (!false && true)?",
    options: ["true", "false", "null", "undefined"],
    correctIndex: 0,
    explanation:
      "Primeiro avaliamos (true && false), que resulta em false. Em seguida, (!false && true) equivale a (true && true), que é true. Por fim, false || true resulta em true."
  },
  {
    category: "Lógica de Programação",
    question:
      "Em uma função recursiva, qual é o papel fundamental do caso base?",
    options: [
      "Garantir que a função execute sempre em tempo constante O(1)",
      "Definir a condição de parada para evitar chamadas infinitas e estouro de pilha",
      "Converter automaticamente a recursão em um laço while",
      "Alocar memória dinâmica antes da primeira chamada"
    ],
    correctIndex: 1,
    explanation:
      "O caso base é a condição que encerra a recursão sem fazer novas chamadas recursivas, evitando loop infinito e Stack Overflow."
  },
  {
    category: "Lógica de Programação",
    question:
      "Quantas vezes o bloco interno de um laço 'for (let i = 0; i < 5; i++)' é executado?",
    options: ["4 vezes", "5 vezes", "6 vezes", "Infinitas vezes"],
    correctIndex: 1,
    explanation:
      "A variável i assume os valores 0, 1, 2, 3 e 4. Quando chega a 5, a condição i < 5 se torna falsa e o laço termina, totalizando 5 execuções."
  },
  {
    category: "Estruturas de Dados",
    question:
      "Qual estrutura de dados segue o princípio LIFO (Last In, First Out — o último a entrar é o primeiro a sair)?",
    options: ["Fila (Queue)", "Pilha (Stack)", "Tabela Hash", "Grafo"],
    correctIndex: 1,
    explanation:
      "Na pilha (Stack), inserções (push) e remoções (pop) ocorrem no mesmo extremo, chamado topo, fazendo com que o último elemento inserido seja o primeiro a sair."
  },
  {
    category: "Estruturas de Dados",
    question:
      "Qual é a complexidade de tempo média do algoritmo de busca binária em um array ordenado de tamanho n?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    correctIndex: 1,
    explanation:
      "A busca binária descarta metade do espaço de busca restante a cada comparação, resultando em complexidade logarítmica O(log n)."
  },
  {
    category: "Estruturas de Dados",
    question:
      "Qual é a principal vantagem de uma Tabela Hash (Hash Table) com boa função de espalhamento para buscas por chave?",
    options: [
      "Mantém os elementos sempre ordenados alfabeticamente",
      "Permite busca, inserção e remoção em tempo médio O(1)",
      "Usa menos memória do que qualquer array simples",
      "Elimina completamente a possibilidade de colisões"
    ],
    correctIndex: 1,
    explanation:
      "Uma Tabela Hash mapeia chaves diretamente para índices via função hash, alcançando tempo médio constante O(1) para operações básicas."
  },
  {
    category: "Redes",
    question:
      "Qual é a principal diferença entre os protocolos TCP e UDP na camada de transporte?",
    options: [
      "TCP é orientado à conexão e garante entrega ordenada; UDP é não orientado à conexão e prioriza baixa latência",
      "UDP criptografa os pacotes por padrão, enquanto o TCP envia tudo em texto puro",
      "TCP funciona apenas em redes locais (LAN) e UDP apenas na internet",
      "UDP garante entrega sem perdas, enquanto o TCP descarta pacotes duplicados sem retransmissão"
    ],
    correctIndex: 0,
    explanation:
      "O TCP estabelece conexão (handshake), confirma recebimento e reenvia pacotes perdidos. O UDP envia datagramas sem garantia de entrega ou ordem, sendo mais leve e rápido."
  },
  {
    category: "Redes",
    question:
      "Qual é a função do protocolo DNS (Domain Name System) em uma rede?",
    options: [
      "Atribuir endereços IP dinâmicos aos dispositivos conectados ao roteador",
      "Traduzir nomes de domínio legíveis (como exemplo.com) em endereços IP",
      "Criptografar o tráfego HTTP entre navegador e servidor",
      "Roteamento físico de cabos de fibra óptica entre provedores"
    ],
    correctIndex: 1,
    explanation:
      "O DNS funciona como uma lista telefônica da internet, resolvendo nomes de domínio amigáveis para endereços IP (IPv4 ou IPv6)."
  },
  {
    category: "Banco de Dados",
    question:
      "Em um banco de dados relacional, para que serve uma Chave Estrangeira (Foreign Key)?",
    options: [
      "Criptografar colunas sensíveis como senhas de usuários",
      "Referenciar a chave primária de outra tabela, garantindo integridade referencial",
      "Acelerar consultas de texto completo sem uso de índices",
      "Substituir a necessidade de comandos SELECT com JOIN"
    ],
    correctIndex: 1,
    explanation:
      "A Foreign Key cria um vínculo entre duas tabelas e impede valores órfãos, garantindo que o registro referenciado exista na tabela de origem."
  },
  {
    category: "Banco de Dados",
    question:
      "No acrônimo ACID, usado para descrever transações em bancos de dados, o que significa a letra 'A'?",
    options: [
      "Autenticação (Authentication)",
      "Atomicidade (Atomicity)",
      "Assincronia (Asynchrony)",
      "Alocação (Allocation)"
    ],
    correctIndex: 1,
    explanation:
      "Atomicidade garante que uma transação seja 'tudo ou nada': ou todas as suas operações são concluídas com sucesso, ou nenhuma delas é aplicada."
  }
];

const OPTION_LETTERS = ["A", "B", "C", "D"];
const THEME_STORAGE_KEY = "quiz-cc-theme";

const themeToggleBtn = document.getElementById("theme-toggle");
const themeIcon = themeToggleBtn.querySelector(".theme-icon");
const themeLabel = themeToggleBtn.querySelector(".theme-label");

const quizSection = document.getElementById("quiz-section");
const resultSection = document.getElementById("result-section");
const categoryBadge = document.getElementById("category-badge");
const questionCounter = document.getElementById("question-counter");
const scoreCounter = document.getElementById("score-counter");
const progressTrack = document.getElementById("progress-track");
const progressFill = document.getElementById("progress-fill");
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options-list");
const feedbackBox = document.getElementById("feedback-box");
const feedbackStatus = document.getElementById("feedback-status");
const feedbackExplanation = document.getElementById("feedback-explanation");
const nextBtn = document.getElementById("next-btn");
const resultScore = document.getElementById("result-score");
const resultMessage = document.getElementById("result-message");
const categoryBreakdown = document.getElementById("category-breakdown");
const restartBtn = document.getElementById("restart-btn");

let currentIndex = 0;
let score = 0;
let answered = false;
let categoryStats = {};

function initCategoryStats() {
  categoryStats = {};
  for (const item of QUESTIONS) {
    if (!categoryStats[item.category]) {
      categoryStats[item.category] = { correct: 0, total: 0 };
    }
    categoryStats[item.category].total += 1;
  }
}

function renderQuestion() {
  answered = false;
  const current = QUESTIONS[currentIndex];
  const total = QUESTIONS.length;

  categoryBadge.textContent = current.category;
  questionCounter.textContent = `Pergunta ${currentIndex + 1} de ${total}`;
  scoreCounter.textContent = `Pontos: ${score}`;

  const progressPercent = ((currentIndex + 1) / total) * 100;
  progressFill.style.width = `${progressPercent}%`;
  progressTrack.setAttribute("aria-valuenow", String(currentIndex + 1));

  questionText.textContent = current.question;

  feedbackBox.classList.add("hidden");
  feedbackBox.classList.remove("correct", "wrong");
  nextBtn.classList.add("hidden");
  nextBtn.textContent =
    currentIndex === total - 1 ? "Ver resultado final" : "Próxima pergunta";

  optionsList.innerHTML = "";
  current.options.forEach((optionText, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-btn";

    const letterSpan = document.createElement("span");
    letterSpan.className = "option-letter";
    letterSpan.textContent = OPTION_LETTERS[index];

    const textSpan = document.createElement("span");
    textSpan.textContent = optionText;

    button.appendChild(letterSpan);
    button.appendChild(textSpan);
    button.addEventListener("click", () => handleAnswer(index));

    optionsList.appendChild(button);
  });
}

function handleAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const current = QUESTIONS[currentIndex];
  const isCorrect = selectedIndex === current.correctIndex;
  const optionButtons = optionsList.querySelectorAll(".option-btn");

  optionButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === current.correctIndex) {
      btn.classList.add("correct");
    } else if (idx === selectedIndex && !isCorrect) {
      btn.classList.add("wrong");
    }
  });

  if (isCorrect) {
    score += 1;
    categoryStats[current.category].correct += 1;
    scoreCounter.textContent = `Pontos: ${score}`;
  }

  feedbackBox.classList.remove("hidden", "correct", "wrong");
  feedbackBox.classList.add(isCorrect ? "correct" : "wrong");
  feedbackStatus.textContent = isCorrect
    ? "Você acertou!"
    : "Você errou!";
  feedbackExplanation.textContent = current.explanation;

  nextBtn.classList.remove("hidden");
  nextBtn.focus();
}

function getPerformanceMessage(totalCorrect, totalQuestions) {
  const ratio = totalCorrect / totalQuestions;
  if (ratio === 1) {
    return "Excelente! Você dominou todas as questões de Ciência da Computação.";
  }
  if (ratio >= 0.7) {
    return "Ótimo desempenho! Você tem uma base sólida nos fundamentos.";
  }
  if (ratio >= 0.5) {
    return "Bom esforço! Vale revisar alguns conceitos para fixar ainda mais.";
  }
  return "Continue praticando! Use as explicações para reforçar os fundamentos.";
}

function showResults() {
  quizSection.classList.add("hidden");
  resultSection.classList.remove("hidden");

  const total = QUESTIONS.length;
  resultScore.textContent = `${score} / ${total}`;
  resultMessage.textContent = getPerformanceMessage(score, total);

  categoryBreakdown.innerHTML = "";
  Object.entries(categoryStats).forEach(([category, stats]) => {
    const item = document.createElement("div");
    item.className = "breakdown-item";

    const name = document.createElement("span");
    name.className = "breakdown-name";
    name.textContent = category;

    const value = document.createElement("span");
    value.className = "breakdown-value";
    value.textContent = `${stats.correct} de ${stats.total} acertos`;

    item.appendChild(name);
    item.appendChild(value);
    categoryBreakdown.appendChild(item);
  });
}

function restartQuiz() {
  currentIndex = 0;
  score = 0;
  initCategoryStats();
  resultSection.classList.add("hidden");
  quizSection.classList.remove("hidden");
  renderQuestion();
}

nextBtn.addEventListener("click", () => {
  if (currentIndex < QUESTIONS.length - 1) {
    currentIndex += 1;
    renderQuestion();
  } else {
    showResults();
  }
});

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.setAttribute("data-theme", theme);
  themeToggleBtn.setAttribute("aria-pressed", String(isDark));
  themeToggleBtn.setAttribute(
    "aria-label",
    isDark ? "Alternar para modo claro" : "Alternar para modo escuro"
  );
  themeIcon.textContent = isDark ? "☀️" : "🌙";
  themeLabel.textContent = isDark ? "Modo claro" : "Modo escuro";
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "dark" || saved === "light") {
      return saved;
    }
  } catch {
    // Ignora erro caso localStorage esteja indisponível
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function initTheme() {
  applyTheme(getInitialTheme());
  themeToggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignora erro caso localStorage esteja indisponível
    }
  });
}

restartBtn.addEventListener("click", restartQuiz);

initTheme();
initCategoryStats();
renderQuestion();
