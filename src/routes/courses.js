const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

// 获取所有课程
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 获取单个课程
router.get('/:id', getCourse, (req, res) => {
  res.json(res.course);
});

// 创建新课程
router.post('/', async (req, res) => {
  const course = new Course({
    courseId: req.body.courseId,
    name: req.body.name,
    type: req.body.type,
    description: req.body.description,
    duration: req.body.duration
  });

  try {
    const newCourse = await course.save();
    res.status(201).json(newCourse);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 更新课程信息
router.patch('/:id', getCourse, async (req, res) => {
  if (req.body.name != null) {
    res.course.name = req.body.name;
  }
  if (req.body.type != null) {
    res.course.type = req.body.type;
  }
  if (req.body.description != null) {
    res.course.description = req.body.description;
  }
  if (req.body.duration != null) {
    res.course.duration = req.body.duration;
  }

  try {
    const updatedCourse = await res.course.save();
    res.json(updatedCourse);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 删除课程
router.delete('/:id', getCourse, async (req, res) => {
  try {
    await res.course.remove();
    res.json({ message: 'Course deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 中间件：获取单个课程
async function getCourse(req, res, next) {
  let course;
  try {
    course = await Course.findById(req.params.id);
    if (course == null) {
      return res.status(404).json({ message: 'Cannot find course' });
    }
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }

  res.course = course;
  next();
}

module.exports = router;