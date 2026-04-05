//Date 

let myDate = new Date()
// console.log(myDate.toString());
// console.log(myDate.toDateString())            // get date in the most cleanest way
// console.log(myDate.toISOString())
// console.log(myDate.toLocaleString())          // get both date and time in the most cleanest way
// console.log(myDate.toJSON())
// console.log(myDate.toLocaleTimeString());     // get current time in cleanest way

//let myCreatedDate = new Date(2025, 0, 13)      // here month starts from 0 (January = 0)
//console.log(myCreatedDate.toDateString());
// let myCreatedDate = new Date(2025, 8, 13, 5, 3)
// let myCreatedDate = new Date("2025-09-13")        // year-month-day
let myCreatedDate = new Date("09-13-2025")          //month-day-year
//console.log(myCreatedDate.toLocaleString());

let myTimeStamp = Date.now()                //generally use in polls

console.log(myTimeStamp);                   //give a output in milliseconds fron January 1, 1970,
console.log(myCreatedDate.getTime());       //give output in milliseconds from given date
console.log(Math.floor(Date.now() / 1000));   // convert data into seconds

let newDate = new Date();
console.log(newDate);
console.log(newDate.getMonth() + 1);       // since month sttart from 0 so add 1 to make user friendly
console.log(newDate.getDay());

//`${newDate.getDay()} and the time is ...`           -> proper method of writing data

newDate.toLocaleString('default', {                  // this way is usd to coustomise the way in which toLocaleString display output on the screen
    weekday: "long"
})




