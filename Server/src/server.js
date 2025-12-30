import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 5000

// Middleware
app.use(cors())
app.use(express.json())

// In-memory storage
let attendanceRecords = []
let students = []

// Routes
app.get('/api/data', (req, res) => {
  res.json([])
})

app.get('/api/attendance', (req, res) => {
  res.json(attendanceRecords)
})

app.post('/api/attendance', (req, res) => {
  const record = { id: Date.now(), ...req.body, date: new Date().toISOString() }
  attendanceRecords.push(record)
  res.json(record)
})

app.get('/api/students', (req, res) => {
  res.json(students)
})

app.post('/api/students', (req, res) => {
  const student = { id: Date.now(), ...req.body }
  students.push(student)
  res.json(student)
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
