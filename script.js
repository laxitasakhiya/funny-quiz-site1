const questions = [
  {
    text: 'If your fridge could talk, what would it complain about?',
    options: [
      '"Too many sauces, not enough commitment."',
      '"Who keeps buying just one lonely lemon?"',
      '"Please stop staring at me every 20 minutes."'
    ]
  },
  {
    text: 'Pick your emergency superpower:',
    options: [
      'Finding the TV remote by pure telepathy',
      'Making noodles in exactly 47 seconds',
      'Turning awkward silence into jazz hands'
    ]
  },
  {
    text: 'Your brain at 2 AM is mostly:',
    options: [
      'Replaying a conversation from 2014',
      'Planning a snack-themed startup',
      'Wondering if pigeons have hobbies'
    ]
  }
];

const results = [
  'Certified Potato',
  'Internet Philosopher',
  'Professional Overthinker'
];

const questionText = document.getElementById('questionText');
const optionsEl = document.getElementById('options');
const progressText = document.getElementById('progressText');
const progressBar = document.getElementById('progressBar');
const resultEl = document.getElementById('result');
const resultTitle = document.getElementById('resultTitle');
const restartBtn = document.getElementById('restartBtn');

let currentQuestion = 0;

function renderQuestion() {
  const q = questions[currentQuestion];
  questionText.textContent = q.text;
  optionsEl.innerHTML = '';

  progressText.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;

  q.options.forEach((option) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'option-btn';
    button.textContent = option;
    button.addEventListener('click', handleAnswer);
    optionsEl.appendChild(button);
  });
}

function handleAnswer() {
  currentQuestion += 1;

  if (currentQuestion < questions.length) {
    renderQuestion();
    return;
  }

  showResult();
}

function showResult() {
  questionText.textContent = 'Your silly aura has been calculated...';
  optionsEl.innerHTML = '';
  progressText.textContent = 'Result Ready';
  progressBar.style.width = '100%';

  const randomResult = results[Math.floor(Math.random() * results.length)];
  resultTitle.textContent = randomResult;
  resultEl.classList.remove('hidden');
}

function restartQuiz() {
  currentQuestion = 0;
  resultEl.classList.add('hidden');
  renderQuestion();
}

restartBtn.addEventListener('click', restartQuiz);
renderQuestion();
