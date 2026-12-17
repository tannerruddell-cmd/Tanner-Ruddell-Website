"use strict";

const questions = [
  {
    category: "2011 Championship",
    prompt: "Which team did the Dallas Mavericks defeat to win the 2011 NBA Finals?",
    options: ["Miami Heat", "Oklahoma City Thunder", "Los Angeles Lakers", "Boston Celtics"],
    answer: "Miami Heat",
    explanation: "Dallas beat Miami 4–2, winning Game 6 by 105–95."
  },
  {
    category: "Finals MVP",
    prompt: "Who was named 2011 NBA Finals MVP?",
    options: ["Dirk Nowitzki", "Jason Terry", "Dwyane Wade", "Jason Kidd"],
    answer: "Dirk Nowitzki",
    explanation: "Nowitzki earned Finals MVP after leading Dallas to its first NBA championship."
  },
  {
    category: "Championship Records",
    prompt: "Which player won the most NBA championships as a player, with 11?",
    options: ["Bill Russell", "Sam Jones", "Michael Jordan", "Kareem Abdul-Jabbar"],
    answer: "Bill Russell",
    explanation: "Russell won 11 championships with the Boston Celtics from 1957 to 1969."
  },
  {
    category: "Finals MVP Records",
    prompt: "Who holds the record for the most NBA Finals MVP awards?",
    options: ["Michael Jordan", "LeBron James", "Magic Johnson", "Kobe Bryant"],
    answer: "Michael Jordan",
    explanation: "Jordan won the Finals MVP award six times, once in each of Chicago's six title runs."
  },
  {
    category: "Finals Records",
    prompt: "Which player has the most NBA Finals series losses, with eight?",
    options: ["Jerry West", "Elgin Baylor", "LeBron James", "Wilt Chamberlain"],
    answer: "Jerry West",
    explanation: "West appeared in nine Finals and lost eight series; the Lakers won in 1972."
  },
  {
    category: "Finals MVP Records",
    prompt: "Who is the only player to win Finals MVP while playing for the losing team?",
    options: ["Jerry West", "Rick Barry", "Julius Erving", "Larry Bird"],
    answer: "Jerry West",
    explanation: "West won the inaugural Finals MVP award in 1969, even though the Lakers lost the series to Boston."
  },
  {
    category: "Comebacks",
    prompt: "Which team came back from a 3–1 deficit to win the 2016 NBA Finals?",
    options: ["Cleveland Cavaliers", "Golden State Warriors", "Toronto Raptors", "San Antonio Spurs"],
    answer: "Cleveland Cavaliers",
    explanation: "Cleveland won three straight games to beat Golden State 4–3, completing the first 3–1 comeback in Finals history."
  },
  {
    category: "Finals Records",
    prompt: "Who scored a Finals-record 61 points in a game in 1962?",
    options: ["Elgin Baylor", "Wilt Chamberlain", "Jerry West", "Bill Russell"],
    answer: "Elgin Baylor",
    explanation: "Baylor scored 61 for the Lakers against the Celtics in Game 5 of the 1962 Finals."
  },
  {
    category: "Shooting Efficiency",
    prompt: "In the 2011 Finals, who had the highest field-goal percentage among players with at least 50 attempts?",
    options: ["Dwyane Wade", "Jason Terry", "LeBron James", "Dirk Nowitzki"],
    answer: "Dwyane Wade",
    explanation: "Wade shot 54.6% from the field. The 50-attempt minimum keeps a small number of shots from deciding the comparison."
  },
  {
    category: "2011 Championship",
    prompt: "Who led all scorers with 27 points in the Mavericks' title-clinching Game 6 in 2011?",
    options: ["Jason Terry", "Dirk Nowitzki", "Dwyane Wade", "LeBron James"],
    answer: "Jason Terry",
    explanation: "Terry scored 27 points as Dallas closed out Miami 105–95."
  }
];

const correctCount = document.getElementById("correctCount");
const pointsCount = document.getElementById("pointsCount");
const streakCount = document.getElementById("streakCount");
const questionCount = document.getElementById("questionCount");
const progressPercent = document.getElementById("progressPercent");
const progressBar = document.getElementById("progressBar");
const progressFill = document.getElementById("progressFill");
const questionCategory = document.getElementById("questionCategory");
const questionText = document.getElementById("questionText");
const answerButtons = document.getElementById("answerButtons");
const answerFeedback = document.getElementById("answerFeedback");
const nextButton = document.getElementById("nextButton");
const quizPanel = document.getElementById("quizPanel");
const resultsPanel = document.getElementById("resultsPanel");
const resultsTitle = document.getElementById("resultsTitle");
const resultsMessage = document.getElementById("resultsMessage");
const finalCorrect = document.getElementById("finalCorrect");
const finalPoints = document.getElementById("finalPoints");
const playAgainButton = document.getElementById("playAgainButton");

