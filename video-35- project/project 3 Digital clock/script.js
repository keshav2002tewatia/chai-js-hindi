 const clock = document.querySelector("#clock")
 const date = document.querySelector("#date")
 

 setInterval(function(){
let time = new Date()
 //console.log(date.toLocaleTimeString());
clock.innerHTML = time.toLocaleTimeString();
 }, 1000)
 setInterval(function(){
    let taarik = new Date
    date.innerHTML= taarik.toLocaleDateString();
 })