//JSON= JavaScript Object Notation

//JS object ---> JSON : serialization (marshelling)----------> Stringify method
//JSON ---> JS object : de-serialization (unmarshelling)------> Parsing

let data={
    name: 'Dhyani',
    no: 9876543210,
    email: 'd@gmail.com',
    age:4
}

let JSONString= JSON.stringify(data, null, 1);// Convert JS object to JSON String
console.log(JSONString);
console.log(typeof JSONString);//String

let JSONObj= JSON.parse(JSONString);// Convert JSON String to JS object
console.log(JSONObj);
console.log(typeof JSONObj);