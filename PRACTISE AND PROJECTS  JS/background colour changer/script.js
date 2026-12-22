// const changeColorBtn =  document.getElementById("changeColorBtn")
// let hexcode = document.getElementById("hexCode")
// document.getElementById("copyBtn")

// changeColorBtn.addEventListener("click"),function(){
//     const randomColor = function(){
//   const hex = "0123456789ABCDEF"
//   let color = "#"
//   color += hex(Math.random()*6)
// }
// return color
// document.body.style.backgroundColor = randomColor
// hexcode.textContent = randomColor
// }



const changeColorBtn = document.getElementById("changeColorBtn")
const hexcode = document.getElementById("hexCode")
const copyBtn = document.getElementById("copyBtn")

function getRandomHexColor() {
  const hex = "0123456789ABCDEF"
  let color = "#"

  for (let i = 0; i < 6; i++) {
    const index = Math.floor(Math.random() * hex.length)
    color += hex[index]
  }

  return color
}

changeColorBtn.addEventListener("click", function () {
  const newColor = getRandomHexColor()
  document.body.style.backgroundColor = newColor
  hexcode.textContent =  "Colour code : " + newColor
})


// copyBtn.addEventListener("click", async function () {
//   const code = hexcode.textContent

//   try {
//     await navigator.clipboard.writeText(code)
//     copyBtn.textContent = "Copied!"
//   } catch (err) {
//     copyBtn.textContent = "Copy nahi hua"
//   }

//   setTimeout(function () {
//     copyBtn.textContent = "Copy Hex"
//   }, 2500)
// })

let timerid = null
copyBtn.addEventListener("click",function(){
  clearTimeout(timerid)
if(hexcode.textContent=== ""){
copyBtn.textContent = "Not copied"
} else{ copyBtn.textContent = "Copied"
  timerid = setTimeout(function(){
    copyBtn.textContent = "Copy Hex"
  },2000)
}
})
