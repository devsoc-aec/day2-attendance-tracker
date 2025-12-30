import { useState, useEffect } from 'react'

function App() {
  const [attendanceRecords, setAttendanceRecords] = useState([])
  const [students, setStudents] = useState([])
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])

  useEffect(() => {
    fetchStudents()
    fetchAttendance()
  }, [])

  const fetchStudents = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/students').then(res => res.json())
      setStudents(response.data)
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const fetchAttendance = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/attendance').then(res => res.json())
      setAttendanceRecords(response.data)
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const markAttendance = async (studentId, status) => {
    try {
      await axios.post('http://localhost:5000/api/attendance', {
        studentId,
        status,
        date: selectedDate
      })
      fetchAttendance()
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const getAttendanceForDate = (studentId) => {
    return attendanceRecords.find(r =>
      r.studentId === studentId && r.date?.startsWith(selectedDate)
    )
  }

  return (
    <div className="container">
      <h1 style={{ textAlign: 'center', margin: '20px 0' }}>📊 Attendance Tracker</h1>

      <div className="card">
        <h2>Select Date</h2>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          style={{ width: '100%' }}
        />
      </div>

      <div className="card">
        <h2>Mark Attendance - {new Date(selectedDate).toLocaleDateString()}</h2>
        {students.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666' }}>No students registered.</p>
        ) : (
          <div style={{ display: 'grid', gap: '10px' }}>
            {students.map(student => {
              const attendance = getAttendanceForDate(student.id)
              return (
                <div key={student.id} className="card" style={{ margin: 0, background: '#f8f9fa' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4 style={{ margin: '0 0 5px 0' }}>{student.name}</h4>
                      <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>ID: {student.id}</p>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button
                        onClick={() => markAttendance(student.id, 'present')}
                        style={{
                          backgroundColor: attendance?.status === 'present' ? '#28a745' : '#f8f9fa',
                          color: attendance?.status === 'present' ? 'white' : '#333'
                        }}
                      >
                        ✓ Present
                      </button>
                      <button
                        onClick={() => markAttendance(student.id, 'absent')}
                        style={{
                          backgroundColor: attendance?.status === 'absent' ? '#dc3545' : '#f8f9fa',
                          color: attendance?.status === 'absent' ? 'white' : '#333'
                        }}
                      >
                        ✗ Absent
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      <div className="card">
        <h2>Statistics</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', textAlign: 'center' }}>
          <div>
            <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>Total Students</p>
            <p style={{ margin: '5px 0 0 0', fontSize: '32px', fontWeight: 'bold', color: '#007bff' }}>
              {students.length}
            </p>
          </div>
          <div>
            <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>Present Today</p>
            <p style={{ margin: '5px 0 0 0', fontSize: '32px', fontWeight: 'bold', color: '#28a745' }}>
              {attendanceRecords.filter(r => r.date.startsWith(selectedDate) && r.status === 'present').length}
            </p>
          </div>
          <div>
            <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>Absent Today</p>
            <p style={{ margin: '5px 0 0 0', fontSize: '32px', fontWeight: 'bold', color: '#dc3545' }}>
              {attendanceRecords.filter(r => r.date.startsWith(selectedDate) && r.status === 'absent').length}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
