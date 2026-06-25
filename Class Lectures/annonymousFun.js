//has no name: Annonymous function
//used in callback function
// need to provide identifire

 let browser= function(){
    console.log('Provide browser name');
    return 10;
 }
 browser();
 console.log(browser());


 //**
 // * 
 // * @param {string} browserName 
 // */

 let initBrowser= function(browserName){// without name and 1 parameter = browsername
console.log('Provide browser name');

switch (browserName.trim().toLowerCase()) {
    case 'chrome':
        console.log('chrome is opened');
        return; 
    case 'edge':
            console.log('edge is opened');
        return;
    case 'firefox':
        console.log('firefox is opened');
        return;
    case 'opera':
        console.log('opera is opened');
        return

    default:
        console.log('provide correct browser');
        return;
}
 }
 initBrowser('ie')