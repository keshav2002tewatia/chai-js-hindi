let countDisplay = document.getElementById("countDisplay")
let decBtn = document.getElementById("decBtn")
let incBtn = document.getElementById("incBtn")
let resetBtn = document.getElementById("resetBtn")


let count = Number(localStorage.getItem("count")) || 0
 function updatedisplay(){
    countDisplay.textContent = count
    localStorage.setItem("count",count)
}
updatedisplay()

incBtn.addEventListener("click",function(){
    count++
    updatedisplay()
})
decBtn.addEventListener("click",function(){
    count--
    updatedisplay()
})
resetBtn.addEventListener("click",function(){
    count = 0
    updatedisplay()
})