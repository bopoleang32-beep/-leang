# 🚀 Deployment Guide

Complete guide for deploying the Student Attendance Management System to production.

## Pre-Deployment Checklist

- [ ] All features tested locally
- [ ] Firebase configuration completed
- [ ] Face-API models downloaded
- [ ] Security rules configured
- [ ] Environment variables set
- [ ] Build tested locally
- [ ] Performance optimized

## Build for Production

```bash
# Install dependencies
npm install

# Create production build
ccc
```

This creates an optimized build in the `build/` directory.

## Deployment Options

### Option 1: Firebase Hosting (Recommended)

**Advantages:**

- Integrated with Firebase services
- Free SSL certificate
- CDN included
- Easy rollbacks
- Custom domain support

#### Steps:

1. **Install Firebase CLI**

```bash
npm install -g firebase-tools
```

2. **Login to Firebase**

```bash
firebase login
```

3. **Initialize Firebase Hosting**

```bash
firebase init hosting
```

Select:

- Use existing project
- Public directory: `build`
- Single-page app: `Yes`
- Automatic builds: `No`

4. **Deploy**

```bash
npm run build
firebase deploy --only hosting
```

5. **Custom Domain (Optional)**

- Go to Firebase Console → Hosting
- Click "Add custom domain"
- Follow DNS configuration steps

#### Firebase Hosting Configuration

Create `firebase.json`:

```json
{
  "hosting": {
    "public": "build",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ],
    "headers": [
      {
        "source": "**/*.@(jpg|jpeg|gif|png|svg|webp)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=31536000"
          }
       oo ]
      },
      {
        "source": "**/*.@(js|css)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=31536000"
          }
        ]
      }
    ]
  }
}
```

### Option 2: Netlify

**Advantages:**

- Simple deployment from Git
- Automatic deployments
- Free tier available
- Branch previews

###1. **Push to GitHub**

# Steps:

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Deploy on Netlify**

- Go to [Netlify](https://www.netlify.com/)
- Click "New site from Git"
- Connect GitHub repository
- Configure:
  - Build command: `npm run build`
  - Publish directory: `build`

3. **Environment Variables**

- Go to Site settings → Build & deploy → Environment
- Add Firebase configuration variables

4. **Custom Domain**

- Site settings → Domain management
- Add custom domain

#### Netlify Configuration

Create `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "16"
```

### Option 3: Vercel

**Advantages:**

- Excellent performance
- Automatic deployments
- Free SSL
- Edge network

#### Steps:

1. **Install Vercel CLI**

```bash
npm install -g vercel
```

2. **Deploy**

```bash
npm run build
vercel
```

3. **Configure**

- Build command: `npm run build`
- Output directory: `build`
- Framework preset: Create React App

#### Vercel Configuration

Create `vercel.json`:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "build"
      }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

### Option 4: AWS S3 + CloudFront

**Advantages:**

- Highly scalable
- Low cost
- Full AWS integration

#### Steps:

1. **Create S3 Bucket**

- Name: your-domain.com
- Enable static website hosting
- Make bucket public

2. **Upload Build**

```bash
npm run build
aws s3 sync build/ s3://your-bucket-name
```

3. **Setup CloudFront**

- Create CloudFront distribution
- Origin: S3 bucket
- Enable HTTPS

4. **Configure Route 53** (optional)

- Create hosted zone
- Add A record → CloudFront

## Environment Variables

### Production Environment Variables

Create `.env.production`:

```
REACT_APP_FIREBASE_API_KEY=your_production_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_production_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_production_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_production_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_production_sender_id
REACT_APP_FIREBASE_APP_ID=your_production_app_id
```

## Post-Deployment

### 1. Test Production Build

- [ ] Registration works
- [ ] Login works
- [ ] Face recognition works
- [ ] Attendance marking works
- [ ] History displays correctly
- [ ] Calendar functions properly
- [ ] Admin panel accessible
- [ ] CSV export works
- [ ] Mobile responsive
- [ ] Camera access works

