const os = require('os');

function getOSInfo() {
    console.log('=== OS Information ===');
    console.log('Platform:', os.platform());
    console.log('Architecture:', os.arch());
    console.log('Free memory (GB):', (os.freemem() / 1024 ** 3).toFixed(2));
    console.log('Home directory:', os.homedir());
    console.log('Hostname:', os.hostname());
    
    
    console.log('Network interfaces:');
    const network = os.networkInterfaces();
    Object.keys(network).forEach(interface => {
        network[interface].forEach(config => {
            if (config.family === 'IPv4' && !config.internal) {
                console.log('  ' + interface + ':', config.address);
            }
        });
    });
}


function checkFreeMemory() {
    const freeMemGB = os.freemem() / 1024 ** 3;
    const hasEnoughMemory = freeMemGB > 4;
    console.log('Free memory:', freeMemGB.toFixed(2) + 'GB');
    console.log(hasEnoughMemory ? 'OK: More than 4GB' : 'ERROR: Less than 4GB');
    return hasEnoughMemory;
}


function getOSInfoWithPermission() {
    const mode = process.env.MODE;
    
    if (mode === 'admin') {
        getOSInfo();
        return true;
    } else {
        console.log('Access denied. Requires "admin" mode');
        return false;
    }
}


module.exports = {
    getOSInfo,
    checkFreeMemory,
    getOSInfoWithPermission
};