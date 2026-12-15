//obect base pr
//bhot m dekhne ko milega , class wala jyada use hota h 

const User = {
    _email: "hitesh@s.com",
    _password: "abc",

get email(){
    return this.email.toUppercase()
},

    set email(value){
this._email = value
    }
}

//factory function

const tea = Object.create(User)
console.log(tea._email);

