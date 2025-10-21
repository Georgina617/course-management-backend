//MERN STACK

//MODULES
//1. LOCAL MODULES - USER JS
//2. BUILT-IN MODULES -OS
//3. THIRD PARTY MODULES - EXPRESS JS

//MONGODB - DATABASE
//EXPRESS.JS-FRAMEWORK FOR NODES (BACKEND)
//REACT.JS -FRONTEND FRAMEWORK
//NODE.JS - JAVASCRIPT FOR BACKEND

// // internal server error : 500
// //Node => Express.js => Nest.js(typescript)
// //Javascript => React.js => Next.js(full-stack)

//REST API: REPRESENTATIONAL STATE TRANSFER
//CRUD: CREATE, READ, UPDATE, DELETE
//ENDPOINT: IT IS TALKING ABOUT THE API

//API / Endpoints
// They serve a purpose of handling specific requests
// and response related to the application's functionality

//URL: (UNIFORM RESOURCE LOCATOR)

//200-299 -success code
//300-399 - Redeirection
//400-499 -Client Error
//500-599-server Error

// // const math = require("./math");
// const age = require("./age");

// console.log(user);

// let x;
// console.log(x); //undefined

// console.log("user") //not defined

// const user = require("./user");
// console.log(user.user); //not defined

// console.log(math.add(2, 2));
// console.log(math.subtract(10, 2));
// console.log(math.subtract(5000, 3999));
// console.log(age);

// const os = require("os"); //built in module

// console.log("operating system", os.type());
// console.log(os.release());
// console.log(os.arch());
// console.log(os.freemem());
// console.log(os.totalmem());
// console.log(os.uptime());

// const http = require("http");

// const PORT = 5000;
// const app = http.createServer((req, res) => {
//   // res.statusCode === 200;
//   // res.setHeader("content-type", "text/plain");
//   // res.end("Home");

//   if (req.url === "/") {
//     res.end("Welcome to Home");
//   } else if (req.url === "/about") {
//     res.end("This is about page");
//   } else if (req.url === "/contact") {
//     res.end("This is contact page");
//   } else if (req.url === "/api/user") {
//     res.statusCode = 200;
//     res.setHeader("Content-Type", "application/json");
//     const user = {
//       name: "John",
//       class: "full-stack",
//       age: 20,
//     };
//     res.end(JSON.stringify(user));
//   } else {
//     res.statusCode = 404;
//     res.end("Page not found");
//   }
// });

// app.listen(PORT, () => {
//   console.log(`server is listening on port ${PORT}`);
// });

//Middleware: is a guard

//Parts of a request
//1. Headers
//2.Body
//3. Query Params
//4. URL Params

// const users = [
//   {
//     id: 1,
//     name: "John",
//     age: 20,
//     class: "fullstack",
//   },
//   {
//     id: 2,
//     name: "Mike",
//     age: 15,
//     class: "Data science",
//   },
// ];
const dotenv = require("dotenv");
const express = require("express");
const mongoose = require("mongoose");
const courseEndpoints = require("./endpoints/course");
const studentEndpoints = require("./endpoints/student");
const authEndpoints = require("./endpoints/auth");
const V2authEndpoints = require("./endpoints/auth_routes");
const notFoundHandler = require("./middleware/notFoundHandler");
const isAuthenticated = require("./middleware/authSecurity");

dotenv.config();
const app = express();
//Applying middlewares
app.use(express.json());

//Tuesday class
//Endpoint 1 / Route 1
// app.get("/", (req, res) => {
//   res.status(204).json({
//     status: "ok",
//     message: "Server is running",
//   });
// });
// //Endpoint 2 / Route 2
// app.get("/api/health", (req, res) => {
//   res.json({
//     status: "ok",
//   });
// });
// //Endpoint 3 / Route 3
// app.get("/api/get-user", (req, res) => {
//   const params = req.query;
//   console.log("Query Params:", params);
//   res.status(201).json({
//     id: 1,
//     name: "John Doe",
//     email: "johndoe@gmail.com",
//   });
// });
// //Endpoint 4 / Route 4
// app.get("/api/get-userS", (req, res) => {
//   const params = req.query;
//   console.log("Query Params:", params);
//   res.status(201).json({
//     id: 1,
//     name: "John Doe",
//     email: "johndoe@gmail.com",
//   });
// });

