const fsModule = require('./modules/fileSystemModule');

console.log('=== Testing File System Module ===\n');

const testDir = './test_files';
const testFile = './test_files/test.txt';
const copyFile = './test_files/test_copy.txt';

console.log('1. Creating directory:');
fsModule.createDirectory('./test_folder');

console.log('\n2. Writing to file:');
fsModule.writeFile(testFile, 'New content for test');

console.log('\n3. Reading from file:');
const content = fsModule.readFile(testFile);
console.log('Content:', content);

console.log('\n4. Cleaning file (remove noise):');
fsModule.cleanFile(testFile);
console.log('After cleaning:', fsModule.readFile(testFile));

console.log('\n5. Copying file:');
fsModule.copyFile(testFile, copyFile);

console.log('\n6. Getting all files in project:');
const allFiles = fsModule.getAllFiles('.');
console.log('Files found:', allFiles.length);

console.log('\n7. Updating file:');
fsModule.updateFile(testFile, 'Completely new content');

console.log('\n8. Deleting file content:');
fsModule.deleteFileContent(testFile);

console.log('\n9. Deleting directory:');
fsModule.deleteDirectory('./test_folder');

console.log('\n=== File System Tests Complete ===');