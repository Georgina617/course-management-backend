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
const notFoundHandler = require("./middleware/notFoundHandler");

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
app.use("/api", studentEndpoints);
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

// // Numbers operations
// let a = 15;
// let b = 4;

// // 1. Addition
// console.log(a + b); // 19

// // 2. Subtraction
// console.log(a - b); // 11

// // 3. Multiplication
// console.log(a * b); // 60

// // 4. Division
// console.log(a / b); // 3.75

// // 5. Modulus
// console.log(a % b); // 3 (remainder)

// // 6. Exponentiation
// console.log(a ** b); // 15⁴ = 50625

// // 7. Square root
// console.log(Math.sqrt(81)); // 9

// // 8. Absolute value
// console.log(Math.abs(-10)); // 10

// // 9. Round up
// console.log(Math.ceil(3.2)); // 4

// // 10. Round down
// console.log(Math.floor(3.8)); // 3

// // 11. Round to nearest
// console.log(Math.round(3.6)); // 4

// // 12. Random number
// console.log(Math.random()); // Between 0 and 1

// // 13. Parse integer
// console.log(parseInt("42")); // 42

// // 14. Parse float
// console.log(parseFloat("42.9")); // 42.9

// // 15. Max
// console.log(Math.max(2, 5, 10)); // 10

// // 16. Min
// console.log(Math.min(2, 5, 10)); // 2

// // 17. Equality
// console.log(a == 15); // true

// // 18. Greater / Less than
// console.log(a > b); // true

// // 19. Increment
// a++; // 16

// // 20. Decrement
// b--; // 3

// // 21. Percentage
// console.log((20 / 100) * 80); // 16

// // 22. Average
// let nums1 = [2, 4, 6];
// let avg = nums1.reduce((x, y) => x + y) / nums1.length; // 4

// // 23. Sum of array
// let sumTotal = nums1.reduce((x, y) => x + y, 0); // 12

// // 24. Use constants
// console.log(Math.PI); // 3.14159...

// // 25. Even / Odd check
// console.log(a % 2 == 0 ? "Even" : "Odd");

// //String operations
// let str1 = "Hello";
// let str2 = "World";

// // 1. Create string
// let greeting = "Hi there!";

// // 2. Access character
// console.log(str1[1]); // e

// // 3. Length
// console.log(str1.length); // 5

// // 4. Uppercase
// console.log(str1.toUpperCase()); // HELLO

// // 5. Lowercase
// console.log(str1.toLowerCase()); // hello

// // 6. Trim
// console.log("  space  ".trim()); // "space"

// // 7. Concatenate
// console.log(str1 + " " + str2); // Hello World

// // 8. Split
// console.log("a,b,c".split(",")); // ["a","b","c"]

// // 9. Replace
// console.log(str1.replace("Hello", "Hi")); // Hi

// // 10. IndexOf
// console.log(str1.indexOf("e")); // 1

// // 11. StartsWith
// console.log(str1.startsWith("He")); // true

// // 12. EndsWith
// console.log(str1.endsWith("lo")); // true

// // 13. Includes
// console.log(str1.includes("ell")); // true

// // 14. Repeat
// console.log(str1.repeat(3)); // HelloHelloHello

// // 15. Reverse
// console.log(str1.split("").reverse().join("")); // olleH

// // 16. Substring
// console.log(str1.substring(1, 4)); // ell

// // 17. Slice
// console.log(str1.slice(-3)); // llo

// // 18. Compare
// console.log("apple" < "banana"); // true (alphabetically)

// // 19. Template literal
// console.log(`${str1}, ${str2}!`); // Hello, World!

// // 20. Number to string
// console.log(String(123)); // "123"

// // 21. String to number
// console.log(Number("456")); // 456

// // 22. Remove spaces
// console.log("a b c".replace(/\s/g, "")); // "abc"

// // 23. Count occurrences
// console.log("hello".split("l").length - 1); // 2

// // 24. Capitalize first letter
// let word = "travel";
// console.log(word.charAt(0).toUpperCase() + word.slice(1)); // Travel

// // 25. Palindrome check
// let s = "level";
// console.log(s === s.split("").reverse().join("")); // true

