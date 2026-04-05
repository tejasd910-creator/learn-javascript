
function sayMyName(){                           // it is difficult to print same code multiple times so bind it under a function(function performs a specific  task)
    console.log("H");
    console.log("I");
    console.log("T");
    console.log("E");
    console.log("S");
    console.log("H");
}

//sayMyName()

function addTwoNumbers1( number1, number2){
    console.log(number1 + number2);
}

//addTwoNumbers1(3, 4)                     // cannot be stored in a variable as func is not returning a value

function addTwoNumbers2( number1, number2){
    
    //let result = number1 +number2
    //return result                            // nothing execute after r eturn statement
    return number1 + number2
}

const result = addTwoNumbers2(3, 5)
//console.log("Result", result);


function loginUserMessage(username){
    if(!username){
        console.log('Please Enter Username');
        return
    }
    return `${username} just loggedIn`
}

//console.log(loginUserMessage("hitesh"))
//console.log(loginUserMessage());

function calculatecCartPrice(num1){
    return num1
}

console.log(calculatecCartPrice(200, 300, 500));

const user = {
    username: "hitesh",
    price: 199
}

function handelObject(anyobject){                                // here anyobject is a generic name (i.e. it is used when we do not know the name of given object) # professional approach
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);
}
//handelObject(user)                                 // here input the actual array
handelObject({
    username: "sam",
    price: 399
})

const myNewArray = [200, 400, 100, 500]

function returnSecondValue(getArray){                       // here getArray is a generic name (i.e. it is used when we do not know the name of given array) # professional approach
    return getArray[1]
}
//console.log(returnSecondValue(myNewArray));          // here write actual array
console.log(returnSecondValue([200, 400, 100, 500]));

