const Topics = document.getElementById("Topics")
const option =  document.getElementById("Option")
const btn = document.getElementById("Btn")
const list = document.getElementById("list")
const count = document.getElementById("count")

let topicsArray = JSON.parse(localStorage.getItem("topicsArray")) ||[]
let setAll = "All"

btn.addEventListener('click',function(){
   let topicsValue =  Topics.value.trim()
   let optionvalue =  option.value
   if(topicsValue === ""){
    return
   }
topicsArray.push({ id: Date.now(),topicsValues : topicsValue, optionValues: optionvalue})
localStorage.setItem("topicsArray", JSON.stringify(topicsArray))
excute()
Topics.value = ""
})


function excute(){
    let allAray = topicsArray
    if(setAll !=="All")
      allAray =   topicsArray.filter((item)=> item.optionValues === setAll)
list.innerHTML = allAray.map((item)=>`<li>${item.topicsValues} - ${item.optionValues} <button onclick = "removeTopics(${item.id})">Remove</button></li>`).join("")
let totalTopics = allAray.reduce((acc , item)=> acc + 1, 0)
count.innerHTML = `Total Topics: ${totalTopics}`
}
excute()


function removeTopics(id){
//topicsArray.splice(index , 1)
topicsArray = topicsArray.filter((item)=> item.id !== id)
localStorage.setItem("topicsArray", JSON.stringify(topicsArray))
excute()
}

function SetButton(categary){
setAll = categary
excute()
}

