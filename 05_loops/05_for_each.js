// for each

const program = ['js', 'ruby', "cpp", "java", "python"]

// program.forEach( function (item) {          // forEach method use argument as input which is a callback function and callback function doesn't conatin name
//     console.log(item);
    
// })     

// program.forEach( (item) => {
// console.log(item);

// })

// function printMe (item){
//     console.log(item);
    
// }

// program.forEach(printMe)

// program.forEach( (item, index, arr) => {
//     console.log(item, index, arr);
    
// })
const myCoding = [
    {
        languageName: "javascript",
        languageFileName: "js"
    },
    {
        languageName: "java",
        languageFileName: "java"
    },
    {
        languageName: "python",
        languageFileName: "py"
    },
]

myCoding.forEach( (item) => {
    console.log(item.languageName);
    
})