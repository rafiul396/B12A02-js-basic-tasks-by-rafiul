/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.pdf";
//write your code here
var splitFromDot = (fileName.split('.'));
if(fileName[0] === "#" || splitFromDot[splitFromDot.length - 1] === 'pdf' || splitFromDot[splitFromDot.length - 1] === 'docx') {
    console.log('Store');
}else {
    console.log('Delete');
}

