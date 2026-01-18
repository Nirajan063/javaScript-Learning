
const list = [1,2,3,4,5,6,7,8]

// const newlist = list.filter( (num)=> num > 4)
// console.log(newlist);

const newlist = list.filter( (num)=> {
    return num > 3
})
// console.log(newlist);


const library = [
    {
        books: "artificial Intelligence", genera: "AI", publish: 1999, edition: 2015
    },
    {
        books: "ww1", genera: "history", publish: 1996, edition: 2023
    },
    {
        books: "ww2", genera: "history", publish: 1997, edition: 2012
    },
    {
        books: "atomic habitys", genera: "phylosopy", publish: 2001, edition: 2016
    },
    {
        books: "maths", genera: "phylosopy", publish: 2002, edition: 2014
    },
    {
        books: "engineering physics", genera: "physics", publish: 1994, edition: 2018
    },
    
]

let newbook = library.filter( (bk)=> bk.genera === 'history')
newbook = library.filter((bk)=>{
   ed = bk.publish <= 1995
   return ed
})
console.log(newbook);
