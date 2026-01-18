const mathobj= Object.getOwnPropertyDescriptor(Math, "PI")
// console.log(mathobj);


const book ={
    Name: "quantum",
    price: "123",
    genra: "science",
    isavailable : true
}

console.log(book);

console.log(Object.getOwnPropertyDescriptor(book, "Name"));

Object.defineProperty(book, 'Name',
    {
        writable: false,
        enumerable: false
    }
)

console.log(Object.getOwnPropertyDescriptor(book, "Name", "price"));
