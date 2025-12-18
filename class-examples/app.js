// let os = require("os");

const { create } = require("domain");
const { Server } = require("http");

// // console.log(os);
// let freeMemory = os.freemem();
// console.log(freeMemory);

// let platform = os.platform();
// console.log(platform);

// // reed abebe besso bela text by using fs

// const fs = require("node:fs");
// fs.readFile("./abebe.txt", "utf8", (err, data) => {
//   if (err) {
//     console.error(err);
//     return;
//   }
//   console.log(data);
// });

// // create the web server Object by using http

// const { create } = require("domain");
// let http = require("http");
// let url = require("url");
// let fs = require("fs");

// let mimetypelookup = require("mime-types").lookup;

// // console.log(http);

// let server = http.createServer(function (req, res) {
//   //whatever you want to do on the server
//   //   console.log("Request received");

//   let parsedUrl = url.parse(req.url, true);
//   //   console.log(parsedUrl);
//   let filepath = parsedUrl.path;
//   console.log(filepath);

//   console.log(req);

//   //route 1:abebe.html

//   if (filepath == "/abebe.html") {
//     let RequestedFile = __dirname + filepath;
//     return fs.readFile(RequestedFile, function (err, content) {
//       if (err) return;
//       res.writeHead(404);
//       res.end();

//       res.writeHead(200, { "content-type": "text/html" });
//       res.end(content);
//     });
//   }
//   //route 2:index.html

//   if (filepath === "/") {
//     filepath = "/index.html";
//   }

//   //route 3:apple

//   let RequestedFile = __dirname + "/apple-html-css-replica" + filepath;
//   let readFile = fs.readFile(RequestedFile, function (err, content) {
//     if (err) {
//       res.writeHead(404);
//       res.end();
//     } else {
//       let mime = mimetypelookup(filepath) || "application/octet-stream";
//       res.writeHead(200, { "content-type": mime });
//       res.end(content);
//     }
//   });
// });
// // } else if (filepath == "/index.html") {

// // } else {
// //   res.write("hello there");
// //   res.end();
// // }
// // });

// //localhost:8088

// server.listen(2700, function () {
//   console.log("it is listening");
// });

// //taskkill /F /IM node.exe

// create web Serverby using express   it is simple than http

let express = require("express");

let app = express();

app.listen(7776, (err) => {
  console.log("listening to port 7776");
});
// app.get("/", (req, res) => {
//   //console.log(req.url);
//   res.end("<h1>hello express!!</h1>");
// });

//abebe.html
// app.get("/abebe.html", (req, res) => {
//   //console.log(req.url);
//   res.end("<h1>hello express!!</h1>");
// });
app.use(express.static("2nd @media")); //by using static everything is handl
