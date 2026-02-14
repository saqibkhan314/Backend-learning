
const fs = require("fs");

const os = require('os');

//fs.writeFileSync('./test.txt', 'hey there im from fs')

//fs.writeFileSync() ===>>>> this is synchronous . it blocks the execution , node js waits unitl it finishes, after finish writting it proceeds to next line



//fs.writeFile('./test.txt', 'hey im from async', (err) => {})



// fs.writeFile() =====>>>>> this is asynchronous . it doesnot blocks the the execution , it starts writting file in the background and node js continues executing next line immediately


//to read a file

//const readFile  = fs.readFileSync('./test.txt', 'utf-8');

//fs.readFileSync() =====>>>>> readFileSync blocks execution. Node waits until the file is fully read.

//console.log(readFile);


/*
 fs.readFile('./test.txt', 'utf-8' ,  (err, res) => {
    if(err) console.log(err);
    else console.log(res);
    
});


fs.appendFileSync('./test.txt', ` how are you\n`)

*/


/**************** TO CHECK NUMBER OF THREAD IS PRESENT IN OUR SYSTEM ************/

//console.log(os.cpus());


console.log(os.cpus().length); //12 =====>>>means maximum 12 thread size i can take

