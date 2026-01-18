function user(username){
    this.username= username
    console.log("called");
    
}

function createUser(username, email, password){
    user.call(this, username)
    this.email = email;
    this.password = password
}

const calling = new createUser("NIrajan", "niraj123@gmail.com", "123qwe")
console.log(calling);
