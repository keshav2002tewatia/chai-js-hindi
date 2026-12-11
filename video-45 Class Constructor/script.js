//ES6//

// class User {
//     constructor(username, email, password){
//         this.username = username;
//         this.email = email;
//         this.password = password
//     }
//     encryptPassword(){
//         return `${this.password}abc`
//     }
//     changeUserName(){
//         return `${this.username.toUpperCase()}`
//     }
// }

// const chai = new User("chai", "gmial", "123")
// console.log(chai.encryptPassword());
// console.log(chai.changeUserName());

// behind the scene agr class ka use nhi krte to kse likte//

// function User(username, email, password){
//      this.username = username;
//         this.email = email;
//         this.password = password
// }

// User.prototype.encryptPassword = function(){
//      return `${this.password}abc`
// }
// User.prototype.changeUserName = function(){
//      return `${this.username.toUpperCase()}`
// }


// const Tea = new User("tea", "gmial", "123")
// console.log(Tea.encryptPassword());
// console.log(Tea.changeUserName());

