for (let i = 0; i < 10; i++) {
    const element = i
    if (element== 5){
        // console.log("5 is important ");
        
    }
    // console.log(element);
    
}

// for (let i = 0; i <= 10; i++) {
//     console.log(`outer loop value ${i}`);
    
//    for (let j = 0; j <= 10 ; j++) {
//     console.log(i + "*" + j +"=" +  i*j);
    
    
//    }
  
// }

const myarray = [ "flash", "superman", "batman"]
console.log(myarray.length);

for (let index = 0; index < myarray.length; index++) {
    const element = myarray[index];
    console.log(element);
    
}


for (let i = 1; i <= 20; i++) {
    if (i == 5){
        console.log("5 is detected");
        break
    }
    console.log(`value of i is ${i}`);
}