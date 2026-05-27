let dispari1 = 0;
let dispari2 = 0;

for(let i = 1; i <= 20; i++){
    if(i % 2 == 0){
        console.log(i);
        
    }else{
        dispari1 = dispari1 + i
        dispari2 ++
    }
    
}

console.log(dispari1);
console.log(dispari2);
console.log(`la media è ${dispari1/dispari2}`);



