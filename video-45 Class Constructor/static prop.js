class User{
    constructor(username){
        this.username = username
    }
    logMe(){
        console.log(this.username);
        
    }

    static createId(){
        return `123`
    }
}

const hitesh = new User ("keshav")
console.log(hitesh.createId);

class Teacher extends User {
constructor(username, email){
    super(username)
    this.email = email
}
}
const iphone = new Teacher("iphone","gmail.com")
iphone.logMe()
console.log(iphone.createId());

