                  //1//

//  let colorStop = null

// let chngellr = document.querySelector(".start").addEventListener("click",
//     function(){
//         colorStop = setTimeout(function(){
//             document.body.style.backgroundColor = "red"
//          document.querySelector("h1").innerHTML = "change"
//         },3000)
//     }
// )
//  document.querySelector(".stop").addEventListener("click",function(){
//     clearTimeout(colorStop)
//  })
   

 









                  //2//

                  let stopcolour = null
 function changecolour(){
    document.body.style.backgroundColor = "yellow"}

    document.querySelector(".start").addEventListener("click",
    function(){
     stopcolour = setTimeout(changecolour,3000) 
    })
  
document.querySelector(".stop").addEventListener("click",
    function(){
        clearTimeout(stopcolour)
    }
)





// const chngeText = function(){
//     document.querySelector("h1").innerHTML = "change"
// }
//  let clear = setInterval(chngeText,3000)
//clearTimeout(clear)


let name  = ["rahul", "ram", "kriwan","sutgh"]
// for (const naam of name) {
//     //console.log(naam);   
// }
name.forEach((item)=>{
    console.log(item);
    
})
for (const key in object) {
   
    
}