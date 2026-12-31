  
  //++++++++++++++++++== WEATHER APP ++++++++++++++++++++++++=
 
 let cityInput =  document.getElementById("cityInput")
let searchBtn = document.getElementById("searchBtn")
let statu = document.getElementById("status")
let result = document.getElementById("result")

searchBtn.addEventListener('click',async function(){
const cityInputValue = cityInput.value.trim()
if(cityInputValue === ""){
    statu.innerHTML = "please fill city name"
    return
}
statu.innerHTML = "Loading..."
result.innerHTML = ""
try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityInputValue)}&count=1`
   const response =  await fetch(url)
   if(!response.ok){
    throw new Error(`Request fail hui h: ${response.status}`) //!check ke liye h url shi chl rha h
   }
   let data = await response.json()
   if(!data.results || data.results.length === 0){
    throw new Error("city nahi mili")
   }
   const {name, country, latitude, longitude} = data.results[0]
   const WeatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m`
   const weatherRes = await fetch(WeatherUrl)
   if(!weatherRes.ok){
    throw new Error("weather response check kr")// !check ke liye h url shi chl rha h
   }
  const weatherData = await weatherRes.json()
  const temp = weatherData.current.temperature_2m; // ! jo jo chiz chaiye se temp. wind etc
  const wind  = weatherData.current.wind_speed_10m
  statu.textContent = ""
  result.innerHTML = `<p><strong>${name} - ${country}</strong></p>
  <p>Temperature: ${temp} C</p>
  <p>Wind Speed: ${wind} km/h</p>`
  
} catch (err) {
    statu.innerHTML = err.message
   console.error(err)
    
}
})