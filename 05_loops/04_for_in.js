// for in

const myObject = {
    js: 'Javascript',
    cpp: 'C++',
    rb: 'ruby',
    swift: "swift by apple"
}

for (const key in myObject) {                          // correct method to iterate objects
    console.log(`${key} shortcut is for ${myObject[key]}`);
    
}

const lan = ["js", 'rb', "python", "cpp"]

for (const key in lan) {          // this will give index as output as it is the key of aray
    console.log(key);             // print lan[key] to get value of keys
}

// in map we cannot use this loop as by this method map is not iterable

