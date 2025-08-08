const mongoose = require('mongoose');
const Student = require('../src/models/Student');
const Course = require('../src/models/Course');
const CourseRecord = require('../src/models/CourseRecord');
require('dotenv').config();

// 连接到数据库
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(async () => {
  console.log('数据库连接成功');

  try {
    // 1. 更新Student模型 - 移除remainingHours字段
    await Student.collection.updateMany({}, { $unset: { remainingHours: 1 } });
    console.log('已移除Student集合中的remainingHours字段');

    // 2. 更新CourseRecord模型 - 移除attendanceRate字段
    await CourseRecord.collection.updateMany({}, { $unset: { attendanceRate: 1 } });
    console.log('已移除CourseRecord集合中的attendanceRate字段');

    // 3. 为常用字段添加索引
    // 跳过创建studentId和courseId索引，因为已存在唯一索引
    await CourseRecord.collection.createIndex({ date: 1 });
    console.log('已添加必要的索引');

    console.log('数据库结构更新完成');
  } catch (error) {
    console.error('更新过程中出错:', error);
  } finally {
    mongoose.disconnect();
    console.log('数据库连接已关闭');
  }
})
.catch(error => {
  console.error('数据库连接失败:', error);
});