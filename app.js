const data = window.GIT_TRAINER_DATA;
const storageKey = "gitTrainerMistakes";

const state = {
  selectedLevel: 1,
  questionPool: [],
  currentIndex: 0,
  score: 0,
  answered: false,
  challengeMode: false,
  reviewMode: false,
  markdownSource: "",
  currentOrder: []
};

const elements = {};

document.addEventListener("DOMContentLoaded", init);

// Point d'entree : on prepare l'interface, les exercices et le chargement du cours.
function init() {
  cacheElements();
  fillThemeFilter();
  bindEvents();
  renderLevelButtons();
  renderHomeStats();
  renderSortingExercise();
  renderScenarioOptions();
  renderConceptCards();
  renderMistakes();
  loadMarkdown();
  startTraining(1);
}

function cacheElements() {
  elements.sections = document.querySelectorAll(".app-section");
  elements.navButtons = document.querySelectorAll("[data-section-target]");
  elements.homeQuestionCount = document.querySelector("#homeQuestionCount");
  elements.homeMistakeCount = document.querySelector("#homeMistakeCount");
  elements.referenceSearch = document.querySelector("#referenceSearch");
  elements.themeFilter = document.querySelector("#themeFilter");
  elements.markdownContent = document.querySelector("#markdownContent");
  elements.levelButtons = document.querySelector("#levelButtons");
  elements.trainingModeLabel = document.querySelector("#trainingModeLabel");
  elements.questionTitle = document.querySelector("#questionTitle");
  elements.scoreLabel = document.querySelector("#scoreLabel");
  elements.progressFill = document.querySelector("#progressFill");
  elements.questionMeta = document.querySelector("#questionMeta");
  elements.questionTask = document.querySelector("#questionTask");
  elements.answerInput = document.querySelector("#answerInput");
  elements.hintButton = document.querySelector("#hintButton");
  elements.validateButton = document.querySelector("#validateButton");
  elements.nextButton = document.querySelector("#nextButton");
  elements.hintBox = document.querySelector("#hintBox");
  elements.feedbackBox = document.querySelector("#feedbackBox");
  elements.sortingList = document.querySelector("#sortingList");
  elements.checkSortingButton = document.querySelector("#checkSortingButton");
  elements.resetSortingButton = document.querySelector("#resetSortingButton");
  elements.sortingFeedback = document.querySelector("#sortingFeedback");
  elements.scenarioSelect = document.querySelector("#scenarioSelect");
  elements.shuffleScenarioButton = document.querySelector("#shuffleScenarioButton");
  elements.scenarioDescription = document.querySelector("#scenarioDescription");
  elements.orderingList = document.querySelector("#orderingList");
  elements.checkOrderButton = document.querySelector("#checkOrderButton");
  elements.orderingFeedback = document.querySelector("#orderingFeedback");
  elements.conceptGrid = document.querySelector("#conceptGrid");
  elements.reviewMistakesButton = document.querySelector("#reviewMistakesButton");
  elements.clearMistakesButton = document.querySelector("#clearMistakesButton");
  elements.mistakesList = document.querySelector("#mistakesList");
}

function bindEvents() {
  elements.navButtons.forEach((button) => {
    button.addEventListener("click", () => {
      showSection(button.dataset.sectionTarget);
    });
  });

  document.querySelectorAll("[data-start-training]").forEach((button) => {
    button.addEventListener("click", () => {
      showSection("trainer");
      startTraining(1);
    });
  });

  document.querySelectorAll("[data-start-challenge]").forEach((button) => {
    button.addEventListener("click", () => {
      showSection("trainer");
      startChallenge();
    });
  });

  elements.referenceSearch.addEventListener("input", renderReference);
  elements.themeFilter.addEventListener("change", renderReference);
  elements.hintButton.addEventListener("click", showHint);
  elements.validateButton.addEventListener("click", validateCurrentAnswer);
  elements.nextButton.addEventListener("click", showNextQuestion);
  elements.answerInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      validateCurrentAnswer();
    }
  });

  elements.checkSortingButton.addEventListener("click", checkSortingExercise);
  elements.resetSortingButton.addEventListener("click", renderSortingExercise);
  elements.scenarioSelect.addEventListener("change", renderSelectedScenario);
  elements.shuffleScenarioButton.addEventListener("click", renderSelectedScenario);
  elements.checkOrderButton.addEventListener("click", checkOrderExercise);
  elements.reviewMistakesButton.addEventListener("click", startMistakeReview);
  elements.clearMistakesButton.addEventListener("click", clearMistakes);
}

