let  name = document.querySelector("#Name")
let  password = document.querySelector("#password")
let  Gmail = document.querySelector("#Gmail")
const btn = document.querySelector(".btn")
let error = document.querySelector("#error")

btn.addEventListener('click',function(e){
   let namevalue = name.value.trim()
    let passwordvalue = password.value.trim()
    let gmailvalue = Gmail.value.trim()
    e.preventDefault()
if(namevalue === ""){
error.innerHTML = "Fill the Name properly"
}else if( passwordvalue === "" ){
error.innerHTML = "Fill the Password properly"
} else if( gmailvalue === ""){
error.innerHTML = "Fill the Gmail properly"
}
else{
    error.innerHTML = "you are signed"
    password.type = "password"
password.value = ""
Name.value = ""
Gmail.value=  ""
}   
})
let togglePassword = document.querySelector("#togglePassword").addEventListener("click",function(){
    if(password.type === "password"){
        password.type = "text"
        togglePassword.textContent = "🙈"
    }else{
        password.type = "password"
        togglePassword.textContent = "👁️"
    }
})
