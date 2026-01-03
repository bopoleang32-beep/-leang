# 🎓 Student Attendance Management System

A comprehensive, production-ready student attendance application with **AI-powered face recognition**, built with React.js and Firebase.

![React](https://img.shields.io/badge/React-18.2.0-blue)
![Firebase](https://img.shields.io/badge/Firebase-10.7.1-orange)
![Face-API](https://img.shields.io/badge/Face--API-0.22.2-green)
![Material-UI](https://img.shields.io/badge/Material--UI-5.14.20-blue)

## ✨ Features

### 🎯 Core Features
- ✅ **Face Recognition Attendance** - AI-powered facial recognition using face-api.js
- 📊 **Real-time Dashboard** - Live attendance statistics and class schedules
- 📅 **Calendar View** - Visual calendar with attendance history
- 📈 **Analytics** - Detailed attendance reports and statistics
- 👤 **Student Profile** - Comprehensive student information management
- 🔐 **Secure Authentication** - Firebase-based user authentication
- 📱 **Responsive Design** - Mobile-friendly UI with Material Design

### 👨‍💼 Admin Features
- 📋 **Attendance Monitoring** - Track student attendance by batch and date
- 📊 **Statistics Dashboard** - Real-time attendance analytics
- 📥 **CSV Export** - Download attendance reports
- 👥 **Batch Management** - Filter and view by student batches

### 🎨 UI/UX
- Modern card-based layout
- Blue and red accent colors
- Smooth animations and transitions
- Intuitive navigation
- Professional design

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Firebase account
- Webcam for face recognition

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd student-attendance-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Download Face-API Models**

Create a `public/models` directory and download the required models:

```bash
mkdir -p public/models
```

Download these models from [face-api.js models](https://github.com/justadudewhohacks/face-api.js/tree/master/weights):
- `tiny_face_detector_model-weights_manifest.json`
- `tiny_face_detector_model-shard1`
- `face_landmark_68_model-weights_manifest.json`
- `face_landmark_68_model-shard1`
- `face_recognition_model-weights_manifest.json`
- `face_recognition_model-shard1` & `shard2`
- `face_expression_model-weights_manifest.json`
- `face_expression_model-shard1`
- `ssd_mobilenetv1_model-weights_manifest.json`
- `ssd_mobilenetv1_model-shard1` & `shard2`

4. **Configure Firebase**

Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)

Update `src/firebase/config.js` with your Firebase credentials:
```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

5. **Setup Firestore Database**

Create the following collections in Firestore:
- `users` - User profiles
- `classes` - Class schedules
- `attendance` - Attendance records

6. **Start the application**
```bash
npm start
```

The app will open at `http://localhost:3000`

## 📁 Project Structure

```
student-attendance-app/
├── public/
│   ├── models/              # Face-API models
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Layout.js        # Main layout with navigation
│   │   └── Loading.js       # Loading component
│   ├── context/
│   │   ├── AuthContext.js   # Authentication context
│   │   └── AttendanceContext.js  # Attendance management
│   ├── firebase/
│   │   └── config.js        # Firebase configuration
│   ├── pages/
│   │   ├── Dashboard.js     # Main dashboard
│   │   ├── FaceRecognition.js    # Face recognition page
│   │   ├── AttendanceHistory.js  # Attendance history
│   │   ├── Calendar.js      # Calendar view
│   │   ├── Profile.js       # User profile
│   │   ├── Login.js         # Login page
│   │   ├── Register.js      # Registration page
│   │   └── AdminDashboard.js     # Admin panel
│   ├── utils/
│   │   └── faceRecognition.js    # Face recognition service
│   ├── App.js               # Main app component
│   ├── index.js             # Entry point
│   └── index.css            # Global styles
├── package.json
└── README.md
```

## 🎯 Usage Guide

### For Students

1. **Registration**
   - Navigate to the registration page
   - Fill in your details (Name, Student ID, Batch, etc.)
   - Create an account

2. **Login**
   - Use your email and password to login
   - Access your dashboard

3. **Mark Attendance**
   - Click "Mark Attendance" from the dashboard
   - Select your class
   - Allow camera access
   - Position your face in the frame
   - Click "Mark Attendance" when face is detected

4. **View History**
   - Navigate to "Attendance History"
   - Filter by date range
   - Export reports as CSV

5. **Calendar View**
   - View monthly attendance
   - Click on dates to see details
   - Check attendance patterns

### For Administrators

1. **Login with Admin Account**
   - Use admin credentials to login

2. **Monitor Attendance**
   - View real-time attendance statistics
   - Filter by batch and date
   - Export attendance reports

3. **Manage Students**
   - View student lists
   - Monitor attendance patterns
   - Generate reports

## 🔧 Configuration

### Firebase Security Rules

Update your Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      allow read: if request.auth != null && request.auth.token.role == 'admin';
    }
    
    match /attendance/{attendanceId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    
    match /classes/{classId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.token.role == 'admin';
    }
  }
}
```

### Environment Variables (Optional)

Create `.env` file:
```
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
```

## 📊 Database Schema

### Users Collection
```javascript
{
  uid: "string",
  name: "string",
  email: "string",
  studentId: "string",
  batch: "string",
  department: "string",
  phone: "string",
  role: "student" | "admin",
  createdAt: "timestamp"
}
```

### Classes Collection
```javascript
{
  subject: "string",
  instructor: "string",
  batch: "string",
  room: "string",
  startTime: "string",
  endTime: "string",
  date: "timestamp"
}
```

### Attendance Collection
```javascript
{
  studentId: "string",
  studentName: "string",
  batch: "string",
  classId: "string",
  status: "present" | "absent" | "late",
  timestamp: "timestamp",
  date: "timestamp",
  faceDescriptor: "array"
}
```

## 🎨 Customization

### Theme Colors

Edit `src/App.js` to customize theme:
```javascript
const theme = createTheme({
  palette: {
    primary: {
      main: '#2196f3', // Change primary color
    },
    secondary: {
      main: '#f44336', // Change secondary color
    },
  },
});
```

### Batches and Departments

Edit `src/pages/Register.js`:
```javascript
const batches = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6'];
const departments = ['Computer Science', 'IT', ...];
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### Deploy to Netlify
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Deploy!

## 🔒 Security Best Practices

1. Never commit Firebase credentials
2. Use environment variables for sensitive data
3. Implement proper Firestore security rules
4. Enable Firebase Authentication security
5. Use HTTPS in production
6. Validate user inputs
7. Implement rate limiting

## 🐛 Troubleshooting

### Camera Access Issues
- Ensure HTTPS or localhost
- Check browser permissions
- Verify camera is not in use by another application

### Face Recognition Not Working
- Verify models are in `public/models`
- Check console for loading errors
- Ensure good lighting conditions
- Position face clearly in frame

### Firebase Connection Issues
- Verify Firebase configuration
- Check Firestore rules
- Ensure network connectivity

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for educational or commercial purposes.

## 📞 Support

For issues and questions:
- Create an issue on GitHub
- Email: support@example.com

## 🙏 Acknowledgments

- face-api.js for face recognition
- Material-UI for UI components
- Firebase for backend services
- React team for the amazing framework

---

**Built with ❤️ for educational institutions**
# -leang
