//Push- Element will be added after highest index, at the end.
//Unshift- Element will be added at lower index, 0 index.
//Pop- Last element will be removed
//Shift- First element will get removed
//Splice- Add and remove elements

//Push
let i=[20,0,40,30];
console.log(i);
i.push(45);// 45 will get added at the end
console.log(i);

//Unshift
let b=['Ram', 'Pallavi', 'Eartha', 'Dhyani', 'Katha'];
console.log(b);
b.unshift('Kavya');// Kavya will get added to 0th index
console.log(b);

//Pop
i.pop();// Last element will get removed
console.log(i);

//Shift
i.shift();// First element will get removed
console.log(i);

//Splice
let fruites=['apple', 'banana', 'grapes', 'Orange'];
console.log(fruites);
fruites.splice(fruites.length, 0, 'Cherry');// Delete 0 items and add Cherry at last
console.log(fruites);

fruites.splice(1, 0, 'guava');// Add element to index 1 delete 0
console.log(fruites);

fruites.splice(0,0,'apple');// Add element to index 0 and delete 0
console.log(fruites);

fruites.splice(3,2,'strawberry')// Add element to index 3 and remove 2 elements(Index 3 and 4)
console.log(fruites);


let marks = [1, 2, 3, 4, 1, 5, 6, 1];
console.log(marks.indexOf(4));
console.log(marks.indexOf(1));// 1st occurence of 1
console.log(marks.indexOf(1, marks.indexOf(1)+1))//2nd occurence of 1
console.log(marks.indexOf(1, marks.indexOf(1)+1))

let m=marks.indexOf(1, marks.indexOf(1)+1)
console.log(marks.indexOf(1,m +1));// 3rd occurence of 1

