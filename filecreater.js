import readline from 'readline'
import fs, { writeFile } from 'fs';


const rl = readline.createInterface({
  input: process.stdin,
  output : process.stdout

})

const fileCreation = () => {
  rl.question('Enter your filename:', (filename) => {
    rl.question("Enter the contant for your file:", (contant) => {
      fs, writeFile(`${filename}.txt`, contant, (err) => {
        if (err) {
          console.error(`Error writing the file:,${err.message}`);
        } else {
          console.log(`File"${filename}.txt" created successfully !`);
        };
        rl.close()
      })
    })
  })
};
fileCreation();