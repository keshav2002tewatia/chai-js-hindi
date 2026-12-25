const dogBtn = document.getElementById("dogBtn")
const saveBtn = document.getElementById("saveBtn")
const clearFavBtn = document.getElementById("clearFavBtn")
const stat = document.getElementById("stat")
const dogImg = document.getElementById("dogImg")
const favoritesEl = document.getElementById("favorites")

const STORAGE_KEY = "savedDogs"
let currentDogUrl = ""

function getSavedDogs() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

function renderFavorites() {
  const dogs = getSavedDogs()
  favoritesEl.innerHTML = ""

  if (dogs.length === 0) {
    favoritesEl.innerHTML = "<p>No saved dogs yet.</p>"
    return
  }

  dogs.forEach((url) => {
    const img = document.createElement("img")
    img.src = url
    img.alt = "Saved dog"
    favoritesEl.appendChild(img)
  })
}

async function getDog() {
  stat.textContent = "Loading..."
  dogBtn.disabled = true

  try {
    const response = await fetch("https://dog.ceo/api/breeds/image/random")
    if (!response.ok) {
      throw new Error("HTTP " + response.status)
    }
    const data = await response.json()
    currentDogUrl = data.message
    dogImg.src = currentDogUrl
    stat.textContent = ""
  } catch (err) {
    console.error("Dog fetch error:", err)
    stat.textContent = "Error: " + err.message
  } finally {
    dogBtn.disabled = false
  }
}

saveBtn.addEventListener("click", () => {
  if (!currentDogUrl) {
    stat.textContent = "Pehle ek dog load karo."
    return
  }

  const dogs = getSavedDogs()
  if (!dogs.includes(currentDogUrl)) {
    dogs.unshift(currentDogUrl)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dogs))
    renderFavorites()
    stat.textContent = "Saved to favorites."
  } else {
    stat.textContent = "Ye dog pehle se saved hai."
  }
})

clearFavBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY)
  renderFavorites()
  stat.textContent = "Favorites cleared."
})

dogBtn.addEventListener("click", getDog)

renderFavorites()
getDog()