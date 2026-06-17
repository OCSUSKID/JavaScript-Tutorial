// Starter quiz logic scaffold
const startBtn = document.getElementById('start-btn')
const nextBtn = document.getElementById('next-btn')
const questionContainer = document.getElementById('question-container')
const resultEl = document.getElementById('result')

startBtn.addEventListener('click', startQuiz)
nextBtn.addEventListener('click', showNext)

let currentQuestionIndex = 0
let score = 0

function startQuiz(){
  startBtn.classList.add('hide')
  // TODO: load questions array and call showQuestion
  questionContainer.innerHTML = '<p>Loading questions... (implement in script.js)</p>'
}

function showNext(){
  currentQuestionIndex++
  // TODO: render next question
}

// Stretch: implement timer, random questions, localStorage high scores
