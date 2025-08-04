/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here
var takeValues = Object.values(student);
var emailExtension = "@ph.ac.bd";
var createEmail = takeValues.join("") + emailExtension;
console.log(createEmail);

