const arr = [1,2,3,4,5,6]

for (const num of arr) {
    // console.log(num);
    
}


const greetings = "Hello World"

for (const greet of greetings) {
    // console.log(`is ${greet}`);
       
}

const map = new Map()

map.set("Nep", "Nepal")
map.set("In", "India")
map.set("pak", "pakistan")

// console.log(map);

for (const [key, value] of map) {              //for of loop is used in map but not in object 
    // console.log(key, ":-" , value);
    
}


    
    

// for in loop is used for object 

const myobj = {
    py : "Python",
    cpp : "C++",
    rb : "Ruby",
    js : "JavaScript"
}

// for (const key in myobj) {
    
    // console.log(`${key} is shortcut for ${myobj[key]}`);
    
// }

// const programming = ["js", "cpp", "python", "ruby"]

// for (const key in programming) {
    
//     // console.log(programming[key]);
    
    
// }


// call back function
const programming = ["js", "cpp", "python", "ruby"]

// programming.forEach( function (val){
//     console.log(val);
    
// })

programming.forEach( (item, index, arr) =>{
    // console.log(item, index, arr);
    
})


const mycode = [
    {
        language : "javascript",
        languagename : "js"
    },
    {
        language : "CPP",
        languagename : "c++"
    },
    {
        language : "python",
        languagename : "py"
    }
]

mycode.forEach( (item, index)=>{
    console.log(item.language, index);

} )



