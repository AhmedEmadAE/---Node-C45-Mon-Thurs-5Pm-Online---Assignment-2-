//  1

// function logFileAndDir() {
//   console.log({
//     File: __filename,
//     Dir: __dirname
//   });
// }

// logFileAndDir();

 

// 2

// const path = require("node:path");
// function fn (p){
//     return path.basename(p)
// }
// console.log(fn("/user/files/report.pdf"))



// 3  

// const path = require("path");

// function buildPath(fileObj) {
//   return path.join({
//     dir: fileObj.dir,
//     name: fileObj.name,
//     ext: fileObj.ext
//   });
// }

// console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" })); 





//4
//  const path = require("node:path");
// function fn (extension){
//     return path.extname(extension)
// }
// console.log(fn("/docs/readme.md"))




//5
// const path = require("path");

// function parseFile(filePath) {
//   const parsed = path.parse(filePath);
//   return {
//     Name: parsed.name,
//     Ext: parsed.ext
//   };
// }
// console.log(parseFile("/home/app/main.js")); 





//6
// const path = require("path");
// function fn(a){
//     return path.isAbsolute(a)
// }
// console.log(fn("/home/user/file.txt"))




// 7

// const path = require("path");

// function joinSegments(...segments) {
//   return path.join(...segments);
// }

// console.log(joinSegments("src", "components", "App.js")); 





//8

// const path = require("path");

// function resolveToAbsolute(relativePath) {
//   return path.resolve(relativePath);
// }

// console.log(resolveToAbsolute("./index.js"));




//9
// const path = require("path");
// function fn(p1,p2){
// return path.join(p1,p2)
// }
// console.log(fn("/folder1", "folder2/file.txt")); 





//10
// const fs =require("node:fs")

// function fn(p) {
//     return fs.unlink("./file.txt",(err)=>{
//         if (err) {
//           console.log("Error deleting file ");
            
//         }else{console.log("The file txt is deleted");
//         }
//     })
// }

// fn("./file.txt");





//11
// const fs =require("node:fs")
// function createFolderSync(folderPath) {
//   fs.mkdirSync(folderPath);
//   console.log("Success");
// }
// createFolderSync("./newFolder");





//12
// const EventEmitter = require("node:events");
// const emitter = new EventEmitter();

// emitter.on("start",()=>{
//      console.log("Welcome event triggered!");
// });
// emitter.emit("start")





//13
// const EventEmitter = require("node:events");
// const emitter = new EventEmitter();

// emitter.on("login",(userName)=>{
// console.log(`User logged in:${userName}`);

// })
// emitter.emit("login","Ahmed")





//14
// const fs = require("node:fs");

// function readFileSyncAndLog(filePath) {
//   const content = fs.readFileSync(filePath, "utf8");
//   console.log(content);
// }

// readFileSyncAndLog("./notes.txt"); 






//15
// const fs = require("node:fs");

// function writeFileAsync(path, content) {
//   fs.writeFile(path, content, (err) => {
//     if (err) {
//       console.log("Error writing file");
//       return;
//     }
//     console.log("File written successfully");
//   });
// }
// writeFileAsync("./async.txt", "Async save");






// 16

// const fs = require("node:fs");

// function checkIfExists(path) {
//   return fs.existsSync(path);
// }

// console.log(checkIfExists("./notes.txt")); 







//17

// const os = require("os");

// function info() {
//   return {
//     Platform: os.platform(),
//     Arch: os.arch()
//   };
// }
// console.log(info());


