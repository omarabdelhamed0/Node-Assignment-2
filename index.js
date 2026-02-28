 const fs = require("node:fs");
//1. Write a function that logs the current file path and directory.
let path = "D:/home/user/project/index.js";

function filePath(path) {
  let filePathSTRs = path.split("/");
  filePathSTRs.shift();
  let filePath = filePathSTRs.join("/");

  return filePath;
}
console.log(`file: ${filePath(path)}`);

function fileDirectory(path) {
  let filePathSTRs = path.split("/");
  filePathSTRs.pop();
  filePathSTRs.shift();
  let fileDirectory = filePathSTRs.join("/");
  return fileDirectory;
}
console.log(`Dir: ${fileDirectory(path)}`);

//2. Write a function that takes a file path and returns its file name.
let path2 = "/user/files/report.pdf";

function filename(filePath) {
  let filePathSTRs = filePath.split("/");
  let fileName = filePathSTRs[filePathSTRs.length - 1];
  return fileName;
}
console.log(filename(path2));

//3. Write a function that builds a path from an object
let pathOBJ = { dirName: "/folder", fileName: "app", fileExtention: ".js" };

function buildPath(pathOBJ) {
  if (pathOBJ.dirName || pathOBJ.fileName || pathOBJ.fileExtention) {
    let { dirName, fileName, fileExtention } = pathOBJ;
    let pathARR = [];
    fileName = fileName + fileExtention;
    pathARR.push(dirName);
    pathARR.push(fileName);
    let path = pathARR.join("/");
    return path;
  } else {
    console.log("Object must contain dir, name, and ext properties");
  }
}
console.log(buildPath(pathOBJ));

//4. Write a function that returns the file extension from a given file path.
let path3 = "/docs/readme.md";

function fileextention(filePath) {
  let filePathSTRs = filePath.split(".");
  let fileExtention = filePathSTRs[filePathSTRs.length - 1];
  return "." + fileExtention;
}
console.log(fileextention(path3));

//5. Write a function that parses a given path and returns its name and ext.
let path4 = "/home/app/main.js";

function parsesPath(filePath) {
  let baseName = {};
  let filePathSTRs = filePath.split("/");
  let fileSTRs = filePathSTRs[filePathSTRs.length - 1];
  let file = fileSTRs.split(".");
  let fileName = file[0];
  let fileExtention = file[1];
  baseName.fileName = fileName;
  baseName.fileExtention = fileExtention;
  return baseName;
}
console.log(parsesPath(path4));

//6. Write a function that checks whether a given path is absolute.
let path5 = "/home/user/file.txt";
console.log(path5.startsWith("/"));

function checkAbsolutePath(filePath) {
  if (filePath.startsWith("/")) {
    return true;
  }
  return false;
}
checkAbsolutePath(path5);

//7. Write a function that joins multiple segments.
let folder = "scr";
let folderName = "components";
let fileName = "App.js";

function createPath(...segments) {
  const separator = segments[segments.length - 1];
  const pathSegments = segments.slice(0, -1);
  return pathSegments.join(separator);
}
console.log(createPath("src", "components", "App.js", "/"));

//8. Write a function that resolves a relative path to an absolute one.
let fileName1 = "./index.js";

function fromRelativeToAbsolute(fileName) {
  if (fileName.startsWith(".")) {
    fileName = fileName.slice(1);
    let filePath = "/home/user/project/src" + fileName;
    return filePath;
  }
  return false + " " + "INPUT";
}
console.log(fromRelativeToAbsolute(fileName1));

//9. Write a function that joins two paths.
let folder1 = "folder1";
let folder2 = "folder2/file.txt";

function createPath(...paths) {
  let separator = paths[paths.length - 1];
  let path = paths.slice(0, -1);
  return path.join(separator);
}
console.log(createPath(folder1, folder2, "/"));

//10. Write a function that deletes a file asynchronously.
// filepath = "/path/to/file.txt";
// function deleteFileAsync(filePath) {
//   fs.unlink(filePath, (err) => {
//     if (err) {
//       console.error(err);
//     } else {
//       console.log(`The ${path.basename(filePath)} is deleted.`);
//     }
//   });
// }
// deleteFileAsync(filepath);

//11. Write a function that creates a folder synchronously
// function createfolder() {
//   fs.writeFile("./data.txt", "hi omar", (err) => {
//     if (err) {
//       console.log(err);
//     } else {
//       console.log("write file Successfuly");
//     }
//   });
// }
// createfolder();
console.log("================");

//12. Create an event emitter that listens for a "start" event and logs a welcome message.
const { EventEmitter } = require("node:events");
const { emit } = require("node:cluster");
const eventEmiter = new EventEmitter();
eventEmiter.on("start", () => {
    console.log("Welcome event triggered");
});
eventEmiter.emit("start");

//13. Emit a custom "login" event with a username parameter
eventEmiter.on("login", (userName) => {
    console.log(`User logged in: ${userName}`);
})
eventEmiter.emit("login", "Ahmed");

// 14. Read a file synchronously and log its contents
function readFileSync(filePath) {
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        console.log(data);
    } catch (err) {
        console.error(err);
    }
}
readFileSync("data.txt");

// 15. Write asynchronously to a file
function writeFileAsync(filePathAs, content) {
    fs.writeFile(filePathAs, content, (err) => {
        if (err) {
            console.error(err);
        } else {
            console.log('File written successfully');
        }
    });
}
writeFileAsync("data.txt", "Async save");


//16. Check if a directory exists
function doesDirectoryExist(dirPath) {    
    console.log("Output for directory exists");
    
    console.log(fs.existsSync(dirPath));

    console.log("====================");
}
doesDirectoryExist("data.txt");

//17. Write a function that returns the OS platform and CPU architecture.
const os = require("os");
function getOSInfo() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}
const info = getOSInfo(); 
console.log(`Platform: ${info.Platform}, Arch: ${info.Arch}`);
