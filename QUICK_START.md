# ⚡ Quick Start Guide

Get your Student Attendance System running in 5 minutes!

## Prerequisites
- Node.js 16+ installed
- Firebase account
- Webcam

## 🚀 5-Minute Setup

### 1. Install Dependencies (1 min)
```bash
cd student-attendance-app
npm install
```

### 2. Download Face Models (1 min)
```bash
# For Mac/Linux
chmod +x scripts/download-models.sh
./scripts/download-models.sh

# For Windows
# Manually download from: https://github.com/justadudewhohacks/face-api.js/tree/master/weights
# Place in: public/models/
```

### 3. Setup Firebase (2 min)
1. Create project at https://console.firebase.google.com/
2. Enable Email/Password authentication
3. Create Firestore database
4. Copy config to `src/firebase/config.js`

### 4. Start App (1 min)
```bash
npm start
```

App opens at `http://localhost:3000` 🎉

## 📝 First Steps

1. **Register:** Create your account
2. **Login:** Sign in
3. **Dashboard:** View your dashboard
4. **Mark Attendance:** Try face recognition!

## 🎯 Demo Credentials

After registering, manually set role to "admin" in Firestore to access admin panel.

## 📚 Next Steps

- Read [README.md](README.md) for overview
- Check [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed setup
- Review [FEATURES.md](FEATURES.md) for all features
- See [DEPLOYMENT.md](DEPLOYMENT.md) for production

## 🐛 Common Issues

**Models not loading?**
→ Check `public/models/` has all files

**Camera not working?**
→ Use HTTPS or localhost

**Firebase error?**
→ Verify config in `config.js`

## 🤝 Need Help?

Check the documentation files or open an issue!

---

**Happy coding! 🚀**
