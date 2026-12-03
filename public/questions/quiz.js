const QUESTIONS = [
  {
    id: 1,
    prompt: "What is this project's weight? (In terms of final grade)",
    answers: ["30%", "35%", "25%"],
    correctIndex: 0
  },
  {
    id: 2,
    prompt: "Which of these is used for dummy text?",
    answers: ["Losum Iprem", "Ipsem Lorom", "Lorem Ipsum"],
    correctIndex: 2
  },
  {
    id: 3,
    prompt: "What does HTML stand for?",
    answers: [
      "HyperLink Text Markup Language",
      "Hypertext Markup Language",
      "Hyperlinks and Text Markup Language"
    ],
    correctIndex: 1
  },
  {
    id: 4,
    prompt: "Using JavaScript, how do you change the text on the website?",
    answers: ['document.change("Text")', 'document.edit("Text")', 'document.write("Text")'],
    correctIndex: 2
  },
  {
    id: 5,
    prompt: "How do you usually make a integer in JavaScript?",
    answers: ["let Number", "int Number", "num Number"],
    correctIndex: 0
  },
  {
    id: 6,
    prompt: "What are Dr. Thiago Ferreira's office hours?",
    answers: [
      "Mon-Thu, 2:00pm - 3:30pm",
      "Mon/Wed, 2:30pm - 4:00pm",
      "Mon/Wed, 2:00pm - 3:30pm"
    ],
    correctIndex: 2
  },
  {
    id: 7,
    prompt: "How do you add an image with hover text?",
    answers: [
      'img src="image.png" hover="Text"',
      'img src="image.png" title="Text"',
      'img src="image.png" alt="Text"'
    ],
    correctIndex: 1
  },
  {
    id: 8,
    prompt: "Which of these lines took you to the next question in the midterm version of this quiz?",
    answers: [
      'a src="Question-9.html" class="btn btn-primary">This one! /a',
      'a href="Question-9.hmtl" class="btn btn-primary">This one! /a',
      'a href="Question-9.html" class="btn btn-primary">This one! /a'
    ],
    correctIndex: 2
  },
  {
    id: 9,
    prompt: "What happens if you turn in an assignment one day late?",
    answers: ["You get a 5% penalty", "You get a 15% penalty", "You get a 10% penalty"],
    correctIndex: 2
  },
  {
    id: 10,
    prompt: "What was the original title for this project?",
    answers: ["Midterm Project", "Save James", "Trivia Game"],
    correctIndex: 1
  },
  {
    id: 11,
    prompt: "How many item(s) are due on Dec 2nd?)",
    answers: ["1", "3", "2"],
    correctIndex: 1
  },
  {
    id: 12,
    prompt: "What was the original title for this project?",
    answers: ["Midterm Project", "Save James", "Trivia Game"],
    correctIndex: 1
  },
  {
    id: 13,
    prompt: "What was the original title for this project?",
    answers: ["Midterm Project", "Save James", "Trivia Game"],
    correctIndex: 1
  },
  {
    id: 14,
    prompt: "What was the original title for this project?",
    answers: ["Midterm Project", "Save James", "Trivia Game"],
    correctIndex: 1
  },
  {
    id: 15,
    prompt: "The original idea for Database usage in this project was what?",
    answers: ["To keep track of lives", "For leaderboard times, same as now", "Store questions and answers"],
    correctIndex: 2
  },
  {
    id: 16,
    prompt: "What was the original title for this project?",
    answers: ["Midterm Project", "Save James", "Trivia Game"],
    correctIndex: 1
  },
  {
    id: 17,
    prompt: "What was the original title for this project?",
    answers: ["Midterm Project", "Save James", "Trivia Game"],
    correctIndex: 1
  },
  {
    id: 18,
    prompt: "What is the DEFAULT port number for HTTP?",
    answers: ["80", "443", "8080"],
    correctIndex: 0
  },
  {
    id: 19,
    prompt: "What is the DEFAULT port number for HTTPS?",
    answers: ["80", "443", "8080"],
    correctIndex: 1
  },
  {
    id: 20,
    prompt: "How many total questions are there (in all, not just in one run)?",
    answers: ["25", "27", "30"],
    correctIndex: 2
  },
  {
    id: 21,
    prompt: "Supplying applications is an example of?",
    answers: ["IaaS", "PaaS", "SaaS"],
    correctIndex: 2
  },
  {
    id: 22,
    prompt: "Which of these is an example of a benefit the user gets with PaaS?",
    answers: ["They get a free PC", "They get a useful application", "They don't have to manage the database themselves"],
    correctIndex: 2
  },
  {
    id: 23,
    prompt: "Which cloud type is out of place?",
    answers: ["Rain", "Hybrid", "Public"],
    correctIndex: 0
  },
  {
    id: 24,
    prompt: "What is the command to run a server with Node?",
    answers: ["node server.js", "npm start", "node app.js"],
    correctIndex: 0
  },
  {
    id: 25,
    prompt: "AJAX stands for...",
    answers: ["Asynchronous JavaScript and XML", "Advanced JavaScript and XML", "Automated JavaScript and XML"],
    correctIndex: 0
  },
  {
    id: 26,
    prompt: "JSON stands for...",
    answers: ["Java Source Notation", "JavaScript Object Notation", "JavaScript Oriented Notation"],
    correctIndex: 1
  },
  {
    id: 27,
    prompt: "RESTful stands for...",
    answers: ["Responsive Style Transfer", "Remote Service Task", "Representational State Transfer"],
    correctIndex: 2
  },
  {
    id: 28,
    prompt: "What is the weight for the reflections? (As a percentage of the final grade)",
    answers: ["3%", "5%", "2%"],
    correctIndex: 1
  },
  {
    id: 29,
    prompt: "How do you pronounce Nginx?",
    answers: ["N Jinx", "Engine-X", "N-Gin-X"],
    correctIndex: 1
  },
  {
    id: 30,
    prompt: "Lucky, you got the 30th questions! The answer is the first button!",
    answers: ["This one!", "Not this one.", "Also not this one."],
    correctIndex: 0
  }
];

