let AddBtn = document.querySelector('#Addbtn')
let list = document.querySelector('#list')
let input = document.querySelector('#input')
let option = document.querySelector('#option')
let count = document.querySelector('#count')

let topics = JSON.parse(localStorage.getItem("topics")) ||[]
let activeTopics = "All"

AddBtn.addEventListener('click',function(){
const inputValue =  input.value.trim()
const optionValue = option.value
if(inputValue === ""){
return
}
topics.push({inputwrite: inputValue, option: optionValue})
localStorage.setItem("topics", JSON.stringify(topics))
//list.innerHTML= topics.map((item)=>`<li>${item.inputwrite} - ${item.option}</li>`).join("")
input.value = ""
render()
})

function removeTopics(index){
topics.splice(index, 1)
localStorage.setItem("topics", JSON.stringify(topics))
render()
}

function putoption(category){
activeTopics = category
render()
}

function render(){
let fullTopics = topics
if(activeTopics !== "All")
fullTopics = topics.filter((item)=> item.option === activeTopics)

list.innerHTML= fullTopics.map((item, index)=>`<li>${item.inputwrite} - ${item.option} <button onclick="removeTopics(${index})"> Remove Topic</button></li>`).join("")
let total = fullTopics.reduce((acc, item)=>acc + 1,0)
count.innerHTML = total}
render()



