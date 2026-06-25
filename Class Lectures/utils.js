
let name='pallavi';
let age= 29;

function add(a,b){
    return(a+b);
}

let arrow= ((x,y)=> console.log(x*y));

export default function print(){
    console.log('default function');
}


let data= {
    name: 'pallavi',
    role: 'QA'
}

export{name, age, add, arrow, print, data};