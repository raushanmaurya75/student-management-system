const express = require('express');
const Student = require('../models/Student');
const { authMiddleware, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

// all student routes need a valid token
router.use(authMiddleware);

// escape special characters so the query string is safe in a RegExp
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// POST /api/students - add a student (admin only)
router.post('/', adminOnly, async (req, res) => {
  try {
    const { name, email, age, marks, city, department } = req.body;

    if (!name || !email || age == null || marks == null || !city || !department) {
      return res.status(400).json({
        message: 'All fields are required: name, email, age, marks, city, department'
      });
    }

    const student = await Student.create({ name, email, age, marks, city, department });
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /api/students - get all students
// optional query params:
//   ?city=Delhi            filter by city
//   ?department=CSE        filter by department
//   ?minMarks=80           marks greater than 80
//   ?minAge=18&maxAge=25   age range
//   ?sort=asc | desc       sort by marks
router.get('/', async (req, res) => {
  try {
    const filter = {};

    if (req.query.city) {
      filter.city = new RegExp('^' + escapeRegex(req.query.city) + '$', 'i');
    }
    if (req.query.department) {
      filter.department = new RegExp('^' + escapeRegex(req.query.department) + '$', 'i');
    }
    if (req.query.minMarks) {
      filter.marks = { $gt: Number(req.query.minMarks) };
    }
    if (req.query.minAge || req.query.maxAge) {
      filter.age = {};
      if (req.query.minAge) filter.age.$gte = Number(req.query.minAge);
      if (req.query.maxAge) filter.age.$lte = Number(req.query.maxAge);
    }

    let query = Student.find(filter);
    if (req.query.sort === 'asc') query = query.sort({ marks: 1 });
    if (req.query.sort === 'desc') query = query.sort({ marks: -1 });

    const students = await query;
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/students/:id - get one student
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (err) {
    res.status(400).json({ message: 'Invalid student id' });
  }
});

// PUT /api/students/:id - update a student (admin only)
router.put('/:id', adminOnly, async (req, res) => {
  try {
    const { name, email, age, marks, city, department } = req.body;

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { name, email, age, marks, city, department },
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/students/:id - delete a student (admin only)
router.delete('/:id', adminOnly, async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json({ message: 'Student deleted successfully' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
