//IIFE function: Immediate Invoke Function Expression
//has no name: Annonymous function

(
    function(browserName){// IIFE function with NO name
        console.log('Open browser',browserName);
        click()
    }
)('Chrome');


(
    function(){
        let a= 10+20;
        console.log(a);
        (function(){
            console.log('this is function within function');
        }
    )();
    }

)();

//****************************************** */

function click(){// function with name= click
    console.log('click login button');
}

