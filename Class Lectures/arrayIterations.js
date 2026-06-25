// Print all the values of array

//Index based loop- For loop

let num= [10,20,30,40];
for(i=0; i<=num.length-1; i++){
    console.log(num[i]);
}


// For of loop- Iterate the values

console.log("********************");

for(let d of num){
    console.log(d);
}


//For in loop- Iterate index
console.log("********************");

for(let e in num){
    console.log(num[e]);
}


console.log("******************");

let empData = ['pratik', 30, 'SDET1', 'IBM', 12.33, true];//0-5; len = 6
for(let g of empData){
    if (g==='SDET1'){
        console.log("Promoted");
    }
}

console.log("**********************");

for(h in empData){
    if(empData[h]==='SDET1'){
        console.log('Promoted');
        break;
    }
}
// Print array in revers order with normal for loop
console.log('*************');
let b=[15,25,35,45,55,65];
for(let i=b.length-1; i>=0; i--){
    console.log(b[i]);
}

console.log('*******************');
// Print array in revers order with for of loop

let p=[15,25,35,45,55,65];
let k=p.length-1;
for(e of p){
    console.log(p[k]);
k--
}

//Using Reverse method
let g=[15,25,35,45,55,65];
g.reverse();
for(d of g){
    console.log(d);
}



let l=[15,25,35,45,55,65];
let m=l.length-1;
if(m>=0){
for(let m in l){

    console.log(l[m]);
    
}
m--
}
