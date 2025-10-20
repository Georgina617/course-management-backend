const express = require("express");
const app = express.Router();
const courseModel = require("../models/course");

//New endpoint to get courses from MongoDB   //its different from the assignment above
//Endpoint 1/Route 1
app.get("/courses-from-db", async (req, res) => {
  const courses = await courseModel.find();
  return res.json(courses);
});

//Endpoint 2/Route 2
//New endpoint to add courses to MongoDB
app.post("/add-courses-to-db", async (req, res) => {
  const { title, description, duration, price, tutor } = req.body;

  const newCourse = new courseModel({
    title,
    description,
    duration,
    price,
    tutor,
  });
  await newCourse.save();
  return res.status(201).json(newCourse);
});

//Endpoint 3/Route 3
//New endpoint to get a specific course from MongoDB by id
app.get("/get-course/:course_id", async (req, res) => {
  const courseId = req.params?.course_id;
  if (!courseId) {
    return res.status(404).json({
      status: "error",
      message: "Invalid course id",
    });
  }
  const course = await courseModel.findById(courseId);
  if (!course) {
    return res.status(404).json({
      status: "error",
      message: "Course not found",
    });
  }
  return res.json({
    status: "success",
    data: course,
  });
});
module.exports = app;
