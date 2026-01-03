# 📋 Detailed Setup Guide

## Step-by-Step Installation

### 1. System Requirements

Before you begin, ensure you have:
- **Node.js** 16.0 or higher ([Download](https://nodejs.org/))
- **npm** 7.0 or higher (comes with Node.js)
- **Git** ([Download](https://git-scm.com/))
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- A webcam for face recognition features

### 2. Clone the Repository

```bash
git clone <your-repository-url>
cd student-attendance-app
```

### 3. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React and React Router
- Material-UI components
- Firebase SDK
- face-api.js
- react-calendar

### 4. Download Face-API Models

**IMPORTANT:** The application requires face recognition models to work.

#### Option A: Manual Download

1. Create the models directory:
```bash
mkdir -p public/models
```

2. Download models from [face-api.js GitHub](https://github.com/justadudewhohacks/face-api.js/tree/master/weights)

Required files:
- `tiny_face_detector_model-weights_manifest.json`
- `tiny_face_detector_model-shard1`
- `face_landmark_68_model-weights_manifest.json`
- `face_landmark_68_model-shard1`
- `face_recognition_model-weights_manifest.json`
- `face_recognition_model-shard1`
- `face_recognition_model-shard2`
- `face_expression_model-weights_manifest.json`
- `face_expression_model-shard1`
- `ssd_mobilenetv1_model-weights_manifest.json`
- `ssd_mobilenetv1_model-shard1`
- `ssd_mobilenetv1_model-shard2`

3. Place all downloaded files in `public/models/`

#### Option B: Automated Script (Linux/Mac)

```bash
chmod +x scripts/download-models.sh
./scripts/download-models.sh
```

### 5. Firebase Setup

#### 5.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name: `student-attendance-system`
4. Enable Google Analytics (optional)
5. Create project

#### 5.2 Enable Authentication

1. In Firebase Console, go to **Authentication**
2. Click "Get Started"
3. Enable "Email/Password" sign-in method
4. Click "Save"

#### 5.3 Create Firestore Database

1. Go to **Firestore Database**
2. Click "Create Database"
3. Select "Start in test mode" (we'll add security rules later)
4. Choose your database location
5. Click "Enable"

#### 5.4 Get Firebase Configuration

1. Go to **Project Settings** (gear icon)
2. Scroll to "Your apps"
3. Click the web icon `</>`
4. Register app with name: `Student Attendance App`
5. Copy the Firebase configuration object

#### 5.5 Configure the App

Open `src/firebase/config.js` and replace with your credentials:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 6. Setup Firestore Security Rules

In Firebase Console, go to **Firestore Database** → **Rules** and paste:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      allow read: if request.auth != null && 
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Attendance collection
    match /attendance/{attendanceId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && 
                       request.resource.data.studentId == 
                       get(/databases/$(database)/documents/users/$(request.auth.uid)).data.studentId;
      allow update, delete: if request.auth != null && 
                               get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Classes collection
    match /classes/{classId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
                      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

Click **Publish**

### 7. Create Sample Data

#### 7.1 Create Admin User

1. Start the app: `npm start`
2. Go to Register page
3. Create an account
4. Go to Firebase Console → **Firestore Database**
5. Find the user document in `users` collection
6. Edit the document and add field: `role: "admin"`

#### 7.2 Add Sample Classes

In Firestore Console, create `classes` collection with sample documents:

```javascript
{
  subject: "Mathematics",
  instructor: "Dr. Smith",
  batch: "M1",
  room: "Room 101",
  startTime: "09:00",
  endTime: "10:30",
  date: Timestamp (today's date)
}
```

### 8. Run the Application

```bash
npm start
```

The app will open at `http://localhost:3000`

### 9. First Login

Use the credentials you created during registration:
- Email: your-email@example.com
- Password: your-password

## Testing Face Recognition

1. Login to the app
2. Navigate to "Mark Attendance"
3. Allow camera access when prompted
4. Select a class from the list
5. Click "Start Camera"
6. Position your face in the frame
7. Wait for face detection (green indicator)
8. Click "Mark Attendance"

## Common Setup Issues

### Issue: "Failed to load models"
**Solution:** Ensure all face-api models are in `public/models/` directory

### Issue: "Camera not working"
**Solution:** 
- Use HTTPS or localhost
- Check browser permissions
- Ensure no other app is using the camera

### Issue: "Firebase configuration error"
**Solution:** Double-check your Firebase credentials in `config.js`

### Issue: "Permission denied" in Firestore
**Solution:** Review and update Firestore security rules

## Development Tips

### Enable Hot Reload
Hot reload is enabled by default with `npm start`

### View Console Logs
Press F12 in browser to open Developer Tools

### Test Different Users
Use incognito mode to test with different accounts

### Reset Database
In Firebase Console, you can delete collections to start fresh

## Production Deployment

### Build Production Version
```bash
npm run build
```

### Deploy to Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
# Select build directory: build
# Configure as single-page app: Yes
firebase deploy
```

### Deploy to Netlify
1. Push code to GitHub
2. Connect repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`
5. Deploy

## Environment Variables (Optional)

Create `.env` file in root:
```
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

Update `src/firebase/config.js`:
```javascript
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  // ... etc
};
```

## Next Steps

1. ✅ Complete the setup
2. ✅ Create admin account
3. ✅ Add sample classes
4. ✅ Test face recognition
5. 📚 Read the main README for usage instructions
6. 🎨 Customize theme and branding
7. 🚀 Deploy to production

## Need Help?

- Check the main README.md
- Review Firebase documentation
- Check browser console for errors
- Open an issue on GitHub

---

**Setup complete! You're ready to use the Student Attendance System 🎉**
