// let owl = document.querySelector("#owl")
// owl.addEventListener("click", function(){
//      alert("owl")
// })


// document.getElementById("owl").addEventListener('click', function(e){
//     console.log(e);
    
// },false)
 // padhna kya h 
//type, timestamp, defaultPrevented, 
// target, toElement, srcElement, currentTarget
//clientX, clientY, screenX, screenY, <interview e liye
//altkey, ctrlKey, shiftKey, keyCode

// event propagation  ./ bubbling

// document.getElementById("images").addEventListener('click', function(e){
//     console.log("clicked inside he ul");
    
// })
// document.getElementById("owl").addEventListener('click', function(e){
//     console.log("owl clicked");
//     e.stopPropagation()
    
// })


document.querySelector("#images").addEventListener("click",function(e){
console.log(e);
console.log(e.target);
let removeIt = e.target
removeIt.remove()


})




