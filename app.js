//// issue shollow copy 
// let obj ={
//     fname : "Raghav",
//     sname : "raj"
// }

// let copyobj= obj;


//// shollow copy method 
// copyobj.fname="vishu";

// console.log(obj);
// let student ={
//     stuName : "Prince",
//     id : 456
// }

// let copystudent =Object.assign({},student);
// copystudent.stuName="Prachi"
// console.log(student);
// console.log(copystudent);
 
//Used deep copy
//  let project={
//     pname : "video creating",
//     tencho : "JavaScript",
//     project2 :{
//         proname : "sara",
//         ten : "javaScript"

//     }
//  }

//  let copyproject =JSON.parse(JSON.stringify(project));
// copyproject.project2.proname="ali";
//  console.log(copyproject);

// deep copy second method
let project2={
    pname : "video creating",
    tencho1 : "JavaScript",
    project3 :{
        projectname : "sara",
        ten : "javaScript"

    }
 }

 let copyproject =structuredClone(project2)
copyproject.project3.projectname="ali";
 console.log(copyproject);

 




