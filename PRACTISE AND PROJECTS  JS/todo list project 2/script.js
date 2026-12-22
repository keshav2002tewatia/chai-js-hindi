//  let todoInput = document.getElementById("todoInput")
// let addBtn = document.getElementById("addBtn")
// let todolist = document.getElementById("todolist")


// addBtn.addEventListener("click",function(){
//     const inputvalue = todoInput.value.trim()
//     if(inputvalue === ""){
//         return
//     }
//    const li =  document.createElement("li")
//     li.textContent = inputvalue
    
// const button = document.createElement("button")
// button.textContent = " Delete"

// button.addEventListener("click",function(){
// li.remove()
// })
// li.appendChild(button)
// todolist.appendChild(li)
// todoInput.value = ""
// })


const todoInput = document.getElementById("todoInput")
const addBtn = document.getElementById("addBtn")
const todoList = document.getElementById("todolist")

let todos = JSON.parse(localStorage.getItem("todos")) || []

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos))
}

function renderTodos() {
  todoList.innerHTML = ""

  todos.forEach((task, index) => {
    const li = document.createElement("li")
    li.textContent = task

    const button = document.createElement("button")
    button.type = "button"
    button.textContent = "Delete"

    button.addEventListener("click", function () {
      todos.splice(index, 1)
      saveTodos()
      renderTodos()
    })

    li.appendChild(button)
    todoList.appendChild(li)
  })
}

addBtn.addEventListener("click", function () {
  const inputValue = todoInput.value.trim()

  if (inputValue === "") {
    return
  }

  todos.push(inputValue)
  saveTodos()
  renderTodos()
  todoInput.value = ""
})

renderTodos()

