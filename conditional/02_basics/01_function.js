function sayMyName(){
    // console.log("Nirajan")

}
sayMyName()


function addNumber(number1, number2){
    // console.log(number1 + number2)
    return number1 + number2
}
// addNumber(2,"6")
// addNumber(2,"a")
const result = addNumber(5,6)
// console.log(result)

function userLoggedIn(username){
    if (username === undefined){                        //or if(!username){  }
        console.log("please enter username");
        return
        
    }
    return `${username} just logged In.`
}
// console.log(userLoggedIn("niraj"));

const user = {
    username: "NirajanKUmar",
    price: 124
}

function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);
    
}
handleObject(user);

const mynewArray = [200, 300, 400, 500]

function array(getarray){
    return getarray[2]
    
}
storearray = array(mynewArray)
console.log(storearray);
