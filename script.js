const questions = [
  {
    title: "A business buys equipment for €1,000 cash. What is the correct double-entry?",
    answers: [
      "Debit Equipment, Credit Cash",
      "Debit Cash, Credit Equipment",
      "Debit Sales, Credit Cash",
      "Debit Equipment, Credit Sales"
    ],
    correct: 0,
    feedback: "Equipment increases, so it is debited. Cash decreases, so it is credited."
  },
  {
    title: "Which equation must always balance in accounting?",
    answers: [
      "Assets = Liabilities + Equity",
      "Profit = Assets + Drawings",
      "Cash = Sales - Expenses",
      "Equity = Income + Inventory"
    ],
    correct: 0,
    feedback: "The accounting equation shows how the business resources are funded."
  },
  {
    title: "A customer buys goods on credit. Which account is usually debited?",
    answers: [
      "Receivables",
      "Cash",
      "Payables",
      "Bank loan"
    ],
    correct: 0,
    feedback: "The customer owes the business money, so receivables increase."
  },
  {
    title: "Which principle records expenses in the same period as the income they helped earn?",
    answers: [
      "Matching principle",
      "Going concern",
      "Business entity",
      "Materiality"
    ],
    correct: 0,
    feedback: "The matching principle connects related income and expenses in the same period."
  },
  {
    title: "The owner pays a personal phone bill using private money. Should it be recorded in the business accounts?",
    answers: [
      "No, because of the business entity principle",
      "Yes, because all owner payments are business expenses",
      "Yes, because it reduces business cash",
      "No, because expenses are never recorded"
    ],
    correct: 0,
    feedback: "The business entity principle keeps the owner's personal finances separate from the business."
  },
  {
    title: "A business receives a utility bill for this month but will pay it next month. What principle explains recording it now?",
    answers: [
      "Accrual principle",
      "Going concern",
      "Materiality",
      "Consistency"
    ],
    correct: 0,
    feedback: "The accrual principle records expenses when they happen, even if cash is paid later."
  },
  {
    title: "Which account normally increases with a credit?",
    answers: [
      "Sales revenue",
      "Cash",
      "Rent expense",
      "Inventory"
    ],
    correct: 0,
    feedback: "Income accounts, including sales revenue, normally increase with a credit."
  },
  {
    title: "Why is consistency important in accounting?",
    answers: [
      "It helps users compare results between periods",
      "It means every transaction must use cash",
      "It removes the need for a trial balance",
      "It makes assets equal to expenses"
    ],
    correct: 0,
    feedback: "Using consistent methods makes financial information easier to compare."
  }
];

const trainerScenarios = [
  {
    title: "The business buys inventory for €700 cash.",
    explanation: "Inventory increases and cash decreases.",
    rows: [
      ["Inventory", "€700", ""],
      ["Cash", "", "€700"]
    ]
  },
  {
    title: "The business takes a €3,000 bank loan.",
    explanation: "Bank cash increases and the loan liability increases.",
    rows: [
      ["Bank", "€3,000", ""],
      ["Bank loan", "", "€3,000"]
    ]
  },
  {
    title: "The business pays wages of €450 by bank transfer.",
    explanation: "Wages are an expense and the bank balance falls.",
    rows: [
      ["Wages expense", "€450", ""],
      ["Bank", "", "€450"]
    ]
  },
  {
    title: "A customer pays €800 owed from an earlier credit sale.",
    explanation: "Bank increases and receivables decrease.",
    rows: [
      ["Bank", "€800", ""],
      ["Receivables", "", "€800"]
    ]
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionCount = document.querySelector("#question-count");
const scoreLabel = document.querySelector("#score");
const questionTitle = document.querySelector("#question-title");
const answerList = document.querySelector("#answer-list");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#next-question");
const trainerCount = document.querySelector("#trainer-count");
const trainerTitle = document.querySelector("#trainer-title");
const trainerHint = document.querySelector("#trainer-hint");
const trainerAnswer = document.querySelector("#trainer-answer");
const showEntryButton = document.querySelector("#show-entry");
const nextEntryButton = document.querySelector("#next-entry");

let currentScenario = 0;

function renderQuestion() {
  if (!questionCount || !scoreLabel || !questionTitle || !answerList || !feedback || !nextButton) {
    return;
  }

  const question = questions[currentQuestion];
  answered = false;
  questionCount.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  scoreLabel.textContent = `Score: ${score}`;
  questionTitle.textContent = question.title;
  feedback.textContent = "Choose one answer.";
  nextButton.textContent = currentQuestion === questions.length - 1 ? "Finish quiz" : "Next question";
  nextButton.disabled = true;
  answerList.innerHTML = "";

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.type = "button";
    button.textContent = answer;
    button.addEventListener("click", () => checkAnswer(index));
    answerList.append(button);
  });
}

