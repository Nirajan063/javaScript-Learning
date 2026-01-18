const user = {
    name : "rohit",
    price : 299,

    welcomeMessage : function(){
        console.log(`${this.name} , welcome to homepage`);
        console.log(this);
        
    }
    
}
// user.welcomeMessage()
// user.name="sachin"
// user.welcomeMessage()

function one(){
   
    console.log(this);
}
// one ()

// const two = function(){
//     console.log(this)
// }
// two()


const two = () => {
    console.log(this)
}
two()


const addtwo = (num1, num2) => {
    return num1 + num2
}

console.log(addtwo(2,3));

// +++++++ Implicit return ++++++++

const addtw = (num1, num2) =>  num1 + num2

console.log(addtwo(2,3));

// object return 
const addtwoo = () =>  ({name: "sachin"})

console.log(addtwoo());
