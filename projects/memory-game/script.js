// Memory game starter
const board = document.getElementById('game-board')
const restartBtn = document.getElementById('restart')
const stats = document.getElementById('stats')

restartBtn.addEventListener('click', init)

let cards = []
let firstCard = null
let secondCard = null
let lockBoard = false
let matches = 0

function init(){
  cards = createCardSet()
  firstCard = null
  secondCard = null
  lockBoard = false
  matches = 0
  renderBoard()
}

function createCardSet(){
  // TODO: create pairs, shuffle and return array
  return []
}

function renderBoard(){
  board.innerHTML = '<p>Implement `createCardSet()` and rendering here.</p>'
}

init()
