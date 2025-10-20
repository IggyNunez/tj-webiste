# Lovely Dark & Deep - Quick Start Guide

## 🚀 Quick Deployment to Firebase

### Step 1: Install Firebase CLI
```bash
npm install -g firebase-tools
```

### Step 2: Login to Firebase
```bash
firebase login
```

### Step 3: Create/Select Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing one
3. Note your Project ID

### Step 4: Update Configuration
Edit `.firebaserc` and replace `your-project-id` with your actual Firebase Project ID:
```json
{
  "projects": {
    "default": "your-actual-project-id"
  }
}
```

### Step 5: Add Your Book Cover
1. Add your book cover image as `book-cover.jpg` in this directory
2. Recommended size: 400-600px wide

### Step 6: Deploy!
```bash
firebase deploy
```

Your site will be live at: `https://your-project-id.web.app`

---

## 🎨 Customization Checklist

Before deploying, update these:

### In `index.html`:
- [ ] Buy button links (Amazon, Bookshop, Barnes & Noble)
- [ ] Social media links (Twitter, Instagram, Goodreads)
- [ ] Author contact email in footer

### In `styles.css`:
- [ ] Colors (optional - current theme matches the book cover)

### Add Your Content:
- [ ] Book cover image (`book-cover.jpg`)

---

## 📱 Test Locally First

Before deploying, test locally:

**Option 1 - Using Python:**
```bash
python -m http.server 8000
```

**Option 2 - Using Node.js:**
```bash
npx serve .
```

Then open: http://localhost:8000

---

## 🎯 Common Issues & Solutions

**Issue: Firebase command not found**
- Solution: Restart your terminal after installing Firebase CLI

**Issue: Permission denied**
- Solution: Run `firebase login` again

**Issue: Book cover not showing**
- Solution: Make sure the file is named exactly `book-cover.jpg` and is in the root directory

**Issue: "Project not found"**
- Solution: Check that the project ID in `.firebaserc` matches your Firebase project exactly

---

## 📊 After Deployment

1. **Test your site**: Visit your Firebase URL
2. **Check on mobile**: Test responsiveness
3. **Set up custom domain** (optional):
   ```bash
   firebase hosting:channel:deploy preview
   ```

4. **Monitor**: Check Firebase Console for analytics

---

## 💡 Pro Tips

1. **Custom Domain**: 
   - Go to Firebase Console → Hosting → Add custom domain
   - Follow instructions to connect your domain

2. **Performance**:
   - Compress book cover image before uploading
   - Use WebP format for better compression
   - Check load times with Google PageSpeed Insights

3. **Updates**:
   - Make changes to files
   - Run `firebase deploy` again
   - Changes go live in seconds

4. **Multiple Environments**:
   ```bash
   # Deploy to preview
   firebase hosting:channel:deploy preview
   
   # Deploy to production
   firebase deploy --only hosting
   ```

---

## 🎉 You're Done!

Your magical book website is ready to enchant readers!

Need help? Check the full README.md for detailed documentation.
