const fs = require('fs');

//fs.writeFileSync('demo3.txt',"hello i am shravani");

//const data = fs.readFileSync('demo3.txt','utf-8');
//console.log(data);

//fs.appendFileSync('demo3.txt'," i am learning node js");

//const newdata = fs.readFileSync('demo3.txt','utf-8');
//console.log(newdata);

//terminal input file

// get command line arguments
const arg = process.argv;
console.log(arg); // show all arguments (for debugging)

// extract operation and values
const file = arg[2];     // operation: write, read, append
const name = arg[3];     // file name
const content = arg[4];  // file content (if needed)

// check which operation to perform
if (file === 'write') {
    fs.writeFileSync(name, content);
    console.log(`File ${name} created with content: ${content}`);
}
else if (file === 'read') {
    const data = fs.readFileSync(name, 'utf-8');
    console.log(`Reading file ${name}:`);
    console.log(data);
}
else if (file === 'append') {
    fs.appendFileSync(name, content);
    console.log(`Content appended to ${name}: ${content}`);
}
else {
    console.log("Invalid input. Use: write/read/append");
}