// Navigation entre les grandes sections de l'application.
function showSection(sectionId) {
  elements.sections.forEach((section) => {
    section.classList.toggle("active-section", section.id === sectionId);
  });

  document.querySelectorAll(".nav-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.sectionTarget === sectionId);
  });

  if (sectionId === "mistakes") {
    renderMistakes();
  }
}

function fillThemeFilter() {
  data.themes.forEach((theme) => {
    const option = document.createElement("option");
    option.value = theme;
    option.textContent = theme;
    elements.themeFilter.appendChild(option);
  });
}

// La fiche Markdown est chargee par fetch, donc elle doit etre servie par Live Server.
async function loadMarkdown() {
  try {
    const response = await fetch("fiche-commandes-git.md");
    if (!response.ok) {
      throw new Error("Markdown introuvable");
    }
    state.markdownSource = await response.text();
    renderReference();
  } catch (error) {
    elements.markdownContent.innerHTML = `
      <div class="empty-state">
        <strong>Fiche impossible a charger.</strong>
        <p>Lance le projet avec Live Server pour charger le fichier Markdown.</p>
      </div>
    `;
  }
}

function renderReference() {
  if (!state.markdownSource) {
    return;
  }

  const keyword = elements.referenceSearch.value.trim();
  const theme = elements.themeFilter.value;
  const filteredMarkdown = filterMarkdownByTheme(state.markdownSource, theme);
  const visibleMarkdown = filterMarkdownByKeyword(filteredMarkdown, keyword);

  elements.markdownContent.innerHTML = renderMarkdown(visibleMarkdown || "Aucun resultat pour cette recherche.", keyword);
}

