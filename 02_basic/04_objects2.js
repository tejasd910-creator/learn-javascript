// const tinderUser = new Object()               // this is also an object but it si a singleton object because it is created with the help of constructer
const tinderUser = {}                            // non singleton object

tinderUser.id = "123abc"
tinderUser.name = "Sammy"
tinderUser.isLoggedIn = false

//console.log(tinderUser);

const regularUser = {                                 // can be nested object
    email: "some@gmail.com",
    fullname: {
        userfullname: {
            firstname: "hitesh",
            lastname: "choudhary",
        }
    }
}

//console.log(regularUser.fullname.userfullname.firstname);

const obj1 = { 1: "a", 2: "b" }
const obj2 = { 3: "a", 4: "b" }
const obj3 = { 5: "a", 6: "b" }

//const obj4 = { obj1, obj3 }                      //create objects of objects
// const obj4 = Object.assign({}, obj1, obj2, obj3)   // here directly objects name can br listed but prefer using empty {} as if not use all object get merged in the first object in the row(here obj1)
// console.log(obj4);

const obj4 = {...obj1, ...obj2}
//console.log(obj4);

 const user = [                                     // it is an array of obbjects
    {
        id: 1,
        email: "hitesh@gamil.com"
    },
    {
        id: 1,
        email: "hitesh@gamil.com"
    },
    {
        id: 1,
        email: "hitesh@gamil.com"
    },
    {
        id: 1,
        email: "hitesh@gamil.com"
    },
 ]

 user[1].email                                     // array ke 1st index wale object se email do
//console.log(tinderUser);

//  console.log(Object.keys(tinderUser));
//  console.log(Object.values(tinderUser));
//  console.log(Object.entries(tinderUser));
//  console.log(tinderUser.hasOwnProperty('isLog'));
 

 //**************************NEXT VIDEO STARTS HERE********************************

 const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "hitesh"
 }

 //course.courseInstructor                 // normal method

 const {courseInstructor: instructor} = course                // this is called destructuring

// console.log(courseInstructor);
console.log(instructor);

// {                                           // this actuall is a json API output in object method of writing (here key and value both are string)
//     "name': "hitesh",
//     "coursename": "js in hindi",
//     "price": "free"
// }

// [                                    // here api output is in array format
//     {},
//     {},
//     {}
// ]

// WE CAN USE "randomuser.me" an api generator of user and can use json extractor to structure it easily