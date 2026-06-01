import fs from 'fs';
import {yarg} from './config/plugins/yargs.plugins';
// import base and limit from user input or set default values  arguments values from command line arguments


const {b: base, l: limit, s: show} = yarg; // Destructure the arguments from yarg

console.log(`Base: ${base}, Limit: ${limit}, Show: ${show}`); // Log the parsed arguments to verify they are correct

let outputMessage = '';
const header = `=== Multiplication Table for ${base} ===\n`;

outputMessage += header;

for (let i = 1; i <= limit; i++) {
    outputMessage += `${base} x ${i} = ${base * i}\n`;
}

const pathfolder = './outputs'; // Change this to your desired folder path

fs.mkdirSync(pathfolder, { recursive: true })
fs.writeFile(`${pathfolder}/multiplication-table-${base}.txt`, outputMessage, (err) => {
    if (err) {
        console.error('Error saving multiplication table:', err);
    } else {
        console.log(`Multiplication table saved to ${pathfolder}/multiplication-table-${base}.txt`);
    }
});

if (show) {
    console.log(outputMessage);
}   
/*
// save results to a file
import { writeFile, mkdir } from 'fs/promises';

const pathfolder = './outputs'; // Change this to your desired folder path
async function saveMultiplicationTable() {
    let table = `=== Multiplication Table for ${base} ===\n`;
    for (let i = 1; i <= limit; i++) {
        table += `${base} x ${i} = ${base * i}\n`;
    }
    try {
        // create the outputs folder if it doesn't exist
        await mkdir(pathfolder, { recursive: true });
        await writeFile(`${pathfolder}/multiplication-table-${base}.txt`, table);
        console.log(`Multiplication table saved to multiplication-table-${base}.txt`);
    } catch (error) {
        console.error('Error saving multiplication table:', error);
    }
}

saveMultiplicationTable();*/