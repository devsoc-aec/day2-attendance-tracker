# Attendance Tracker
Track student attendance with date-based records and statistics. Mark students as present or absent, view attendance by date, and monitor overall statistics.

---

## About the Event
This repository is a part of **OverClocked**, the second and final phase of **OverSquare**, organized by **DevSoc AEC**.
OverClocked focuses on hands-on contribution, collaboration, and improving existing projects
by fixing bugs, adding features, or enhancing developer experience.

---

## Project Overview

**Tech Stack:**
- Frontend: React (Vite)
- Backend: Node.js + Express
- Storage: In-memory (No database)

**Current features:**
- Mark attendance (present/absent) for students
- Date selection for viewing specific day's attendance
- Student list management
- Real-time attendance statistics
- Visual indicators for attendance status
- Daily attendance summary

> ⚠️ Note: This project is intentionally incomplete and may contain bugs or missing features.
Contributors are encouraged to improve and extend it.

---

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/devsoc-aec/attendance-tracker.git
cd attendance-tracker
```

### 2. Install dependencies
**Server**
```bash
cd Server
npm install
npm run dev
```

**Client**
```bash
cd Client
npm install
npm run dev
```

### 3. Access the application
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

---

## Project Structure

```
attendance-tracker/
├── Client/
│   ├── src/
│   │   ├── App.jsx          # Main React component
│   │   ├── main.jsx         # React entry point
│   │   └── index.css        # Global styles
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── Server/
│   ├── src/
│   │   └── server.js        # Express server with API routes
│   └── package.json
└── README.md
```

---

## API Endpoints

### Students
- `GET /api/students` - Get all students
- `POST /api/students` - Add a new student

### Attendance
- `GET /api/attendance` - Get all attendance records
- `POST /api/attendance` - Mark attendance for a student
  ```json
  {
    "studentId": 1,
    "status": "present",
    "date": "2025-12-30"
  }
  ```

---

## Issues to Work On
These are some proposed issues. Feel free to choose one or your own feature idea and open an issue:

### UI/UX Improvements
- [ ] Add better visual feedback for attendance marking
- [ ] Implement date range selection
- [ ] Add student profile pictures
- [ ] Create attendance calendar view
- [ ] Add dark mode support

### Features
- [ ] Export attendance reports (CSV/PDF)
- [ ] Add bulk attendance marking
- [ ] Implement attendance percentage calculation
- [ ] Add student search/filter functionality
- [ ] Create monthly/weekly attendance reports
- [ ] Add email notifications for absences
- [ ] Implement attendance history view per student

### Technical Improvements
- [ ] Add input validation for student data
- [ ] Implement error handling for API calls
- [ ] Add loading states during data fetch
- [ ] Handle edge cases (duplicate entries, invalid dates)
- [ ] Add unit tests
- [ ] Implement data persistence (database integration)
- [ ] Add authentication for teachers/admins

### Code Quality
- [ ] Refactor code structure
- [ ] Add comments and documentation
- [ ] Improve error messages
- [ ] Optimize performance
- [ ] Add TypeScript support

---

## How to Contribute
1. Fork this repository
2. Create a new branch
```bash
git checkout -b feature/new-feature-name
```
3. Make your changes
4. Commit your changes
```bash
git commit -m "Add: your feature description"
```
5. Push to your fork
```bash
git push origin feature/your-feature-name
```
6. Open a Pull Request

---

## Contribution Guidelines
- Keep code clean and readable
- Follow existing code style
- Write clear commit messages
- Test your changes before submitting
- Be respectful and collaborative
- Update documentation if needed

---

## Known Issues
- Attendance data is stored in-memory (resets on server restart)
- No validation for duplicate attendance entries
- Date filter might not work correctly with different timezones
- No authentication or authorization

---

## Future Enhancements
- Database integration for persistent storage
- User authentication (teachers, admins, students)
- Mobile responsive design improvements
- Real-time updates using WebSockets
- Advanced analytics and reporting
- Integration with school management systems

---

## Acknowledgements

Built for **OverClocked** by **DevSoc**.
Happy hacking! 💻✨
