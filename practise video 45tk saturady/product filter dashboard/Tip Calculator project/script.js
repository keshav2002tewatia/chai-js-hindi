 let amount = document.getElementById("bamount")
let tip = document.getElementById("tip")
let numberPeople = document.getElementById("nbrpeople")
let button = document.getElementById("calculate")
let list = document.getElementById("list")

button.addEventListener("click",function(){
const amountValue = amount.value 
const tipValue = tip.value
 const peopleValue = numberPeople.value
    if(amountValue === ""|| tipValue === "" || peopleValue === ""){
list.innerHTML = "please fill amount and value"
    }
    else if(amountValue <=0 ||tipValue <0 || peopleValue <0) {
        list.innerHTML = "0 is not work"
    }else{
         const bill = Number(amountValue)
         const tipPercent = Number(tipValue)
const changeNumber = Number(peopleValue)
         const tipAmount = (bill * tipPercent)/100
         const totalBill = bill + tipAmount
const perPerson = (totalBill / peopleValue)
         list.innerHTML = tipAmount + totalBill + perPerson
    }

})

    