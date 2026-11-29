/////////////////////  PART 1 //////////////////

const path = require("node:path");
const fs = require("node:fs");
const EventEmitter = require("events");
const os = require("os");
const zlib = require("zlib");
const { pipeline } = require("stream");

////////////////  Proplem 1 ///////////////////

// function FilePath(){
//     console.log({File:__filename,Dir:__dirname});
// }

// FilePath();

//////////////  proplem 2 ///////////////////

// function FileName() {

//   console.log(path.basename("/user/files/report.pdf ")); //  static path

//   console.log(path.basename(__filename));
// }

// FileName();

///////////////   proplem 3 ///////////////////

// function BuildPath(){
//     console.log(path.posix.format({ dir: "/folder", name: "app", ext: ".js" }));
// }

// BuildPath();

//////////////  proplem 4 ///////////////////

// function FileExt() {
//   console.log(path.extname(" /docs/readme.md")); //  static path
//   console.log(path.extname(__filename));
// }

// FileExt();

//////////////  proplem 5  ///////////////////

// function ParsePath() {
//   const output = path.parse(" /home/app/main.js ");
//   console.log({ Name: output.name, Ext: output.ext });
// }

// ParsePath();

//////////////  proplem 6  ///////////////////

// function absolute() {
//   console.log(path.isAbsolute("/home/user/file.txt"));
// }

// absolute();

//////////////  proplem 7  ///////////////////

// function MultipleSegments() {
//   console.log(path.join("src", "components", "App.js"));
// }

// MultipleSegments();

//////////////  proplem 8  ///////////////////

// function relativePath() {
//   console.log(path.resolve("./main.js "));
// }

// relativePath();

//////////////  proplem 9  ///////////////////

// function joinPaths() {
//   const path1 = "/folder1";
//   const path2 = "folder2/file.txt";

//   console.log(path.join(path1, path2));
// }
// joinPaths();
//     ///////  OR   ////
// function joinPath(path1, path2) {
//   return path.join(path1, path2);
// }

// console.log(joinPath("/folder1", "folder2/file.txt"));

//////////////  proplem 10  ///////////////////

// function deleteFile(file) {
//   fs.unlink(file, (err) => {
//     if (err) {
//       console.log(err.message);
//       return;
//     }
//     console.log("The file.txt is deleted.");
//   });
// }

// const filePath = path.join(__dirname, "file.txt");
// deleteFile(filePath);

//////////////  proplem 11  ///////////////////
// function createFolder() {

//   fs.mkdirSync("./folder1");
//   console.log("Success");
// }

// createFolder();

//////////////  proplem 12  ///////////////////

// const emitter = new EventEmitter();

// emitter.on("start",()=>{
//     console.log("Welcome event triggered!");
// });

// emitter.emit("start");

//////////////  proplem 13  ///////////////////

// const emitter = new EventEmitter();

// emitter.on("login",(userName)=>{
//     console.log(`User logged in:${userName}`);
// });

// emitter.emit("login","Ahmed");

//////////////  proplem 14  ///////////////////

// function readFile() {
//   const content = fs.readFileSync("./notes.txt", "utf8");
//   console.log(`The file content => "${content}"`);
// }

// readFile();

//////////////  proplem 15  ///////////////////

// function writeFile() {
//   fs.writeFile("./async.txt", "Async save ",{ flag: "a" }, (err) => {
//       console.log(err);
//   });
// }

// writeFile();

//////////////  proplem 16  ///////////////////

// function checkDirectory() {
//   const check = fs.existsSync("./notes.txt");
//   console.log(check)
// }

// checkDirectory();

//////////////  proplem 17  ///////////////////

// function getSystemInfo() {
//   return {
//     Platform: os.platform(),
//     Arch: os.arch(),
//   };
// }
// console.log(getSystemInfo());

//////////////  proplem 18  ///////////////////

// function readFileChunks() {
//   const readStream = fs.createReadStream("./big.txt", "utf8");

//   readStream.on("data", (chunk) => {
//     console.log(chunk);
//   });

//   readStream.on("end", () => {
//     console.log("End");
//   });

//   readStream.on("error", (err) => {
//     console.log(err.message);
//   });
// }

// readFileChunks();

//////////////  proplem 19  ///////////////////

// function copyFile() {
//   const readStream = fs.createReadStream("./source.txt");
//   const writeStream = fs.createWriteStream("./dest.txt");

//   readStream.pipe(writeStream);

//   readStream.on("error", (err) => {
//     console.log(err.message);
//   });

//   writeStream.on("error", (err) => {
//     console.log(err.message);
//   });
// }

// copyFile();

//////////////  proplem 20  ///////////////////

// function compressFile() {
//   const readStream = fs.createReadStream("./data.txt");
//   const gzip = zlib.createGzip();
//   const writeStream = fs.createWriteStream("./data.txt.gz");

//   pipeline(readStream, gzip, writeStream, (err) => {
//  if (err) {
//    console.log(err.message);
//    return;
//  }
//   });
// }

// compressFile();