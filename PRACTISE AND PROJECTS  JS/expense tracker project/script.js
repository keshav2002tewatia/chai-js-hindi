
const amountInput = document.querySelector("#amountInput")
const catInput = document.querySelector("#catInput")
const addBtn = document.querySelector("#addBtn")
const list = document.querySelector("#expenseList")
const totalEl = document.querySelector("#total")

let expense = JSON.parse(localStorage.getItem("expense")) || []
let activeFilter = "All"

    addBtn.addEventListener("click",function(){
         let amntvlue =  Number(amountInput.value)
         let catvlue = catInput.value
         if(amntvlue <= 0){
            return
         }
         
         expense.push({amount: amntvlue , category: catvlue }) 
localStorage.setItem("expense", JSON.stringify(expense))
       //list.innerHTML =   expense.map((item)=>`<li>${item.amount} - ${item.category}</li>`).join("")
        //let total = expense.reduce((acc,item)=> acc + item.amount,0)
      //  totalEl.textContent = total
        amountInput.value = ""
        render()
    })
    function setFilter(category){
activeFilter = category
render()
    }
    function deleteExpense(index){
expense.splice(index, 1)
localStorage.setItem("expense", JSON.stringify(expense))
render()
    }
function render(){
  let filterExpense = expense
  if(activeFilter !== "All"){
    filterExpense = expense.filter(function(item){
      return item.category === activeFilter
    })
  }
         list.innerHTML =   filterExpense.map((item, index)=>`<li>${item.amount} - ${item.category} <button onclick="deleteExpense(${index})">Delete</button></li>`).join("")
        let total = filterExpense.reduce((acc,item)=> acc + item.amount,0)
        totalEl.textContent = total
}
render()
