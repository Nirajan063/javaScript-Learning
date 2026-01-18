// const tinder = new Object()
const tinder = {}
tinder.name = "ajay"
tinder.id = 1234
tinder.email = "ajaysingh123@gmail.com"

// console.log(tinder);

const regularUser = {
    name : "arya",
    userfullDetail : {
        email : "someuser@gmail.com",
        id : "123asd",
        isLoggedIn : false
    }
}
 
// console.log(regularUser.userfullDetail?.email);

const obj1 = {1: "a", 2:"b"}
const obj2 = {3: "a", 4:"b"}

// const obj3 = Object.assign({}, obj1,obj2)
// const obj3 = {...obj1, ...obj2}
// console.log(obj3);

// console.log(Object.keys(tinder));
// console.log(Object.values(tinder));


const course = {
    name : "javaScript Course",
    id : "123445er",
    courseInstructure: "Hitesh"
}

const {courseInstructure: instruct} = course

// console.log(courseInstructure);
console.log(instruct);