let roundQuestions = [];
let questionIndex = 0;
let correctAnswers = 0;
let points = 0;
let streak = 0;
let hasAnswered = false;

function shuffle(items) {
  const shuffled = items.slice();
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function updateScoreboard() {
  correctCount.textContent = `${correctAnswers} / ${roundQuestions.length}`;
  pointsCount.textContent = String(points);
  streakCount.textContent = String(streak);
}

function updateProgress(completed) {
  const percentage = Math.round((completed / roundQuestions.length) * 100);
  questionCount.textContent = `Question ${Math.min(questionIndex + 1, roundQuestions.length)} of ${roundQuestions.length}`;
  progressPercent.textContent = `${percentage}%`;
  progressBar.setAttribute("aria-valuenow", String(completed));
  progressFill.style.width = `${percentage}%`;
}

function renderQuestion() {
  const question = roundQuestions[questionIndex];
  hasAnswered = false;
  questionCategory.textContent = question.category;
  questionText.textContent = question.prompt;
  answerButtons.replaceChildren();
  answerFeedback.hidden = true;
  answerFeedback.textContent = "";
  answerFeedback.className = "answer-feedback";
  nextButton.hidden = true;
  nextButton.textContent = questionIndex === roundQuestions.length - 1 ? "See final score" : "Next question";
  updateProgress(questionIndex);

  shuffle(question.options).forEach((option) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => chooseAnswer(option));
    answerButtons.append(button);
  });

  questionText.focus();
}

function chooseAnswer(selectedAnswer) {
  if (hasAnswered) return;
  hasAnswered = true;

  const question = roundQuestions[questionIndex];
  const isCorrect = selectedAnswer === question.answer;
  Array.from(answerButtons.children).forEach((button) => {
    button.disabled = true;
    if (button.textContent === question.answer) button.classList.add("is-correct");
    if (button.textContent === selectedAnswer && !isCorrect) button.classList.add("is-incorrect");
  });

  if (isCorrect) {
    correctAnswers += 1;
    streak += 1;
    points += streak > 1 ? 150 : 100;
    answerFeedback.textContent = `Correct! ${question.explanation}`;
    answerFeedback.classList.add("is-correct");
  } else {
    streak = 0;
    answerFeedback.textContent = `Not quite. The answer is ${question.answer}. ${question.explanation}`;
    answerFeedback.classList.add("is-incorrect");
  }

  updateScoreboard();
  updateProgress(questionIndex + 1);
  answerFeedback.hidden = false;
  nextButton.hidden = false;
  nextButton.focus();
}

function finishRound() {
  quizPanel.hidden = true;
  resultsPanel.hidden = false;
  finalCorrect.textContent = `${correctAnswers} / ${roundQuestions.length}`;
  finalPoints.textContent = String(points);

  if (correctAnswers === roundQuestions.length) {
    resultsTitle.textContent = "Finals MVP performance!";
    resultsMessage.textContent = "Perfect game. You know your NBA Finals history.";
  } else if (correctAnswers >= 7) {
    resultsTitle.textContent = "All-Star level!";
    resultsMessage.textContent = "Strong run. You know your way around the Finals.";
  } else if (correctAnswers >= 4) {
    resultsTitle.textContent = "Solid season.";
    resultsMessage.textContent = "You got a few big ones. Run it back for a better score.";
  } else {
    resultsTitle.textContent = "Back to the film room.";
    resultsMessage.textContent = "The Finals are full of surprises. Give it another shot.";
  }

  resultsTitle.focus();
}

nextButton.addEventListener("click", () => {
  if (!hasAnswered) return;
  questionIndex += 1;
  if (questionIndex >= roundQuestions.length) {
    finishRound();
  } else {
    renderQuestion();
  }
});

function startRound() {
  roundQuestions = shuffle(questions);
  questionIndex = 0;
  correctAnswers = 0;
  points = 0;
  streak = 0;
  quizPanel.hidden = false;
  resultsPanel.hidden = true;
  updateScoreboard();
  renderQuestion();
}

playAgainButton.addEventListener("click", startRound);
startRound();
