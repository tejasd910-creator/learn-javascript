const marvel_heros = ["Thor", "Ironman", "Spiderman"]
const dc_heros = ["superman", "flash", "batman"]

//marvel_heros.push(dc_heros)                //add array as an element in marvel_heros array 

//console.log(marvel_heros);
//console.log(marvel_heros[3][1]);

const allHeros = marvel_heros.concat(dc_heros)                 // add elements of dcheros as elements of marvel heros but this will generate new array
//console.log(allHeros);

const all_new_heros = [...marvel_heros, ...dc_heros]          //spead method (like breaking og glass cup)
//console.log(all_new_heros);

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]      // nested array

const plane_array = another_array.flat(Infinity)                   // take out element for nested array and convert plane array upto to given depth (here depth is infinity) 
console.log(plane_array);

// important ue in vaue scraping 
console.log(Array.isArray("Hitesh"));                          // check given input is array or not 
console.log(Array.from("Hitesh"));                             //  convert input into array
console.log(Array.from({ name: "hitesh" }));             //interesting case (here key and value needed to be defined seperately in type to be converted) it will empty array

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3));
