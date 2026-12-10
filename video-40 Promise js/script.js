const promiseOne = new Promise(function(resolve, reject){
    setTimeout(function(){
console.log("async task is complete");
resolve()
    },4000)
})

promiseOne.then(function(){
    console.log("promise consumed");
    
})

new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log("async task two");
        resolve()
    },4000)
}).then(function(){
    console.log("async 2 resolve");
    
})

const promiseThree = new Promise(function(resolve, reject){
    setTimeout(function(){
resolve({username: "chai", email:"chai@example.com"})
    },4000)
})

promiseThree.then(function(user){
console.log(user);

})


const promiseFour  = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true;
        if(!error){
            resolve({username: "keshav", password: "12345"})
        }else{
reject("ERROR: something wrong")
        }
    },4000)
})
promiseFour
.then((user)=>{
console.log(user);
return user.username
})
.then((username)=>{
console.log(username);

})
.catch(function(error){
    console.log(error);
    
}).finally(()=>console.log("the promide resolve or rejected"))


const promiseFive = new Promise(function(resolve, reject){
 setTimeout(function(){
        let error = true;
        if(!error){
            resolve({username: "keshav", password: "12345"})
        }else{
reject("ERROR: js went wrong")
        }
    },4000)
});

async function consumePromisefive(){
   try{
    const response =  await promiseFive
   console.log(response);
   }catch(error){
    console.log(error);
    
   }
   
}
consumePromisefive()



// async function getAllUsers(){
//   try { const response = await fetch("https://jsonplaceholder.typicode.com/users")
//         const data = await response.json()
//     console.log(data);
    
//   } catch (error) {
//     console.log("E: ", error);
    
//   }
// }
// getAllUsers()

fetch("https://jsonplaceholder.typicode.com/users")
.then((response)=>{
    return response.json()
})
.then((data)=>console.log(data))
.catch((error)=> console.log(error))