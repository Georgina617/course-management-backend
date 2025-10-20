const students = require("../data/students");
const express = require("express");

const app = express.Router();

// FOR GETTING ALL STUDENTS
app.get("/students", (req, res) => {
  res.json({
    status: "success",
    data: students,
  });
});

// FOR CREATING A NEW STUDENT
app.post("/students", (req, res) => {
  const formData = req.body;
  const name = formData?.name;
  const age = formData?.age; //?: it is a null check operator
  const email = formData?.email;

  if (!name || !age || !email || !parseInt(age)) {
    return res.status(400).json({
      status: "error",
      message: "invalid form inputs",
    });
  }
  const lastStudent = students[students.length - 1];
  const newStudent = {
    id: lastStudent.id + 1,
    name: name,
    age: age,
    email: email,
  };
  students.push(newStudent);
  return res.status(201).json({
    status: "success",
    message: "student created successfully",
    data: newStudent,
  });
});

// FOR GETTING A SPECIFIC STUDENT
//Endpoint 3 /Route 3
app.get("/students/:student_id", (req, res) => {
  const id = req.params.student_id;
  const student = students.find((student) => student.id === parseInt(id));
  if (!student)
    return res.status(404).json({
      status: "error",
      message: "student not found",
    });
  res.json({
    status: "success",
    data: student,
  });
});

// FOR UPDATING A SPECIFIC STUDENT
app.put("/students/:student_id", (req, res) => {
  const id = req.params.student_id;
  const student = students.find((student) => student.id === parseInt(id));
  if (!student)
    return res.status(404).json({
      status: "error",
      message: "student not found",
    });
  const name = req.body?.name;
  const age = req.body?.age;
  const email = req.body?.email;
  if (!name || !age || !email)
    return res.status(400).json({
      status: "error",
      message: "invalid form inputs",
    });
  student.name = name;
  student.age = age;
  student.email = email;
  const studentsIndexOnTheList = students.findIndex(
    (stu) => stu.id === student.id
  );
  students[studentsIndexOnTheList] = student;
  return res.status(200).json({
    status: "success",
    message: "student updated successfully",
    data: student,
  });
});

module.exports = app;
