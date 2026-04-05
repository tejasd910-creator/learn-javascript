const myNums = [1,2,3,4,5,6,7,8,9,10]


// const myTotal = myNums.reduce ( function (acc, currval) {     // acc is initated by the value pased after comma
//     console.log(`acc: ${acc} and currval: ${currval}`);     
    
//     return acc + currval                  // here acc is updating by adding currval and value is increasing
// }, 0) // acc is initiated by 0


const myTotal = myNums.reduce ( (acc,curr) => acc+curr, 0)
console.log(myTotal);

// Practical example

const shoppingCart = [
    {
        itemName: "js course",
        price: 2999
    },
    {
        itemName: "python course",
        price: 1999
    },
    {
        itemName: "data science course",
        price: 12999
    },
]

 const pricetoPay = shoppingCart.reduce( (acc, item) => acc + item.price, 0)  // reduce return value

 console.log(pricetoPay);
 
