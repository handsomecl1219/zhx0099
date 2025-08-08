const express = require('express');
const router = express.Router();
const CourseRecord = require('../models/CourseRecord');

// 获取所有课程记录
router.get('/', async (req, res) => {
  try {
    const courseRecords = await CourseRecord.find().populate('course').populate('students.student');
    res.json(courseRecords);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 获取单个课程记录
router.get('/:id', getCourseRecord, (req, res) => {
  res.json(res.courseRecord);
});

// 创建新课程记录
router.post('/', async (req, res) => {
  const courseRecord = new CourseRecord({
    recordId: req.body.recordId,
    course: req.body.course,
    date: req.body.date,
    teacher: req.body.teacher,
    students: req.body.students
  });

  try {
    const newCourseRecord = await courseRecord.save();
    res.status(201).json(newCourseRecord);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 更新课程记录
router.patch('/:id', getCourseRecord, async (req, res) => {
  if (req.body.course != null) {
    res.courseRecord.course = req.body.course;
  }
  if (req.body.date != null) {
    res.courseRecord.date = req.body.date;
  }
  if (req.body.teacher != null) {
    res.courseRecord.teacher = req.body.teacher;
  }
  if (req.body.students != null) {
    res.courseRecord.students = req.body.students;
  }

  try {
    const updatedCourseRecord = await res.courseRecord.save();
    res.json(updatedCourseRecord);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 删除课程记录
router.delete('/:id', getCourseRecord, async (req, res) => {
  try {
    await res.courseRecord.remove();
    res.json({ message: 'Course record deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 中间件：获取单个课程记录
async function getCourseRecord(req, res, next) {
  let courseRecord;
  try {
    courseRecord = await CourseRecord.findById(req.params.id).populate('course').populate('students.student');
    if (courseRecord == null) {
      return res.status(404).json({ message: 'Cannot find course record' });
    }
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }

  res.courseRecord = courseRecord;
  next();
}

module.exports = router;