function filterMarkdownByTheme(markdown, theme) {
  if (theme === "Tous") {
    return markdown;
  }

  const sections = markdown.split(/\n(?=##\s+)/);
  const matchingSections = sections.filter((section) => {
    const firstLine = section.split("\n")[0].toLowerCase();
    return firstLine.includes(theme.toLowerCase());
  });

  return matchingSections.join("\n\n");
}

function filterMarkdownByKeyword(markdown, keyword) {
  if (!keyword) {
    return markdown;
  }

  const sections = markdown.split(/\n(?=##\s+)/);
  const lowerKeyword = keyword.toLowerCase();
  const matchingSections = sections.filter((section) => section.toLowerCase().includes(lowerKeyword));
  return matchingSections.join("\n\n");
}

// Petit rendu Markdown volontairement simple pour rester lisible sans bibliotheque.
function renderMarkdown(markdown, keyword = "") {
  const lines = markdown.split("\n");
  let html = "";
  let inList = false;
  let inCodeBlock = false;
  let codeBuffer = [];

  lines.forEach((line) => {
    if (line.startsWith("```")) {
      if (inCodeBlock) {
        html += `<pre><code>${escapeHtml(codeBuffer.join("\n"))}</code></pre>`;
        codeBuffer = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
      }
      return;
    }

    if (inCodeBlock) {
      codeBuffer.push(line);
      return;
    }

    if (/^\s*[-*]\s+/.test(line)) {
      if (!inList) {
        html += "<ul>";
        inList = true;
      }
      html += `<li>${formatInline(line.replace(/^\s*[-*]\s+/, ""), keyword)}</li>`;
      return;
    }

    if (inList) {
      html += "</ul>";
      inList = false;
    }

    if (line.startsWith("# ")) {
      html += `<h1>${formatInline(line.slice(2), keyword)}</h1>`;
    } else if (line.startsWith("## ")) {
      html += `<h2>${formatInline(line.slice(3), keyword)}</h2>`;
    } else if (line.startsWith("### ")) {
      html += `<h3>${formatInline(line.slice(4), keyword)}</h3>`;
    } else if (line.trim() === "") {
      html += "";
    } else {
      html += `<p>${formatInline(line, keyword)}</p>`;
    }
  });

  if (inList) {
    html += "</ul>";
  }

  return html;
}

function formatInline(text, keyword) {
  let html = escapeHtml(text)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");

  if (keyword) {
    const safeKeyword = escapeRegExp(escapeHtml(keyword));
    html = html.replace(new RegExp(`(${safeKeyword})`, "gi"), "<mark>$1</mark>");
  }

  return html;
}

function renderLevelButtons() {
  elements.levelButtons.innerHTML = "";

  data.levels.forEach((level) => {
    const button = document.createElement("button");
    button.className = "level-button";
    button.type = "button";
    button.innerHTML = `<strong>${level.title}</strong><span>${level.description}</span>`;
    button.addEventListener("click", () => startTraining(level.id));
    elements.levelButtons.appendChild(button);
  });
}

// Demarre une session classique sur un niveau donne.
function startTraining(levelId) {
  state.selectedLevel = levelId;
  state.questionPool = data.questions.filter((question) => question.level === levelId);
  state.currentIndex = 0;
  state.score = 0;
  state.challengeMode = false;
  state.reviewMode = false;
  updateLevelButtons();
  showCurrentQuestion();
}

// Le mode defi melange plusieurs niveaux dans une courte session.
function startChallenge() {
  state.questionPool = shuffleArray(data.questions).slice(0, 12);
  state.currentIndex = 0;
  state.score = 0;
  state.challengeMode = true;
  state.reviewMode = false;
  updateLevelButtons();
  showCurrentQuestion();
}

// Les erreurs stockees dans localStorage deviennent une session de revision.
function startMistakeReview() {
  const mistakeIds = getMistakes().map((mistake) => mistake.questionId);
  const questions = data.questions.filter((question) => mistakeIds.includes(question.id));

  if (questions.length === 0) {
    elements.mistakesList.innerHTML = `<div class="empty-state">Aucune erreur enregistree pour le moment.</div>`;
    return;
  }

  state.questionPool = questions;
  state.currentIndex = 0;
  state.score = 0;
  state.challengeMode = false;
  state.reviewMode = true;
  updateLevelButtons();
  showSection("trainer");
  showCurrentQuestion();
}

function updateLevelButtons() {
  document.querySelectorAll(".level-button").forEach((button, index) => {
    const level = data.levels[index];
    button.classList.toggle("active", !state.challengeMode && !state.reviewMode && level.id === state.selectedLevel);
  });
}

function showCurrentQuestion() {
  const question = state.questionPool[state.currentIndex];

  if (!question) {
    showTrainingComplete();
    return;
  }

  state.answered = false;
  elements.answerInput.value = "";
  elements.answerInput.disabled = false;
  elements.validateButton.disabled = false;
  elements.hintBox.classList.add("hidden");
  elements.feedbackBox.classList.add("hidden");

  const level = data.levels.find((item) => item.id === question.level);
  const modeLabel = state.challengeMode
    ? "Mode defi - questions melangees"
    : state.reviewMode
      ? "Revision de tes erreurs"
      : `${level.title} - ${level.description}`;

  elements.trainingModeLabel.textContent = modeLabel;
  elements.questionTitle.textContent = `Question ${state.currentIndex + 1} / ${state.questionPool.length}`;
  elements.questionMeta.textContent = `${level.title} - ${question.category} - Concept : ${question.concept}`;
  elements.questionTask.textContent = question.task;
  updateScoreAndProgress();
  elements.answerInput.focus();
}

function showTrainingComplete() {
  const total = state.questionPool.length;
  elements.trainingModeLabel.textContent = "Session terminee";
  elements.questionTitle.textContent = "Beau travail";
  elements.questionMeta.textContent = "";
  elements.questionTask.textContent = `Score final : ${state.score} / ${total}.`;
  elements.answerInput.value = "";
  elements.answerInput.disabled = true;
  elements.validateButton.disabled = true;
  elements.hintBox.classList.add("hidden");
  elements.feedbackBox.className = "feedback-box success";
  elements.feedbackBox.innerHTML = `
    <strong>${state.score === total ? "Session parfaite." : "Session terminee."}</strong>
    <p>${state.score === total ? "Tu peux tenter le mode defi ou passer au niveau suivant." : "Va dans Reviser mes erreurs pour retravailler les points fragiles."}</p>
  `;
  updateScoreAndProgress();
  renderHomeStats();
  renderMistakes();
}

function showHint() {
  const question = state.questionPool[state.currentIndex];
  elements.hintBox.textContent = question.hint;
  elements.hintBox.classList.remove("hidden");
}

function validateCurrentAnswer() {
  if (state.answered) {
    return;
  }

  const question = state.questionPool[state.currentIndex];
  const rawAnswer = elements.answerInput.value;
  const result = evaluateAnswer(question, rawAnswer);

  state.answered = true;
  elements.answerInput.disabled = true;
  elements.validateButton.disabled = true;

  if (result.correct) {
    state.score += 1;
    removeMistake(question.id);
    showCorrectFeedback(question, result);
  } else {
    saveMistake(question, rawAnswer);
    showIncorrectFeedback(question, result, rawAnswer);
  }

  updateScoreAndProgress();
  renderHomeStats();
  renderMistakes();
}

// Compare la reponse en acceptant les espaces en trop et certaines variantes valides.
function evaluateAnswer(question, rawAnswer) {
  const answer = normalizeCommand(rawAnswer);
  const comparableAnswer = normalizeForComparison(answer);

  if (!answer) {
    return {
      correct: false,
      message: "Ecris une commande avant de valider."
    };
  }

  const expectedMatch = question.expectedAnswers.some((expected) => {
    return normalizeForComparison(expected) === comparableAnswer;
  });

  if (expectedMatch) {
    return { correct: true, note: "" };
  }

  const alternative = (question.acceptedAlternatives || []).find((item) => {
    return normalizeForComparison(item.answer) === comparableAnswer;
  });

  if (alternative) {
    return { correct: true, note: alternative.note };
  }

  const patternMatch = (question.acceptedPatterns || []).find((item) => {
    return new RegExp(item.pattern, "i").test(comparableAnswer);
  });

  if (patternMatch) {
    return { correct: true, note: patternMatch.note };
  }

  const misconception = (question.misconceptions || []).find((item) => {
    return new RegExp(item.pattern, "i").test(comparableAnswer);
  });

  if (misconception) {
    return { correct: false, message: misconception.message };
  }

  return { correct: false, message: question.mistakeTip };
}

function showCorrectFeedback(question, result) {
  const encouragement = data.encouragements[Math.floor(Math.random() * data.encouragements.length)];
  elements.feedbackBox.className = "feedback-box success pop";
  elements.feedbackBox.innerHTML = `
    <strong>Correct.</strong>
    <p>${encouragement}</p>
    <p><b>Commande :</b> <code>${escapeHtml(question.expectedAnswers[0])}</code></p>
    <p><b>Pourquoi :</b> ${escapeHtml(question.explanation)}</p>
    ${result.note ? `<p><b>Nuance :</b> ${escapeHtml(result.note)}</p>` : ""}
    <p><b>Contexte :</b> ${escapeHtml(question.context)}</p>
  `;
  restartPopAnimation();
}

function showIncorrectFeedback(question, result, rawAnswer) {
  elements.feedbackBox.className = "feedback-box error";
  elements.feedbackBox.innerHTML = `
    <strong>Pas encore.</strong>
    <p><b>Ta reponse :</b> <code>${escapeHtml(rawAnswer || "(vide)")}</code></p>
    <p><b>Commande attendue :</b> <code>${escapeHtml(question.expectedAnswers[0])}</code></p>
    <p><b>Ce que tu voulais faire :</b> ${escapeHtml(question.task)}</p>
    <p><b>Pourquoi :</b> ${escapeHtml(question.explanation)}</p>
    <p><b>A eviter :</b> ${escapeHtml(result.message || question.mistakeTip)}</p>
  `;
}

function restartPopAnimation() {
  elements.feedbackBox.classList.remove("pop");
  void elements.feedbackBox.offsetWidth;
  elements.feedbackBox.classList.add("pop");
}

function showNextQuestion() {
  if (!state.answered && state.questionPool[state.currentIndex]) {
    validateCurrentAnswer();
    return;
  }

  state.currentIndex += 1;
  showCurrentQuestion();
}

function updateScoreAndProgress() {
  const total = state.questionPool.length || 1;
  const answeredCount = Math.min(state.currentIndex + (state.answered ? 1 : 0), total);
  const percent = Math.round((answeredCount / total) * 100);
  elements.scoreLabel.textContent = `Score : ${state.score} / ${state.questionPool.length}`;
  elements.progressFill.style.width = `${percent}%`;
}

// Exercice 2 : l'apprenant associe une commande a son role.
function renderSortingExercise() {
  elements.sortingList.innerHTML = "";
  elements.sortingFeedback.classList.add("hidden");

  shuffleArray(data.classificationItems).forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "sorting-row";
    row.dataset.expected = item.category;
    row.dataset.explanation = item.explanation;

    const code = document.createElement("code");
    code.textContent = item.command;

    const select = document.createElement("select");
    select.setAttribute("aria-label", `Categorie pour ${item.command}`);
    select.innerHTML = `<option value="">Choisir une categorie</option>`;
    data.classificationCategories.forEach((category) => {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      select.appendChild(option);
    });

    const feedback = document.createElement("span");
    feedback.className = "row-feedback";
    feedback.id = `sorting-feedback-${index}`;

    row.append(code, select, feedback);
    elements.sortingList.appendChild(row);
  });
}

function checkSortingExercise() {
  let correctCount = 0;
  const rows = elements.sortingList.querySelectorAll(".sorting-row");

  rows.forEach((row) => {
    const select = row.querySelector("select");
    const feedback = row.querySelector(".row-feedback");
    const isCorrect = select.value === row.dataset.expected;

    row.classList.toggle("is-correct", isCorrect);
    row.classList.toggle("is-wrong", !isCorrect);
    feedback.textContent = isCorrect
      ? "Correct"
      : `Attendu : ${row.dataset.expected}. ${row.dataset.explanation}`;

    if (isCorrect) {
      correctCount += 1;
    }
  });

  elements.sortingFeedback.className = correctCount === rows.length ? "feedback-box success" : "feedback-box warning";
  elements.sortingFeedback.textContent = `${correctCount} / ${rows.length} commandes bien classees.`;
}

// Exercice 3 : l'apprenant reconstruit un workflow Git dans le bon ordre.
function renderScenarioOptions() {
  data.orderScenarios.forEach((scenario) => {
    const option = document.createElement("option");
    option.value = scenario.id;
    option.textContent = scenario.title;
    elements.scenarioSelect.appendChild(option);
  });

  renderSelectedScenario();
}

function renderSelectedScenario() {
  const scenario = getSelectedScenario();
  state.currentOrder = shuffleArray(scenario.steps);
  elements.scenarioDescription.textContent = scenario.description;
  elements.orderingFeedback.classList.add("hidden");
  renderOrderingList();
}

function renderOrderingList() {
  elements.orderingList.innerHTML = "";

  state.currentOrder.forEach((command, index) => {
    const item = document.createElement("li");
    item.className = "ordering-item";

    const code = document.createElement("code");
    code.textContent = command;

    const controls = document.createElement("div");
    controls.className = "order-controls";

    const upButton = document.createElement("button");
    upButton.type = "button";
    upButton.textContent = "Monter";
    upButton.disabled = index === 0;
    upButton.addEventListener("click", () => moveOrderItem(index, -1));

    const downButton = document.createElement("button");
    downButton.type = "button";
    downButton.textContent = "Descendre";
    downButton.disabled = index === state.currentOrder.length - 1;
    downButton.addEventListener("click", () => moveOrderItem(index, 1));

    controls.append(upButton, downButton);
    item.append(code, controls);
    elements.orderingList.appendChild(item);
  });
}

function moveOrderItem(index, direction) {
  const targetIndex = index + direction;
  const moved = state.currentOrder[index];
  state.currentOrder[index] = state.currentOrder[targetIndex];
  state.currentOrder[targetIndex] = moved;
  renderOrderingList();
}

function checkOrderExercise() {
  const scenario = getSelectedScenario();
  const isCorrect = scenario.steps.every((step, index) => step === state.currentOrder[index]);
  const advice = getOrderAdvice(scenario);

  elements.orderingFeedback.className = isCorrect ? "feedback-box success" : "feedback-box warning";
  elements.orderingFeedback.innerHTML = isCorrect
    ? "<strong>Ordre correct.</strong><p>Tu as retrouve la logique du workflow Git.</p>"
    : `<strong>Ordre a revoir.</strong><p>${escapeHtml(advice)}</p><p>Ordre attendu : ${scenario.steps.map((step) => `<code>${escapeHtml(step)}</code>`).join(" puis ")}.</p>`;
}

function getOrderAdvice(scenario) {
  if (scenario.id !== "master-to-main") {
    return "Observe les dependances entre les commandes : on verifie, on prepare, puis on integre.";
  }

  const position = (step) => state.currentOrder.indexOf(step);
  const renameIndex = position("git branch -M main");
  const pushMainIndex = position("git push -u origin main");
  const settingsIndex = position("Aller dans GitHub -> Settings -> Branches -> Default branch");
  const chooseMainIndex = position("Choisir main comme branche par defaut");
  const deleteMasterIndex = position("git push origin --delete master");

  if (deleteMasterIndex < settingsIndex || deleteMasterIndex < chooseMainIndex) {
    return "Attention : GitHub refuse de supprimer la branche par defaut. Il faut d'abord definir main comme branche par defaut.";
  }

  if (pushMainIndex > settingsIndex || pushMainIndex > chooseMainIndex) {
    return "GitHub ne peut pas definir main comme branche par defaut si la branche main n'existe pas encore sur GitHub.";
  }

  if (renameIndex > pushMainIndex) {
    return "Avant d'envoyer main, il faut d'abord renommer la branche locale si elle s'appelle encore master.";
  }

  return "L'ordre logique est : renommer localement, envoyer main sur GitHub, changer la branche par defaut, puis supprimer master.";
}

function getSelectedScenario() {
  return data.orderScenarios.find((scenario) => scenario.id === elements.scenarioSelect.value) || data.orderScenarios[0];
}

// Les cartes conceptuelles relient vocabulaire, analogie et commande concrete.
function renderConceptCards() {
  elements.conceptGrid.innerHTML = "";

  data.concepts.forEach((concept) => {
    const card = document.createElement("article");
    card.className = "concept-card";
    card.innerHTML = `
      <h3>${escapeHtml(concept.name)}</h3>
      <p><b>Definition :</b> ${escapeHtml(concept.definition)}</p>
      <p><b>Analogie :</b> ${escapeHtml(concept.analogy)}</p>
      <p><b>Commande :</b> <code>${escapeHtml(concept.command)}</code></p>
      <p><b>Exemple :</b> ${escapeHtml(concept.example)}</p>
      ${concept.details ? `<ul>${concept.details.map((detail) => `<li>${escapeHtml(detail)}</li>`).join("")}</ul>` : ""}
      ${concept.warning ? `<p class="concept-warning"><b>Attention :</b> ${escapeHtml(concept.warning)}</p>` : ""}
    `;
    elements.conceptGrid.appendChild(card);
  });
}

// Gestion locale des erreurs pour permettre une revision ciblee.
function getMistakes() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || [];
  } catch (error) {
    return [];
  }
}

