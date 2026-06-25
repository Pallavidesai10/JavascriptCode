
function login(username, password, role='admin', status= 'active'){
console.log('credentials are:', username, password, role, status);
}
login('a@gmail.com', 'Test@123', 'user');// assign value to 'Role' and take default for 'status'
login('a@gmail.com', 'Test@123');// It will take default value of role and status

// username, password, role and status are parameters



function login(username, password, role = 'admin', status = 'active') {
    console.log(username, password, role, status);
};

// login('naveen@gmail.com', 'naveen@123');
// login('naveen@gmail.com', 'naveen@123', 'seller');
login('kiran', 'kiran@123' , null,   'inactive');



//**************************** */
