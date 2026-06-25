let empData= {
    name: 'Pallavi',
    age: 29,
    dept: 'QA',
    salary: '20 LPA',
    jobMode: 'Remote',

    user (){
        console.log('User is coding');
    },

    data(){
        console.log('Data is correct');
    }


}

empData.user();
empData.data();
console.log(empData.name);


//******************* */

let loginPage={
    userName: 'test@gmail.com',
    password: 'Test@123',
    role: 'admin',

    login(){
        console.log('User is logged in with ', this.userName);
        this.search()
    },

    search(){
        console.log('item is searched');
        this.logOut()

    },

    logOut(){
        console.log(this.userName, 'is logged out');
    }
}

loginPage.login();
loginPage.search();

//console.log(loginPage.login);
//console.log(loginPage.search);