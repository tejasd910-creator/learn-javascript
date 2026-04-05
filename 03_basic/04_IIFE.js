// Immediayely Invoked Function Expression (IIFE)

/* 

 IIFE used in two cases :-
1. When we want to execute a function immediately as soon as the program runs
2. When we want to protect our function from global variable which can cause pollution to the program

*/

// Normal function
function chai(){
    console.log(`DB CONNECTED`);
}
chai();                           // It is important to end the function(;) before as js don't know when to stop a function and next function never executed

// IIFE syntax 

(function code(){
    // named IIFE
    console.log(`DB CONNECTED`);
})();                            // It is important to end the function(;) before as js don't know when to stop a function and next function never executed


// Improved syntax

( () => {
    // IIFE without name and parameter
    console.log(`DB CONNECTED TWO`);   
})();                                    // It is important to end the function(;) before as js don't know when to stop a function and next function never executed

( (name) => {
    // IIFE with parameter 
    console.log(`DB CONNECTED TWO ${name}`);   
})('hitesh');

