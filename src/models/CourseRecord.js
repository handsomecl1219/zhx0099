const mongoose = require('mongoose');

const courseRecordSchema = new mongoose.Schema({
  recordId: {
    type: String,
    required: true,
    unique: true
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  teacher: {
    type: String,
    required: true
  },
  students: [{
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student'
    },
    attended: {
      type: Boolean,
      default: false
    }
  }],
  totalStudents: {
    type: Number,
    default: 0
  },
  attendanceRate: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// 计算出勤率
courseRecordSchema.pre('save', function(next) {
  this.totalStudents = this.students.length;
  const attendedCount = this.students.filter(s => s.attended).length;
  this.attendanceRate = this.totalStudents > 0 ? (attendedCount / this.totalStudents) * 100 : 0;
  this.updatedAt = Date.now();
  next();
});

const CourseRecord = mongoose.model('CourseRecord', courseRecordSchema);

module.exports = CourseRecord;