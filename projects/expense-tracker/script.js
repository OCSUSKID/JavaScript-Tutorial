// Expense tracker starter — use localStorage for persistence
const form = document.getElementById('expense-form')
const desc = document.getElementById('desc')
const amount = document.getElementById('amount')
const transactions = document.getElementById('transactions')
const summary = document.getElementById('summary')

let data = JSON.parse(localStorage.getItem('expenses')||'[]')

form.addEventListener('submit',(e)=>{
  e.preventDefault()
  const item = {id:Date.now(), desc:desc.value, amount: Number(amount.value)}
  data.push(item)
  saveAndRender()
  form.reset()
})

function saveAndRender(){
  localStorage.setItem('expenses', JSON.stringify(data))
  render()
}

function render(){
  transactions.innerHTML = ''
  let total = 0
  data.forEach(tx=>{
    total += tx.amount
    const li = document.createElement('li')
    li.className = 'transaction'
    li.innerHTML = `<span>${tx.desc}</span><span>${tx.amount.toFixed(2)}</span>`
    transactions.appendChild(li)
  })
  summary.textContent = `Total: $${total.toFixed(2)}`
}

render()

// Stretch: add remove, edit, income vs expense, charts
