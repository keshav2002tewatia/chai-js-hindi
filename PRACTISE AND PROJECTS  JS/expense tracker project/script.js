// const amountInput = document.querySelector("#amountInput")
// const catInput = document.querySelector("#catInput")
// const addBtn = document.querySelector("#addBtn")
// const list = document.querySelector("#expenseList")
// const totalEl = document.querySelector("#total")

// let expenses = []

// function renderExpenses() {
//   list.innerHTML = expenses
//     .map(function (item, index) {
//       return (
//         "<li>₹" +
//         item.amount +
//         " - " +
//         item.category +
//         " <button onclick='deleteExpense(" +
//         index +
//         ")'>X</button></li>"
//       )
//     })
//     .join("")

//   let sum = 0
//   for (let i = 0; i < expenses.length; i++) {
//     sum = sum + expenses[i].amount
//   }
//   totalEl.textContent = sum
// }

// addBtn.addEventListener("click", function () {
//   const amount = Number(amountInput.value)
//   const category = catInput.value

//   if (amount <= 0) return

//   expenses.push({ amount: amount, category: category })
//   amountInput.value = ""
//   renderExpenses()
// })

// function deleteExpense(index) {
//   expenses.splice(index, 1)
//   renderExpenses()
// }



const amountInput = document.querySelector("#amountInput")
const catInput = document.querySelector("#catInput")
const addBtn = document.querySelector("#addBtn")
const list = document.querySelector("#expenseList")
const totalEl = document.querySelector("#total")

let expense = JSON.parse(localStorage.getItem("expense")) || []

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
    
function render(){
         list.innerHTML =   expense.map((item)=>`<li>${item.amount} - ${item.category}</li>`).join("")
        let total = expense.reduce((acc,item)=> acc + item.amount,0)
        totalEl.textContent = total
}
render()
