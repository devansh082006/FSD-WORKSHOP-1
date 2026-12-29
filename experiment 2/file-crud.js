const fs = require('fs/promises');

async function main() {
  await fs.mkdir('demo');
  await fs.writeFile('demo/notes.txt', 'Hello\n');              // create
  console.log(await fs.readFile('demo/notes.txt', 'utf8'));     // read
  await fs.appendFile('demo/notes.txt', 'Learning Node.js\n');  // update
  console.log(await fs.readFile('demo/notes.txt', 'utf8'));
  await fs.unlink('demo/notes.txt');                            // delete file
  await fs.rmdir('demo');                                       // delete folder
  console.log('File and folder deleted.');
}

main().catch(console.error);