### 2. Performance Optimization

#### Enable Compression

Most hosting providers enable this by default.

#### Optimize Images

```bash
npm install -g sharp-cli
sharp -i input.jpg -o output.jpg -q 80
```

#### Code Splitting

Already implemented with React lazy loading.

#### Service Worker

Consider adding PWA capabilities:

```bash
npx create-react-app my-app --template cra-template-pwa
```

### 3. Security Checklist

- [ ] HTTPS enabled
- [ ] Firebase security rules configured
- [ ] API keys in environment variables
- [ ] CORS configured properly
- [ ] Input validation implemented
- [ ] XSS protection enabled
- [ ] CSRF tokens (if needed)

### 4. Monitoring

#### Firebase Analytics

Enable in Firebase Console → Analytics

#### Error Tracking

Consider adding Sentry:

```bash
npm install @sentry/react
```

```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production",
});
```

#### Performance Monitoring

Enable Firebase Performance Monitoring

### 5. Backup Strategy

#### Automated Firestore Backups

Set up in Firebase Console → Firestore → Backups

#### Regular Exports

```bash
gcloud firestore export gs://[BUCKET_NAME]
```

## Continuous Deployment

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Firebase

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2

      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: "16"

      - name: Install dependencies
        run: npm install

      - name: Build
        run: npm run build
        env:
          REACT_APP_FIREBASE_API_KEY: ${{ secrets.FIREBASE_API_KEY }}

      - name: Deploy to Firebase
        uses: w9jds/firebase-action@master
        with:
          args: deploy --only hosting
        env:
          FIREBASE_TOKEN: ${{ secrets.FIREBASE_TOKEN }}
```

## Domain Configuration

### Custom Domain Setup

1. **Purchase Domain** (GoDaddy, Namecheap, etc.)

2. **Configure DNS**

   - For Firebase:
     ```
     A    @    151.101.1.195
     A    @    151.101.65.195
     CNAME www  your-app.web.app
     ```

3. **Add to Firebase Hosting**

   - Firebase Console → Hosting → Add custom domain
   - Follow verification steps

4. **SSL Certificate**
   - Automatically provisioned by Firebase
   - Usually takes 24-48 hours

## Scaling Considerations

### Database Optimization

- Add indexes for frequently queried fields
- Implement pagination for large datasets
- Use batch operations

### Caching Strategy

- Implement Redis for session management
- Cache static assets
- Use CDN for media files

### Load Balancing

- Firebase handles this automatically
- For custom backend, use load balancers

## Troubleshooting

### Build Fails

```bash
# Clear cache
rm -rf node_modules
rm package-lock.json
npm install
npm run build
```

### Deployment Fails

- Check Firebase quota limits
- Verify authentication
- Check build size (<100MB for most platforms)

### Camera Not Working in Production

- Ensure HTTPS is enabled
- Check browser permissions
- Verify Content Security Policy

## Rollback Procedure

### Firebase Hosting

```bash
firebase hosting:rollback
```

### Netlify

- Go to Deploys tab
- Click on previous deployment
- Click "Publish deploy"

## Maintenance

### Regular Updates

```bash
npm outdated
npm update
```

### Security Patches

```bash
npm audit
npm audit fix
```

### Monitoring Logs

- Firebase Console → Functions → Logs
- Check for errors regularly

## Cost Estimation

### Firebase (Free Tier)

- Authentication: 50,000 verifications/month
- Firestore: 1GB storage, 50K reads/day
- Hosting: 10GB/month, 360MB/day

### Paid Tiers

- Blaze Plan: Pay as you go
- Estimate: $5-50/month for small to medium usage

## Support & Maintenance

- Monitor error logs daily
- Review security rules monthly
- Update dependencies quarterly
- Backup data weekly
- Test backups monthly

---

**Your app is now live! 🎉**

Remember to:

1. Test thoroughly in production
2. Monitor for errors
3. Keep dependencies updated
4. Regular backups
5. Scale as needed