const STORAGE_KEY = "iti200TriviaGame";
const MAX_LIVES = 3;
const QUESTIONS_PER_GAME = 10;
const HOME_URL = "../Home.html";
let timerInterval;

function showError(message) {
  const alert = document.createElement("div");
  alert.className = "alert alert-danger m-3";
  alert.setAttribute("role", "alert");
  alert.textContent = message;
  document.body.prepend(alert);
}

function saveGame(game) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(game));
    return true;
  } catch (error) {
    showError(`Your game could not be saved in this browser: ${error.message}`);
    return false;
  }
}

function loadGame() {
  let saved;
  try {
    saved = window.localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    showError(`Your saved game could not be read: ${error.message}`);
    return null;
  }

  if (saved === null) {
    return null;
  }

  try {
    const game = JSON.parse(saved);
    const validOrder = Array.isArray(game.order)
      && game.order.length === QUESTIONS_PER_GAME
      && new Set(game.order).size === QUESTIONS_PER_GAME
      && game.order.every((id) => QUESTIONS.some((question) => question.id === id));
    const validAnswers = game.answers
      && typeof game.answers === "object"
      && !Array.isArray(game.answers)
      && Object.values(game.answers).every((answer) => (
        answer
        && typeof answer.answer === "string"
        && typeof answer.correct === "boolean"
      ));

    if (
      !validOrder
      || !Number.isInteger(game.currentIndex)
      || game.currentIndex < 0
      || game.currentIndex > QUESTIONS_PER_GAME
      || !Number.isInteger(game.lives)
      || game.lives < 0
      || game.lives > MAX_LIVES
      || !validAnswers
    ) {
      throw new Error("The saved game data is incomplete or invalid.");
    }

    if (!Number.isFinite(game.startedAt)) {
      game.startedAt = Date.now();
      saveGame(game);
    }

    const uniqueOrder = removeRepeatedQuestions(game.order);
    if (uniqueOrder.some((id, index) => id !== game.order[index])) {
      game.order = uniqueOrder;
      saveGame(game);
    }

    return game;
  } catch (error) {
    showError(`Your saved game could not be loaded: ${error.message}`);
    return null;
  }
}

