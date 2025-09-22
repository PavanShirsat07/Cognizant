let fs = require('fs');
let path = require('path')
let { Transform } = require('stream');

let inputpath = path.join(__dirname,'input.txt');
let outputpath = path.join(__dirname,'output.txt');

let readstream = fs.createReadStream(inputpath,{encoding:'utf-8'});
let writestream = fs.createWriteStream(outputpath);

const UppercaseTransform = new Transform({
    transform(chunk, encoding, callback) {
        const uppercasedChunk = chunk.toString().toUpperCase();
        callback(null, uppercasedChunk);
    }
});

readstream.pipe(UppercaseTransform).pipe(writestream);