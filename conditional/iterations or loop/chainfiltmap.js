
// const mynum = [1,2,3,4,5,6,7,8,9]

// const mynewnum = mynum
// .map((num) => num = num*10)
//     .map((num) =>num = num + 1)
//     .filter((num)=> num >=40)

//     console.log(mynewnum);
    

// reduce Method 

// const mynum = [1,2,3,4]

// const totalnum = mynum.reduce(function(acc, currentval){
//     console.log(`acc val ${acc} and currval ${currentval}`);
    
//     return acc + currentval
    
// }, 0 )

// console.log(totalnum);


// const mynumb = [1,2,3,4,5]

// const totalnu = mynumb.reduce((acc, currval) => acc + currval, 0)

// console.log(totalnu);


// Reduce method ..............

const shopping = [
    {
        course : "javascript course ",
        price : 1999
    },
    {
        course : "python course ",
        price : 2000
    },
    {
        course : "java course ",
        price : 3999
    },
    {
        course : "rust course ",
        price : 2999
    }
]

const pricetopay = shopping.reduce((acc, pay) => acc + pay.price ,0)

console.log(pricetopay);
