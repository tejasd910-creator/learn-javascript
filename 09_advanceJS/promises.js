// Promise(syntax 2)
const promiseOne = new Promise(function (resolve, reject) {
    // Do an async task
    //DB calls , cryptography, Network
    setTimeout(function () {
        console.log('Async task is completed');
        resolve()
    }, 1000)
})
promiseOne.then(function () {
    console.log('Promise is consume');
})

//Promise(syntax 2)
new Promise(function (resolve, reject) {
    setTimeout(function () {
        console.log('Async task 2');
        resolve()
    }, 1000)
}).then(function () {
    console.log("Task 2 IS resolved");
})

//Promise(synatx 3)
const promiseThree = new Promise(function (resolve, reject) {
    setTimeout(function () {
        resolve({ username: "Chai", email: "chai@example.com" })
    }, 1000)
})
promiseThree.then(function (user) {
    console.log(user);

})

//Promise(synatx 4)
const promiseFour = new Promise(function (resolve, reject) {
    setTimeout(function () {
        let error = false;
        if (!error) {
            resolve({ username: 'hitesh', password: '123' })
        } else {
            reject('ERROR: Something went wrong')
        }
    }, 1000)
})

promiseFour.then((user) => {
    console.log(user);
    return user.username                      // cannot directly return username we have to use another then() to access inner object
}).then((username) => {
    console.log(username);
}).catch((error) => {
    console.log(error);
}).finally(() => console.log('Promise either resolved or rejected'))

//Promise(synatx 5)
const promiseFive = new Promise(function (resolve, reject) {
    setTimeout(function () {
        let error = false;
        if (!error) {
            resolve({ username: 'Javascript', password: '123' })
        } else {
            reject('ERROR: JS went wrong')
        }
    }, 1000)
})

async function consumePromiseFive() {                  // same as using then() but it cannot handel error directly
    try {                                     // we have to use try and catch method to check
        const response = await promiseFive    // async uses await to wait till we get response.
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}

consumePromiseFive();

//Fetch

// async function getAllUsers() {
//     try {
//         const response = await fetch('https://api.github.com/users/hiteshchoudhary')

//         const data = await response.json()
//         console.log(data);

//     } catch (error) {
//         console.log("E: ", error);

//     }
// }

// getAllUsers();

fetch('https://api.github.com/users/hiteshchoudhary')
.then((response) => {
    return response.json();
})
.then((data) => console.log(data))
.catch((error) => console.log(error))