let fs = require('fs');
let path = require('path')

let inputpath = path.join(__dirname, 'input.txt');
let readstream=fs.createReadStream(inputpath,{encoding:'utf-8'});

readstream.on('data',(chanks)=>{
    console.log('chanks start hear',chanks)
})

readstream.on('end',(chanks)=>{
    console.log("Finished reading file");
})

