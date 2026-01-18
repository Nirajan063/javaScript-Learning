// class user{
//     constructor(username, password, email){
//         this.username = username
//         this.password = password
//         this.email = email
//     }

//     encriptpassword(){
//         return `${this.password}abcd`
//     }

//     changeusername(){
//         return ` ${this.username.toUppercase()}`
//     }
// }

// const chai = new user("Nirajan", "123", "niraj12@gmail.com")
// console.log(chai);

// console.log(chai.encriptpassword());
// console.log(chai.changeusername());


//behind the scene

function user(username, password, email){
    this.username = username
    this.password = password
    this.email = email

}

user.prototype.encryptpassword = function(){
    console.log(`${this.password}abc`);
    
}

const using = new user("rohit","1234", "rohit123@gmail.com" )
console.log(using);
console.log(using.encryptpassword());

