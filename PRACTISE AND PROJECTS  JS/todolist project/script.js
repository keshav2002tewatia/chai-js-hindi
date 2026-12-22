let tasks = [
  { id: 1, title: "Practice JS arrays", completed: false },
  { id: 2, title: "Push code to GitHub", completed: true }
];


function renderTasks(){
  const list = document.getElementById("task-list");
  list.innerHTML = ""

  tasks.forEach((item)=>{
    const li = document.createElement("li")
    if(item.completed){
      li.textContent = `${item.id}-${item.title} [Done]`
    }else{
      li.textContent = item.title
    }
    list.appendChild(li)
  })
}
renderTasks()