function questionKey(question) {
  return question.prompt.trim().toLowerCase();
}

function uniqueQuestionIds() {
  const seenPrompts = new Set();
  return QUESTIONS
    .filter((question) => {
      const key = questionKey(question);
      if (seenPrompts.has(key)) {
        return false;
      }
      seenPrompts.add(key);
      return true;
    })
    .map((question) => question.id);
}

function shuffledQuestionIds(ids = uniqueQuestionIds()) {
  ids = [...ids];
  for (let index = ids.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [ids[index], ids[swapIndex]] = [ids[swapIndex], ids[index]];
  }
  return ids.slice(0, QUESTIONS_PER_GAME);
}

function removeRepeatedQuestions(order) {
  const seenPrompts = new Set();
  const uniqueOrder = order.filter((id) => {
    const question = QUESTIONS.find((item) => item.id === id);
    const key = questionKey(question);
    if (seenPrompts.has(key)) {
      return false;
    }
    seenPrompts.add(key);
    return true;
  });
  const remainingIds = uniqueQuestionIds().filter((id) => {
    const question = QUESTIONS.find((item) => item.id === id);
    return !seenPrompts.has(questionKey(question));
  });

  return uniqueOrder.concat(
    shuffledQuestionIds(remainingIds).slice(0, QUESTIONS_PER_GAME - uniqueOrder.length)
  );
}

