require('dotenv').config();

console.log('=== Information from .env ===');
console.log('Name:', process.env.NAME);
console.log('Surname:', process.env.SURNAME);
console.log('Group:', process.env.GROUP);
console.log('List number:', process.env.LIST_NUMBER);

const osModule = require('./os');

console.log('\n=== Testing OS module ===');
osModule.checkFreeMemory();
console.log('\nTrying to get OS info with permission check:');
osModule.getOSInfoWithPermission();