function checkAnswer(selectedIndex) {
  if (answered) {
    return;
  }

  const question = questions[currentQuestion];
  const answerButtons = [...document.querySelectorAll(".answer-option")];
  answered = true;
  nextButton.disabled = false;

  answerButtons.forEach((button, index) => {
    button.disabled = true;
    if (index === question.correct) {
      button.classList.add("correct");
    }
  });

  if (selectedIndex === question.correct) {
    score += 1;
    scoreLabel.textContent = `Score: ${score}`;
    feedback.textContent = `Correct. ${question.feedback}`;
  } else {
    answerButtons[selectedIndex].classList.add("incorrect");
    feedback.textContent = `Not quite. ${question.feedback}`;
  }
}

if (nextButton) {
  nextButton.addEventListener("click", () => {
    if (currentQuestion < questions.length - 1) {
      currentQuestion += 1;
      renderQuestion();
      return;
    }

    questionTitle.textContent = `Quiz complete: ${score} out of ${questions.length}`;
    answerList.innerHTML = "";
    feedback.textContent = score === questions.length
      ? "Excellent work. You have a strong start with the basics."
      : "Good attempt. Review the lesson cards, then try again.";
    nextButton.textContent = "Restart quiz";
    nextButton.disabled = false;
    currentQuestion = -1;
    score = 0;
  });
}

function renderScenario() {
  if (!trainerCount || !trainerTitle || !trainerHint || !trainerAnswer || !showEntryButton) {
    return;
  }

  const scenario = trainerScenarios[currentScenario];
  trainerCount.textContent = `Scenario ${currentScenario + 1} of ${trainerScenarios.length}`;
  trainerTitle.textContent = scenario.title;
  trainerHint.textContent = "Think about which account increases and which account decreases.";
  trainerAnswer.hidden = true;
  showEntryButton.disabled = false;
}

function showScenarioEntry() {
  const scenario = trainerScenarios[currentScenario];
  const rows = scenario.rows
    .map((row) => `
      <tr>
        <td>${row[0]}</td>
        <td>${row[1]}</td>
        <td>${row[2]}</td>
      </tr>
    `)
    .join("");

  trainerAnswer.innerHTML = `
    <strong>${scenario.explanation}</strong>
    <table>
      <thead>
        <tr>
          <th>Account</th>
          <th>Debit</th>
          <th>Credit</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
  trainerAnswer.hidden = false;
  trainerHint.textContent = "Compare the answer with the debit and credit guide above.";
  showEntryButton.disabled = true;
}

if (showEntryButton) {
  showEntryButton.addEventListener("click", showScenarioEntry);
}

if (nextEntryButton) {
  nextEntryButton.addEventListener("click", () => {
    currentScenario = (currentScenario + 1) % trainerScenarios.length;
    renderScenario();
  });
}

document.querySelectorAll(".reveal-answer").forEach((button) => {
  button.addEventListener("click", () => {
    const answer = document.querySelector(`#${button.dataset.answer}`);

    if (!answer) {
      return;
    }

    answer.hidden = !answer.hidden;
    button.textContent = answer.hidden ? "Reveal answer" : "Hide answer";
  });
});

renderQuestion();
renderScenario();