function startGame(event) {
  event.preventDefault();
  const game = {
    order: shuffledQuestionIds(),
    currentIndex: 0,
    lives: MAX_LIVES,
    answers: {},
    lastAnswerCorrect: null,
    startedAt: Date.now(),
    endTimeMs: null
  };

  if (saveGame(game)) {
    window.location.href = "questions/Question-1.html";
  }
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

function formatElapsedTime(milliseconds) {
  const totalMilliseconds = Math.max(0, Math.floor(milliseconds));
  const totalSeconds = Math.floor(totalMilliseconds / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const remainingMilliseconds = String(totalMilliseconds % 1000).padStart(3, "0");
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");

  return hours > 0
    ? `${hours}:${formattedMinutes}:${formattedSeconds}.${remainingMilliseconds}`
    : `${formattedMinutes}:${formattedSeconds}.${remainingMilliseconds}`;
}

async function saveQuizTime(milliseconds) {
  const response = await fetch("/save", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams({
      time: formatElapsedTime(milliseconds)
    })
  });

  if (!response.ok) {
    throw new Error(`The database returned status ${response.status}.`);
  }
}

function showTimeSaveError() {
  if (new URLSearchParams(window.location.search).has("saveFailed")) {
    showError("Your quiz is complete, but its time could not be saved to the database.");
  }
}

function updateTimer(game, timer) {
  const elapsed = Number.isFinite(game.elapsedMs)
    ? game.elapsedMs
    : Date.now() - game.startedAt;
  timer.textContent = `Time: ${formatElapsedTime(elapsed)}`;
}

function startTimer(game, timer) {
  window.clearInterval(timerInterval);
  updateTimer(game, timer);
  timerInterval = window.setInterval(() => updateTimer(game, timer), 10);
}

function makeLivesDisplay(lives) {
  const display = makeElement("div", "d-flex align-items-center gap-2 mb-2");
  display.setAttribute("role", "img");
  display.setAttribute("aria-label", `Lives: ${lives} of ${MAX_LIVES} remaining`);

  for (let index = 0; index < MAX_LIVES; index += 1) {
    const heart = makeElement("img");
    heart.src = index < lives
      ? "../image-folder/Heart.jpg"
      : "../image-folder/Broken Heart.jpg";
    heart.alt = "";
    heart.setAttribute("aria-hidden", "true");
    heart.width = 40;
    heart.height = 40;
    display.append(heart);
  }

  return display;
}

function renderQuestion(game) {
  if (game.lives === 0) {
    window.location.href = "Question-!.html?gameOver=1";
    return;
  }

  if (game.currentIndex >= QUESTIONS_PER_GAME) {
    window.location.href = "../Win.html";
    return;
  }

  const questionId = game.order[game.currentIndex];
  const question = QUESTIONS.find((item) => item.id === questionId);
  if (!question) {
    showError("This question could not be found in the saved game.");
    return;
  }

  document.title = `Question ${game.currentIndex + 1} of ${QUESTIONS_PER_GAME}`;
  document.body.style.backgroundColor = "#f4f6fb";

  const container = makeElement("main", "container py-5");
  const heading = makeElement("section", "card shadow-sm mb-4");
  const headingBody = makeElement("div", "card-body p-4");
  headingBody.append(
    makeElement("p", "text-primary fw-semibold mb-2", `Question ${game.currentIndex + 1} of ${QUESTIONS_PER_GAME}`),
    makeElement("h1", "h3 mb-3", question.prompt),
    makeLivesDisplay(game.lives)
  );

  const timer = makeElement("p", "text-muted mb-3");
  timer.setAttribute("role", "timer");
  timer.setAttribute("aria-label", "Time spent on the quiz");
  headingBody.append(timer);
  startTimer(game, timer);

  const progress = makeElement("div", "progress");
  progress.setAttribute("role", "progressbar");
  progress.setAttribute("aria-label", "Quiz progress");
  progress.setAttribute("aria-valuenow", String(game.currentIndex));
  progress.setAttribute("aria-valuemin", "0");
  progress.setAttribute("aria-valuemax", String(QUESTIONS_PER_GAME));
  const progressBar = makeElement("div", "progress-bar");
  progressBar.style.width = `${(game.currentIndex / QUESTIONS_PER_GAME) * 100}%`;
  progressBar.textContent = `${Math.round((game.currentIndex / QUESTIONS_PER_GAME) * 100)}%`;
  progress.append(progressBar);
  headingBody.append(progress);
  heading.append(headingBody);
  container.append(heading);

  if (game.lastAnswerCorrect !== null) {
    const feedback = game.lastAnswerCorrect
      ? "Correct! Your answer has been saved."
      : `Not quite. You lost a life. ${game.lives} ${game.lives === 1 ? "life" : "lives"} remaining.`;
    container.append(makeElement(
      "p",
      `alert ${game.lastAnswerCorrect ? "alert-success" : "alert-warning"}`,
      feedback
    ));
  }

  const answers = makeElement("div", "row g-3");
  question.answers.forEach((answer, answerIndex) => {
    const column = makeElement("div", "col-12 col-md-4");
    const button = makeElement("button", "btn btn-outline-primary w-100 h-100 p-3", answer);
    button.type = "button";
    button.dataset.answerIndex = String(answerIndex);
    button.addEventListener("click", () => submitAnswer(game, question, answerIndex));
    column.append(button);
    answers.append(column);
  });
  container.append(answers);

  const oldContainer = document.querySelector(".container");
  if (oldContainer) {
    oldContainer.replaceWith(container);
  } else {
    document.body.append(container);
  }
}

async function submitAnswer(game, question, answerIndex) {
  if (Number.isFinite(game.endTimeMs)) {
    return;
  }

  const isCorrect = answerIndex === question.correctIndex;
  game.answers[String(question.id)] = {
    answer: question.answers[answerIndex],
    correct: isCorrect
  };
  game.lastAnswerCorrect = isCorrect;
  if (!isCorrect) {
    game.lives -= 1;
  }
  game.currentIndex += 1;

  if (game.lives === 0 || game.currentIndex === QUESTIONS_PER_GAME) {
    game.elapsedMs = Date.now() - game.startedAt;
    game.endTimeMs = game.elapsedMs;
  }

  if (!saveGame(game)) {
    return;
  }

  let timeSaveFailed = false;
  if (Number.isFinite(game.endTimeMs)) {
    try {
      await saveQuizTime(game.endTimeMs);
    } catch (error) {
      console.error("Could not save the quiz time:", error);
      timeSaveFailed = true;
    }
  }

  if (game.lives === 0) {
    window.location.href = `Question-!.html?gameOver=1${timeSaveFailed ? "&saveFailed=1" : ""}`;
  } else if (game.currentIndex === QUESTIONS_PER_GAME) {
    window.location.href = `../Win.html${timeSaveFailed ? "?saveFailed=1" : ""}`;
  } else {
    // Keep every randomized question on this single page. Some randomized
    // question IDs do not have matching standalone HTML files.
    window.location.href = `Question-1.html?step=${game.currentIndex}`;
  }
}

function renderGameOver(game) {
  document.title = "Game Over";
  document.body.style.backgroundColor = "#f4f6fb";
  const correctCount = Object.values(game.answers).filter((answer) => answer.correct).length;
  const container = makeElement("main", "container py-5");
  const card = makeElement("section", "card shadow-sm text-center mx-auto");
  card.style.maxWidth = "600px";
  const body = makeElement("div", "card-body p-5");
  body.append(
    makeElement("h1", "h2 mb-3", "Game over"),
    makeElement("p", "lead", "You are out of lives."),
    makeElement("p", "mb-2", `You answered ${correctCount} of ${Object.keys(game.answers).length} questions correctly.`),
    makeElement("p", "mb-4", `Time: ${formatElapsedTime(game.elapsedMs ?? Date.now() - game.startedAt)}`)
  );
  const restart = makeElement("a", "btn btn-primary", "Try again");
  restart.href = HOME_URL;
  body.append(restart);
  card.append(body);
  container.append(card);
  const oldContainer = document.querySelector(".container");
  if (oldContainer) {
    oldContainer.replaceWith(container);
  } else {
    document.body.append(container);
  }
}

function renderWinSummary() {
  const game = loadGame();
  if (!game) {
    return;
  }

  const content = document.querySelector(".win-page .content");
  if (!content) {
    return;
  }

  const correctCount = Object.values(game.answers).filter((answer) => answer.correct).length;
  const endTimeMs = Number.isFinite(game.endTimeMs)
    ? game.endTimeMs
    : game.elapsedMs ?? Date.now() - game.startedAt;
  const summary = makeElement(
    "p",
    "message",
    `You got ${correctCount} of ${QUESTIONS_PER_GAME} questions right, finished with ${game.lives} ${game.lives === 1 ? "life" : "lives"} left, and completed the quiz in ${formatElapsedTime(endTimeMs)}.`
  );
  const card = content.querySelector(".card");
  if (card) {
    card.after(summary);
  }
}

function reconcileQuestionLocation(game) {
  const fileName = window.location.pathname.split("/").pop().toLowerCase();
  const step = Number(new URLSearchParams(window.location.search).get("step"));
  const currentStep = game.currentIndex;

  if (fileName !== "question-1.html") {
    window.location.replace(`Question-1.html?step=${currentStep}`);
    return false;
  }

  if (window.location.search && (!Number.isInteger(step) || step !== currentStep)) {
    window.history.replaceState({}, "", `Question-1.html?step=${currentStep}`);
  } else if (!window.location.search) {
    window.history.replaceState({}, "", `Question-1.html?step=${currentStep}`);
  }

  return true;
}

function initializeQuizPage() {
  if (document.body.classList.contains("home-page")) {
    const beginLink = document.querySelector(".play-link");
    if (beginLink) {
      beginLink.addEventListener("click", startGame);
    }
  } else if (document.body.classList.contains("win-page")) {
    renderWinSummary();
  } else if (document.querySelector(".container")) {
    const game = loadGame();
    if (game) {
      if (new URLSearchParams(window.location.search).has("gameOver") || game.lives === 0) {
        renderGameOver(game);
        showTimeSaveError();
      } else if (reconcileQuestionLocation(game)) {
        renderQuestion(game);
      }
    }
  }
  if (document.body.classList.contains("win-page")) {
    showTimeSaveError();
  }
}

initializeQuizPage();
