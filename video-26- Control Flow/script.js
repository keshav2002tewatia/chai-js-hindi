//if

// const userLogin= true

// if(userLogin){

// }

// const balance = 1000

// if(balance < 500){
//     console.log("less than 500");   
// }else if(balance < 750){
//     console.log("less than 750"); 
// }else if(balance < 900){
//     console.log("less than 680");  
// }else{
//     console.log("less than 1200");  
// }


const userLoggedIn = true
const debitCard = true
const loginInFromGoogle = false
const loginInFromEmail = true

if(userLoggedIn && debitCard){
    console.log("allow to buy cource");
    
}

if(loginInFromGoogle || loginInFromEmail){
    console.log("user login in")
}


//Nullism Coalescing operator (??): null undefined


//terniary operator

// condition  ? true : false

const price= 100
price <= 80 ? console.log("less than 80") : console.log("more than 80");

