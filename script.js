const DEFAULT_CARDS = [
  { question: 'HTML', answer: 'HyperText Markup Language — linguagem de marcação para estruturar páginas web.' },
  { question: 'CSS', answer: 'Cascading Style Sheets — linguagem usada para estilizar páginas web.' },
  { question: 'JavaScript', answer: 'Linguagem de programação usada para adicionar interatividade às páginas web.' },
  { question: 'API', answer: 'Application Programming Interface — conjunto de regras para comunicação entre sistemas.' },
  { question: 'DOM', answer: 'Document Object Model — representação em árvore da estrutura de uma página HTML.' },
];

const counterEl = document.getElementById('counter');
const flashcard = document.getElementById('flashcard');
const flashcardInner = document.getElementById('flashcard-inner');
const faceFront = document.getElementById('face-front');
const faceBack = document.getElementById('face-back');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const shuffleBtn = document.getElementById('shuffle');
const questionInput = document.getElementById('question');
const answerInput = document.getElementById('answer');
const addBtn = document.getElementById('add');

let cards = JSON.parse(localStorage.getItem('flashcards')) || DEFAULT_CARDS;
let currentIndex = 0;

function save() {
  localStorage.setItem('flashcards', JSON.stringify(cards));
}

function render() {
  flashcardInner.classList.remove('flipped');
  const card = cards[currentIndex];
  faceFront.textContent = card.question;
  faceBack.textContent = card.answer;
  counterEl.textContent = `Cartão ${currentIndex + 1} de ${cards.length}`;
}

flashcard.addEventListener('click', () => {
  flashcardInner.classList.toggle('flipped');
});

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + cards.length) % cards.length;
  render();
});

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % cards.length;
  render();
});

shuffleBtn.addEventListener('click', () => {
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  currentIndex = 0;
  save();
  render();
});

addBtn.addEventListener('click', () => {
  const question = questionInput.value.trim();
  const answer = answerInput.value.trim();
  if (!question || !answer) return;
  cards.push({ question, answer });
  questionInput.value = '';
  answerInput.value = '';
  save();
  currentIndex = cards.length - 1;
  render();
});

render();
