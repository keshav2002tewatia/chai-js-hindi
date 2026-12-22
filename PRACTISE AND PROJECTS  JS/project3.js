const tasks = [
  { id: 1, title: "Submit Weekly Report", priority: "High", completed: true },
  { id: 2, title: "Fix Login Bug", priority: "High", completed: false },
  { id: 3, title: "Update Profile UI", priority: "Medium", completed: true },
  { id: 4, title: "Organize Drive Files", priority: "Low", completed: false }
];

let pendingTasks = tasks.filter((item)=>!item.completed)
    .map((item)=>({
        title: item.title,
        priority:item.priority
    }))
    console.log(pendingTasks);
    
    let countingHigh = tasks.reduce((acc, item)=>item.priority === "High" ? acc + 1: acc,0)
    
    console.log(countingHigh);

    let count = (tasks, high)=>
        `pending Tasks: ${tasks} | High priority Tasks: ${high}`
    
    let result = count(pendingTasks.length, countingHigh)
    console.log(result);
    
    let pandingtaskTitlePriority = pendingTasks
    .map((item)=>`<p>${item.title}-${item.priority}</p>`)
    .join("")

    let sumry = document.querySelector("#summary")
sumry.innerHTML = `<p>${result}</p>${pandingtaskTitlePriority}`
    

