// Contructor function
// Prototype
// Classes
//Instance (new, this)


//object literal
// const user = {
// username: "ram",
// loginCount: 8,
// signedIn: true,

// getUserDetails: function(){
// // console.log("got usr detail");
// //console.log(`Username:${this.username}`);
// console.log(this);

// } 
// }
// //console.log(user.username);
// console.log(user.getUserDetails());


/////  Contructor function/////

//const promiseOne = new Promise()
//const date = new Date()              // ye jo new h ye hi constructor h//


function User(username, loginCount, isLoginIn){
    this.username = username;
    this.loginCount = loginCount;
    this.isLoginIn = isLoginIn

    this.greeting = function(){
        console.log(`welcome ${this.username}`);
        
    }

    return this
}

const userOne = new User("hitesh", 12, true)
const userTwo = new User("cahi code", 11, false)
console.log(userOne);
console.log(userTwo);
