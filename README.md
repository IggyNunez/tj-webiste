# Lovely Dark & Deep - Book Website

An immersive, atmospheric website for "Lovely Dark & Deep" by TJ Tristan, featuring Three.js 3D effects and magical particle systems.

## Features

- **3D Particle Forest**: Atmospheric particle system with fog effects
- **Magical Floating Particles**: Golden particles that float and shimmer
- **Interactive Elements**: Mouse-tracked camera movement and book cover 3D tilt
- **Smooth Animations**: Scroll-triggered animations throughout
- **Responsive Design**: Optimized for all devices
- **Dark Fantasy Aesthetic**: Matching the book's mystical forest theme

## Technologies Used

- **Three.js (r128)**: 3D graphics and particle systems
- **Vanilla JavaScript**: Interactive elements and animations
- **CSS3**: Custom animations and responsive design
- **HTML5**: Semantic structure
- **Google Fonts**: Cinzel and Cormorant Garamond

## Firebase Deployment

### Prerequisites

1. Install Node.js and npm
2. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

### Setup Steps

1. **Login to Firebase**:
   ```bash
   firebase login
   ```

2. **Initialize Firebase Project** (if not already done):
   ```bash
   firebase init hosting
   ```
   - Select your Firebase project or create a new one
   - Set the public directory to `.` (current directory)
   - Configure as a single-page app: `No`
   - Don't overwrite existing files

3. **Update .firebaserc**:
   - Replace `your-project-id` with your actual Firebase project ID
   - You can find this in your Firebase Console

4. **Deploy to Firebase**:
   ```bash
   firebase deploy
   ```

### Quick Deploy Command

Once configured, you can deploy with:
```bash
firebase deploy --only hosting
```

## Local Development

To run locally, you'll need a local server due to CORS restrictions. You can use:

**Using Python**:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Using Node.js**:
```bash
npx serve .
```

**Using VS Code**:
- Install "Live Server" extension
- Right-click `index.html` and select "Open with Live Server"

Then open your browser to `http://localhost:8000`

## Adding Book Cover Image

Replace the placeholder with your actual book cover:
1. Name your book cover image `book-cover.jpg`
2. Place it in the root directory
3. Recommended size: 400-600px wide for optimal loading

Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`

If using a different name or format, update the `src` attribute in `index.html`:
```html
<img src="your-image-name.jpg" alt="Lovely Dark & Deep Book Cover" id="bookCover">
```

## Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --dark-teal: #0a2e3a;
    --deep-teal: #0d1f26;
    --accent-rose: #8b4f5c;
    --light-teal: #1a4d5c;
    --gold: #d4af37;
    --text-light: #e8dfd0;
    --text-white: #ffffff;
}
```

### Links
Update the buy links in `index.html`:
```html
<a href="YOUR_AMAZON_LINK" class="buy-btn amazon">
<a href="YOUR_BOOKSHOP_LINK" class="buy-btn bookshop">
<a href="YOUR_BARNES_NOBLE_LINK" class="buy-btn barnes">
```

### Social Media
Update the footer social links in `index.html`:
```html
<a href="YOUR_TWITTER">Twitter</a>
<a href="YOUR_INSTAGRAM">Instagram</a>
<a href="YOUR_GOODREADS">Goodreads</a>
```

### Three.js Effects
Adjust particle counts and effects in `script.js`:
- `createForestParticles()`: Background atmosphere (default: 2000 particles)
- `createMagicParticles()`: Golden floating particles (default: 100 particles)
- `createTrees()`: 3D tree models (default: 30 trees)

## Performance Optimization

- The site uses Three.js r128 from CDN for optimal loading
- Particle counts are optimized for performance
- Images should be compressed (use tools like TinyPNG)
- Consider using WebP format for book cover for better compression

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Optimized for mobile devices

## Troubleshooting

**White screen or no 3D effects**:
- Check browser console for errors
- Ensure Three.js CDN is accessible
- Try clearing browser cache

**Book cover not showing**:
- Verify the image filename matches exactly
- Check that the image is in the root directory
- Ensure the file extension is correct

**Slow performance**:
- Reduce particle counts in `script.js`
- Optimize/compress the book cover image
- Test on different devices

## File Structure

```
lovely-dark-deep/
├── index.html          # Main HTML file
├── styles.css          # All styling and animations
├── script.js           # Three.js and interactions
├── firebase.json       # Firebase hosting config
├── .firebaserc         # Firebase project config
├── README.md           # This file
└── book-cover.jpg      # Your book cover image
```

## License

© 2025 TJ Tristan. All rights reserved.

## Support

For issues or questions about the website, contact: [your-email@example.com]

---

**Made with Three.js, love, and a touch of magic** ✨
