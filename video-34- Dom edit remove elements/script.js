function addLanguage(langName){
   const li = document.createElement("li");
   li.innerHTML = `${langName}`
   document.querySelector(".language").
   appendChild(li)
}
addLanguage("python")
addLanguage("typescript")
                                      // same h bs short h bade project ek liye

function addOptiLanguage(langName){
    const li = document.createElement("li")
    li.appendChild(document.createTextNode(langName))
    document.querySelector(".language").appendChild(li)
}
addOptiLanguage("golang")


//EDIT

const secondLang = document.querySelector("li:nth-child(2)")
//secondLang.innerHTML = "mojo"
const newli = document.createElement("li")
newli.textContent = "mojjo"
secondLang.replaceWith(newli)


const firstLang  = document.querySelector("li:first-child")
firstLang.outerHTML = `<li>Typescript</li>`

//remove

const lastLng = document.querySelector("li:last-child")
lastLng.remove()