// let heross= "SuperMan    "
// console.log(heross.trueLength);
let Heros = ["Thor", "spiderman", "Superman"]

let heropowers = {
    THor: "Hammer",
    spiderMan: "swing",

    getspiderpower: function(){
        console.log(`spidy power is ${this.spiderMan}`);
        
    }
}

Object.prototype.Nirajan = function(){
    console.log(`Nirajan is present in all object`);
    
}

Array.prototype.niraj = function(){
    console.log(`niraj is present.`);
    
}

Heros.Nirajan()
Heros.niraj()