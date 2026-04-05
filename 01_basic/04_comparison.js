// console.log(2>1);
// console.log(2<1);
// console.log(2>=1);
// console.log(2<=1);
// console.log(2==1);
// console.log(2!=1);

//---  ALWAYS CONVERTED VALUES INTO SAME DATYPES THEN MOVE FOR COMPARISION 

console.log("2" > 1);            // true type conversion occur but not prefered writing this
console.log(2 > "1");            // true

console.log(null > 0);           // false
console.log(null == 0);          // false
console.log(null >= 0);          // true 

//In equality check(==) value is not converted but in comparison check(>< >= <=) first value is conveted then comparision occur

console.log(undefined > 0);           // false
console.log(undefined == 0);          // false
console.log(undefined >= 0);          // false

// strict check ===  -> check value as well as datatype of both the values

console.log("2" === 2);
