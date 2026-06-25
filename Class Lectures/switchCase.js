
let browser='firefox';

switch (browser) {
    case 'chrome':
        console.log('Open chrome');
        break;
    case 'firefox':
        console.log('Open firefox');
        break;
    case 'edge':
        console.log('Open edge');
        break;


    default:
        console.log('Provide valid browser');
        break;
}

//************/

let environment= 'prod';

switch (environment) {
    case 'idev':
        console.log('This is idev env');
        break;
    case 'qa':
        console.log('This is qa env');
        break;  
    case 'prod':
        console.log('This is prod env');
        break;  
    default:
        console.log('Enter valid env');
        break;
}

let apiMethods='post';
switch (apiMethods) {
    case 'get':
        console.log('Get data from DB');
        
        break;
    case 'post':
        console.log('Upload data to DB');
        break;
    case 'put':
        console.log('Update data');
        break;
    case 'patch':
        console.log('Update patch of data');
        break;
    case 'delete':
        console.log('Delete data');
        break;

    default:
        console.log('Provide valid method');
        break;

}