const accountId = 121212
let accountEmail = "first@gmail.com"
var accountPassword = "12345"
accountCity = "kanpur"
let accountState;

/* Prefer not to use var
because of issue with block scope and function scope
*/

console.log(accountId);

// accountId = 123  not possible as constant value cannot be changed//

accountEmail = "first.com" //value can be changed//
accountPassword = "1111"  //values can be changed//

console.table([accountId , accountEmail , accountPassword , accountCity , accountState])