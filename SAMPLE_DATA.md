# Sample Data for Testing

## Sample Users

### Admin User
```javascript
{
  uid: "auto-generated",
  name: "Admin User",
  email: "admin@example.com",
  password: "admin123", // Use during registration
  studentId: "ADMIN001",
  batch: "ADMIN",
  department: "Administration",
  role: "admin",
  phone: "+1234567890"
}
```

### Student Users
```javascript
// Student 1
{
  uid: "auto-generated",
  name: "John Doe",
  email: "john@example.com",
  password: "student123",
  studentId: "STU001",
  batch: "M1",
  department: "Computer Science",
  role: "student",
  phone: "+1234567891"
}

// Student 2
{
  uid: "auto-generated",
  name: "Jane Smith",
  email: "jane@example.com",
  password: "student123",
  studentId: "STU002",
  batch: "M1",
  department: "Computer Science",
  role: "student",
  phone: "+1234567892"
}

// Student 3
{
  uid: "auto-generated",
  name: "Mike Johnson",
  email: "mike@example.com",
  password: "student123",
  studentId: "STU003",
  batch: "M2",
  department: "Information Technology",
  role: "student",
  phone: "+1234567893"
}
```

## Sample Classes

```javascript
// Monday - Mathematics
{
  subject: "Mathematics",
  instructor: "Dr. Robert Smith",
  batch: "M1",
  room: "Room 101",
  startTime: "09:00",
  endTime: "10:30",
  date: new Date("2025-01-06T09:00:00") // Monday
}

// Monday - Physics
{
  subject: "Physics",
  instructor: "Prof. Sarah Johnson",
  batch: "M1",
  room: "Room 102",
  startTime: "11:00",
  endTime: "12:30",
  date: new Date("2025-01-06T11:00:00")
}

// Tuesday - Programming
{
  subject: "Programming Fundamentals",
  instructor: "Dr. Michael Brown",
  batch: "M1",
  room: "Lab 201",
  startTime: "09:00",
  endTime: "11:00",
  date: new Date("2025-01-07T09:00:00") // Tuesday
}

// Wednesday - Database
{
  subject: "Database Management",
  instructor: "Prof. Emily Davis",
  batch: "M2",
  room: "Lab 202",
  startTime: "14:00",
  endTime: "16:00",
  date: new Date("2025-01-08T14:00:00") // Wednesday
}

// Thursday - Web Development
{
  subject: "Web Development",
  instructor: "Dr. David Wilson",
  batch: "M1",
  room: "Lab 203",
  startTime: "10:00",
  endTime: "12:00",
  date: new Date("2025-01-09T10:00:00") // Thursday
}

// Friday - Data Structures
{
  subject: "Data Structures",
  instructor: "Prof. Lisa Anderson",
  batch: "M2",
  room: "Room 103",
  startTime: "09:00",
  endTime: "10:30",
  date: new Date("2025-01-10T09:00:00") // Friday
}
```

## Sample Attendance Records

```javascript
// Present
{
  studentId: "STU001",
  studentName: "John Doe",
  batch: "M1",
  classId: "class-id-here",
  status: "present",
  timestamp: new Date("2025-01-06T09:05:00"),
  date: new Date("2025-01-06"),
  faceDescriptor: [] // Array of numbers from face recognition
}

// Late
{
  studentId: "STU002",
  studentName: "Jane Smith",
  batch: "M1",
  classId: "class-id-here",
  status: "late",
  timestamp: new Date("2025-01-06T09:15:00"),
  date: new Date("2025-01-06"),
  faceDescriptor: []
}

// Absent
{
  studentId: "STU003",
  studentName: "Mike Johnson",
  batch: "M2",
  classId: "class-id-here",
  status: "absent",
  timestamp: new Date("2025-01-06T09:00:00"),
  date: new Date("2025-01-06"),
  faceDescriptor: null
}
```

## How to Add Sample Data

### Method 1: Through the App

1. **Register Users:**
   - Open the app
   - Go to Registration page
   - Create accounts using the sample data above

2. **Create Admin:**
   - After registering, go to Firebase Console
   - Navigate to Firestore Database
   - Find the user document
   - Add field: `role: "admin"`

3. **Add Classes (Admin Only):**
   - Login as admin
   - Use Firestore Console to add class documents
   - Or create an admin interface (future feature)

### Method 2: Firebase Console

1. **Go to Firestore Database**
2. **Create Collections:**
   - `users`
   - `classes`
   - `attendance`

3. **Add Documents:**
   - Click "Add Document"
   - Use Auto-ID or custom ID
   - Add fields manually

### Method 3: Import Script (Advanced)

Create a script `scripts/import-sample-data.js`:

```javascript
const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

// Add sample classes
const classes = [ /* your sample classes */ ];

async function importData() {
  for (const classData of classes) {
    await db.collection('classes').add(classData);
  }
  console.log('Sample data imported!');
}

importData();
```

Run: `node scripts/import-sample-data.js`

## Testing Workflow

1. **Login as Student (john@example.com / student123)**
2. **View Dashboard** - See today's classes
3. **Mark Attendance** - Use face recognition
4. **View History** - Check attendance records
5. **View Calendar** - See monthly view

6. **Login as Admin (admin@example.com / admin123)**
7. **View Admin Dashboard** - See all students
8. **Filter by Batch** - Check specific batch
9. **Export CSV** - Download reports

## Tips

- Use different dates for testing calendar view
- Create attendance records with different statuses
- Test with multiple batches
- Try different time ranges for history filtering

## Demo Credentials Summary

| Role | Email | Password | Student ID | Batch |
|------|-------|----------|------------|-------|
| Admin | admin@example.com | admin123 | ADMIN001 | ADMIN |
| Student | john@example.com | student123 | STU001 | M1 |
| Student | jane@example.com | student123 | STU002 | M1 |
| Student | mike@example.com | student123 | STU003 | M2 |