function saveMistake(question, answer) {
  const mistakes = getMistakes();
  const existing = mistakes.find((item) => item.questionId === question.id);

  if (existing) {
    existing.count += 1;
    existing.lastAnswer = answer;
    existing.updatedAt = new Date().toISOString();
  } else {
    mistakes.push({
      questionId: question.id,
      lastAnswer: answer,
      count: 1,
      updatedAt: new Date().toISOString()
    });
  }

  localStorage.setItem(storageKey, JSON.stringify(mistakes));
}

function removeMistake(questionId) {
  const mistakes = getMistakes().filter((item) => item.questionId !== questionId);
  localStorage.setItem(storageKey, JSON.stringify(mistakes));
}

function clearMistakes() {
  localStorage.removeItem(storageKey);
  renderMistakes();
  renderHomeStats();
}

function renderMistakes() {
  const mistakes = getMistakes();
  elements.homeMistakeCount.textContent = mistakes.length;

  if (mistakes.length === 0) {
    elements.mistakesList.innerHTML = `<div class="empty-state">Aucune erreur enregistree. Les questions ratees apparaitront ici.</div>`;
    return;
  }

  elements.mistakesList.innerHTML = "";
  mistakes.forEach((mistake) => {
    const question = data.questions.find((item) => item.id === mistake.questionId);
    if (!question) {
      return;
    }

    const item = document.createElement("article");
    item.className = "mistake-card";
    item.innerHTML = `
      <h3>${escapeHtml(question.category)} - ${escapeHtml(question.concept)}</h3>
      <p>${escapeHtml(question.task)}</p>
      <p><b>Derniere reponse :</b> <code>${escapeHtml(mistake.lastAnswer || "(vide)")}</code></p>
      <p><b>Commande a revoir :</b> <code>${escapeHtml(question.expectedAnswers[0])}</code></p>
      <p><b>Nombre d'essais rates :</b> ${mistake.count}</p>
    `;
    elements.mistakesList.appendChild(item);
  });
}

function renderHomeStats() {
  elements.homeQuestionCount.textContent = data.questions.length;
  elements.homeMistakeCount.textContent = getMistakes().length;
}

function normalizeCommand(command) {
  return command
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeForComparison(value) {
  return normalizeCommand(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function shuffleArray(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
