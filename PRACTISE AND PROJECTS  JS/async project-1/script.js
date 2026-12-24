let quote = document.getElementById("quote")
let load = document.getElementById("status")
let btn = document.getElementById("btn")

btn.addEventListener("click",function(){
    load.innerHTML = "loading..."
    async function getQuotes(){
        try{let response = await fetch("https://dummyjson.com/quotes/random")
            //if (!response.ok) throw new Error("HTTP " + response.status)
            let data = await response.json()
            quote.innerHTML = `"${data.quote}" - ${data.author}`
            load.innerHTML = ""
        
    }catch(err){
        console.error(err)
        load.innerHTML = "error: " + err.message
    }
    getQuotes()
}})


const stat = document.getElementById("stat")
const dogImg = document.getElementById("dogImg")
const dogBtn = document.getElementById("dogBtn")

dogBtn.addEventListener("click",function(){
    stat.innerHTML = "Loading..."
    async function getDog(){
        try {let response = await fetch("https://dog.ceo/api/breeds/image/random")
            let data = await response.json()
            dogImg.src = data.message
            stat.innerHTML = ""
        } catch (err) {
            console.error(err)
            stat.innerHTML = "error:" + err.message
        }
    }
    getDog()
})