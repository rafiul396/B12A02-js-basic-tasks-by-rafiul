/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
var resultOfProblem_1 = area / 2;
console.log(resultOfProblem_1);

/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
if(money >= 45000) {
    console.log("Laptop");
    
}else if(money >= 10000) {
    console.log("Cycle");
    
}else {
    console.log("Chocolate");
}

/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;
//write your code here
for(var day = 1; day <= lastDay; day++) {
    if(day % 3 === 0) {
        console.log(day + " - medicine");
    }else {
        console.log(day + " - rest");
    }
}

/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.pdf";
//write your code here
var splitFromDot = (fileName.split('.'));
if(fileName[0] === "#" || splitFromDot[splitFromDot.length - 1] === 'pdf' || splitFromDot[splitFromDot.length - 1] === 'docx') {
    console.log('Store');
}else {
    console.log('Delete');
}

/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here
var takeValues = Object.values(student);
var emailExtension = "@ph.ac.bd";
var createEmail = takeValues.join("") + emailExtension;
console.log(createEmail);