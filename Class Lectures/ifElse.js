
//*******ifElse********

let marks=90;
if  (marks>90) {
    console.log("Grade=A++");
}
  else {console.log("Grade=B");

  }

  //**************** */

  let visibility= true

  if (visibility)
  {console.log("Hello");}

  else{console.log("Bye");}

  //******************* */

  let a= 10;
  let b= 21;
  if (a>0 & b<=20)
  {
    console.log("We are within range");
  }
  else{
    console.log("We are out of range");
  }

  //************nested ifs */

  let points=80;
if(points>=80){
    console.log("Grade A+");
      if(points<80){
       console.log("Grade A");  
          if(points===100){
           console.log("Eligible for scholarship");
}
}
}
else{
    console.log("Not eligible for schoralship");
}

//************if elseif */

let browser='chrome';
if(browser==='chrome')
{
    console.log('Open Chrome');
}
else if(browser==='safari')
{
    console.log('Open Safari');
}
else if(browser=== 'Firefox')
{
    console.log('Open Firefox');
}
else if(browser=== 'opera')
{
    console.log('Open Opera');
}
else{
    console.log('Provide valid data');
}

//************if if if else */

let browserName= 'chrome';
if (browserName==='chrome')
{
    console.log('Launch chrome');
}
if (browserName==='firefox')
{
    console.log('Launch firefox');
}
if (browserName==='edge')
{
    console.log('Launch edge');
}
if (browserName==='opera')
{
    console.log('Launch opera');

}
else{
    console.log('Invalid browser name');
}