// //Array operations
// let arr = [10, 20, 30, 40, 50];

// // 1. Push - add element at the end
// arr.push(60);
// console.log("1. Push:", arr); // [10, 20, 30, 40, 50, 60]

// // 2. Pop - remove element from the end
// arr.pop();
// console.log("2. Pop:", arr); // [10, 20, 30, 40, 50]

// // 3. Unshift - add element at the beginning
// arr.unshift(5);
// console.log("3. Unshift:", arr); // [5, 10, 20, 30, 40, 50]

// // 4. Shift - remove element from beginning
// arr.shift();
// console.log("4. Shift:", arr); // [10, 20, 30, 40, 50]

// // 5. Slice - copy elements from specific indexes
// let sliced = arr.slice(1, 3);
// console.log("5. Slice:", sliced); // [20, 30]

// // 6. Splice - add element at specific index
// arr.splice(2, 0, 25);
// console.log("6. Splice:", arr); // [10, 20, 25, 30, 40, 50]

// // 7. Concat - merge two arrays
// let merged = arr.concat([70, 80]);
// console.log("7. Concat:", merged); // [10, 20, 25, 30, 40, 50, 70, 80]

// // 8. IndexOf - find index of element
// console.log("8. IndexOf 30:", arr.indexOf(30)); // 3

// // 9. Includes - check if an element exists
// console.log("9. Includes 40:", arr.includes(40)); // true

// // 10. ForEach - run a function on each element
// console.log("10. ForEach:");
// arr.forEach((num) => console.log(" →", num)); // prints all numbers

// // 11. Map - create new array by transforming each element
// let doubled = arr.map((num) => num * 2);
// console.log("11. Map:", doubled); // [20, 40, 50, 60, 80, 100]

// // 12. Filter - select elements matching a condition
// let filtered = arr.filter((num) => num > 25);
// console.log("12. Filter:", filtered); // [30, 40, 50]

// // 13. Reduce - combine all elements into one value
// let total = arr.reduce((acc, num) => acc + num, 0);
// console.log("13. Reduce (sum):", total); // 175

// // 14. Sort - sort array in ascending order
// arr.sort((a, b) => a - b);
// console.log("14. Sort:", arr); // [10, 20, 25, 30, 40, 50]

// // 15. Reverse - reverse array order
// arr.reverse();
// console.log("15. Reverse:", arr); // [50, 40, 30, 25, 20, 10]

// // 16. Join - convert array to string
// console.log("16. Join:", arr.join(", ")); // "50, 40, 30, 25, 20, 10"

// // 17. Find - get first element that satisfies a condition
// console.log(
//   "17. Find >25:",
//   arr.find((num) => num > 25)
// ); // 50

// // 18. FindIndex - get index of first element that matches
// console.log(
//   "18. FindIndex >25:",
//   arr.findIndex((num) => num > 25)
// ); // 0

// // 19. Some - check if at least one matches condition
// console.log(
//   "19. Some >25:",
//   arr.some((num) => num > 25)
// ); // true

// // 20. Every - check if all match condition
// console.log(
//   "20. Every >5:",
//   arr.every((num) => num > 5)
// ); // true

// // 21. Fill - replace all elements with given value
// arr.fill(0);
// console.log("21. Fill:", arr); // [0, 0, 0, 0, 0, 0]

// // 22. CopyWithin - copy elements within same array
// let arr2 = [10, 20, 30, 40, 50, 60];
// arr2.copyWithin(0, 3, 5);
// console.log("22. CopyWithin:", arr2); // [40, 50, 30, 40, 50, 60]

// // 23. Flat - flatten nested arrays
// let nested = [1, [2, [3, 4]], 5];
// console.log("23. Flat:", nested.flat(2)); // [1, 2, 3, 4, 5]

// // 24. FlatMap - map and flatten in one step
// let nums = [1, 2, 3];
// let flatmapped = nums.flatMap((num) => [num, num * 2]);
// console.log("24. FlatMap:", flatmapped); // [1, 2, 2, 4, 3, 6]

// // 25. Length - get number of elements
// console.log("25. Length:", arr.length); // 6
