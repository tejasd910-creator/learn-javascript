// let a = 10
// const b = 20
// var c = 30               // var is not prefered to use
let a = 300
if (true) {                               // {} => is called scope
    let a = 10                            // anything written indise {} have access within {} only and not outside
    const b = 20                          // {} -> it is preciesly called block  scope and anything written outside is called global scope
    //var c = 30                            // var is not preferred since it have global scope and not local and can cause problem
    console.log("INNER : ", a);
    
}

console.log(a)
// console.log(b);
// console.log(c);

function one(){
    const username = "hitesh"

    function two(){
        const website = "youtube"
        console.log(username);
    }
    // console.log(website);                    // website is a local var and cannot be accessed outside
    
    two()                                       // two() will only be executed if called

}
one()                                           // function one called which in turn call function two

if(true) {
    const username = "hitesh"
    if(username === "hitesh"){
        const website = " youtube"
        console.log(username + website);
    }
    // console.log(website);        // out of scope
}

//console.log(username);            // out of scope


//++++++++++++++++++++++ interesting ++++++++++++++++++++++++++++

addone(5)                           // can be declared here also no error
function addone(num){
    return num +1
}
// addone(5)                       // can be declared here also 

//addTwo(5)                          // can not be declared here and give error
const addTwo = function(num){
    return num + 2
}
addTwo(5)                           // can only be declared here