const userEmail = "h@gmail.com"

if(userEmail){
    console.log("Got user Email");
}else{
    console.log("Don't have user Email")
}

// falsy values     (values that are considered as false)
//false, 0, -0, BigInt 0n, "", null, undefined, NaN

// truthy values     (values that are considered as true)
//"0", 'false', " ", [], {}, function(){}

// if (userEmail.length === 0){                       //to chek if array is empty or not
//     console.log("Array is Empty");
// }

// const emptyObj = {}

// if(Object.keys(emptyObj).length == 0){
//     console.log("Oject is empty");
    
// }

//Nullish Coalescing Operator (??) null undefined          ->  it is used in case of error handling as if you don't want null as output

// let val1;
// val1 = 5 ?? 10           // ans 5
// val1 = null ?? 10        // ans 10
// val1 = undefined ?? 15   // ans 15
// val1 = null ?? 10 ?? 20  // ans 20             // first value entered will be asssignd 

// console.log(val1);

// Terniary Operator

// condition ? true : false

// const iceTeaPrice = 100
// iceTeaPrice >= 80 ? console.log("less than 80") : console.log("more than 80");