//Endpoint 1 /Route 1
// app.get("/", (req, res) => {
//   res.send("<h1>Hello World</h1>");
// });

// //ASSIGNMENT
// let courses = [
//   { id: 1, name: "MERN STACK", duration: "6 months", price: 60000 },
//   { id: 2, name: "DATA SCIENCE", duration: "6 months", price: 70000 },
//   { id: 3, name: "PYTHON", duration: "3 months", price: 30000 },
//   { id: 4, name: "JAVA", duration: "3 months", price: 35000 },
//   { id: 5, name: "C++", duration: "3 months", price: 25000 },
// ];

// //Get all courses
// app.get("/api/courses", (req, res) => {
//   res.json({
//     status: "success",
//     data: courses,
//   });
// });

// //Get a specific course
// app.get("/api/courses/:course_id", (req, res) => {
//   const id = req.params.course_id;
//   const course = courses.find((c) => c.id === parseInt(id));
//   if (!course)
//     return res.status(404).json({
//       status: "error",
//       message: "course not found",
//     });
//   res.json({
//     status: "success",
//     data: course,
//   });
// });

// // FOR CREATE A NEW COURSE
// app.post("/api/courses", (req, res) => {
//   const formData = req.body;
//   const name = formData?.name;
//   const duration = formData?.duration;
//   const price = formData?.price;

//   if (!name || !duration || !price || !parseInt(price)) {
//     return res.status(400).json({
//       status: "error",
//       message: "invalid form inputs",
//     });
//   }
//   const lastCourse = courses[courses.length - 1];
//   const newCourse = {
//     id: lastCourse.id + 1,
//     name: name,
//     duration: duration,
//     price: price,
//   };
//   courses.push(newCourse);
//   return res.status(201).json({
//     status: "success",
//     message: "course created successfully",
//     data: newCourse,
//   });
// });

// // UPDATING A SPECIFIC COURSE
// app.put("/api/courses/:course_id", (req, res) => {
//   const id = req.params.course_id;
//   const course = courses.find((c) => c.id === parseInt(id));
//   if (!course)
//     return res.status(404).json({
//       status: "error",
//       message: "course not found",
//     });
//   const name = req.body?.name;
//   const duration = req.body?.duration;
//   const price = req.body?.price;
//   if (!name || !duration || !price)
//     return res.status(400).json({
//       status: "error",
//       message: "invalid form inputs",
//     });
//   course.name = name;
//   course.duration = duration;
//   course.price = price;
//   const courseIndexOnTheList = courses.findIndex((c) => c.id === course.id);
//   courses[courseIndexOnTheList] = course;
//   return res.status(200).json({
//     status: "success",
//     message: "course updated successfully",
//     data: course,
//   });
// });

// // FOR DELETING A SPECIFIC COURSE
// app.delete("/api/courses/:course_id", (req, res) => {
//   const id = req.params.course_id;
//   const course = courses.find((c) => c.id === parseInt(id));
//   if (!course)
//     return res.status(404).json({
//       status: "error",
//       message: "course not found",
//     });
//   courses = courses.filter((c) => c.id !== parseInt(id));
//   return res.status(204).json();
// });

app.use("/api", authEndpoints);
app.use("/api/v2", V2authEndpoints);
app.use(isAuthenticated);
app.use("/api", courseEndpoints);
app.use("/api", studentEndpoints);

app.use(notFoundHandler); // this should be the last middleware

const databaseName = process.env.DB_NAME; // instead of connecting to the db.js we can just write the code here directly
mongoose
  .connect(`mongodb://localhost:27017/${databaseName}`, {
    autoIndex: true,
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
  })
  .then(() => {
    console.log("Connection Successful");
  })
  .catch((err) => {
    console.log("Error connecting to DB", err);
  });

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`server is listening on port ${PORT}`);
});
