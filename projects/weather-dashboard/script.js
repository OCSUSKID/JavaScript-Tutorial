// Weather Dashboard starter — uses a mocked API function
const form = document.getElementById('search-form')
const cityInput = document.getElementById('city')
const output = document.getElementById('weather-output')

form.addEventListener('submit', async (e) =>{
  e.preventDefault()
  const city = cityInput.value.trim()
  if(!city) return
  output.innerHTML = '<p>Searching...</p>'
  const data = await mockFetchWeather(city)
  renderWeather(data)
})

function mockFetchWeather(city){
  // Simulate API latency and return fake data
  return new Promise(resolve => {
    setTimeout(()=>{
      resolve({city, temp: Math.floor(Math.random()*15)+10, condition:'Partly Cloudy'})
    }, 600)
  })
}

function renderWeather(data){
  output.innerHTML = `\n    <div class="card">\n      <h2>${data.city}</h2>\n      <p>${data.temp}°C — ${data.condition}</p>\n    </div>\n  `
}

// Stretch: wire to real API, add 5-day forecast, icons, caching
