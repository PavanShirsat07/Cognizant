let fs = require('fs');
let path = require('path');

let inputpath = path.join(__dirname, 'input.txt');
let outputpath = path.join(__dirname, 'output.txt');

let readstream = fs.createReadStream(inputpath, { encoding: 'utf-8' });
let writestream = fs.createWriteStream(outputpath);

writestream.on('finish', () => {
    console.log("Finished writing to file");
}
);

readstream.pipe(writestream);

