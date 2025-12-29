const fs = require('fs');
const path = require('path');

function writeFile(filePath, data) {
    try {
        fs.writeFileSync(filePath, data);
        console.log(`File written: ${filePath}`);
        return true;
    } catch (error) {
        console.error(`Write error: ${error.message}`);
        return false;
    }
}

function readFile(filePath) {
    try {
        if (!fs.existsSync(filePath)) {
            throw new Error('File does not exist');
        }
        const data = fs.readFileSync(filePath, 'utf8');
        console.log(`File read: ${filePath}`);
        return data;
    } catch (error) {
        console.error(`Read error: ${error.message}`);
        return null;
    }
}

function updateFile(filePath, newData) {
    try {
        fs.writeFileSync(filePath, newData);
        console.log(`File updated: ${filePath}`);
        return true;
    } catch (error) {
        console.error(`Update error: ${error.message}`);
        return false;
    }
}

function deleteFileContent(filePath) {
    try {
        fs.writeFileSync(filePath, '');
        console.log(`File content deleted: ${filePath}`);
        return true;
    } catch (error) {
        console.error(`Delete error: ${error.message}`);
        return false;
    }
}

function cleanFile(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Remove all digits
        content = content.replace(/\d/g, '');
        
        // Convert uppercase to lowercase
        content = content.toLowerCase();
        
        fs.writeFileSync(filePath, content);
        console.log(`File cleaned: ${filePath}`);
        return true;
    } catch (error) {
        console.error(`Clean error: ${error.message}`);
        return false;
    }
}

function copyFile(sourcePath, destPath) {
    try {
        const data = fs.readFileSync(sourcePath);
        fs.writeFileSync(destPath, data);
        console.log(`File copied from ${sourcePath} to ${destPath}`);
        return true;
    } catch (error) {
        console.error(`Copy error: ${error.message}`);
        return false;
    }
}

function createDirectory(dirPath) {
    try {
        if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
            console.log(`Directory created: ${dirPath}`);
            return true;
        } else {
            console.log(`Directory already exists: ${dirPath}`);
            return false;
        }
    } catch (error) {
        console.error(`Create directory error: ${error.message}`);
        return false;
    }
}

function deleteDirectory(dirPath) {
    try {
        if (fs.existsSync(dirPath)) {
            fs.rmSync(dirPath, { recursive: true });
            console.log(`Directory deleted: ${dirPath}`);
            return true;
        } else {
            console.log(`Directory does not exist: ${dirPath}`);
            return false;
        }
    } catch (error) {
        console.error(`Delete directory error: ${error.message}`);
        return false;
    }
}

function getAllFiles(projectPath = __dirname) {
    const result = [];
    
    function scanDirectory(currentPath) {
        const items = fs.readdirSync(currentPath);
        
        items.forEach(item => {
            const fullPath = path.join(currentPath, item);
            const stat = fs.statSync(fullPath);
            
            // Skip system folders
            if (item === 'node_modules' || item === '.git' || item.startsWith('.')) {
                return;
            }
            
            if (stat.isFile()) {
                // Check allowed extensions
                const ext = path.extname(item);
                if (['.txt', '.json', '.rtf', '.js'].includes(ext)) {
                    result.push(fullPath);
                }
            } else if (stat.isDirectory()) {
                scanDirectory(fullPath);
            }
        });
    }
    
    try {
        scanDirectory(projectPath);
        console.log(`Found ${result.length} files`);
        return result;
    } catch (error) {
        console.error(`Scan error: ${error.message}`);
        return [];
    }
}

function cleanProject(projectPath = __dirname) {
    try {
        const items = fs.readdirSync(projectPath);
        
        items.forEach(item => {
            const fullPath = path.join(projectPath, item);
            
            // Skip system folders and important files
            if (item === 'node_modules' || item === '.git' || 
                item === 'package.json' || item === 'package-lock.json' ||
                item.startsWith('.')) {
                return;
            }
            
            const stat = fs.statSync(fullPath);
            
            if (stat.isFile()) {
                fs.unlinkSync(fullPath);
                console.log(`Deleted file: ${item}`);
            } else if (stat.isDirectory()) {
                fs.rmSync(fullPath, { recursive: true });
                console.log(`Deleted directory: ${item}`);
            }
        });
        
        console.log('Project cleaned');
        return true;
    } catch (error) {
        console.error(`Clean project error: ${error.message}`);
        return false;
    }
}

module.exports = {
    writeFile,
    readFile,
    updateFile,
    deleteFileContent,
    cleanFile,
    copyFile,
    createDirectory,
    deleteDirectory,
    getAllFiles,
    cleanProject
};