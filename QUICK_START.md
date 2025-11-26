# 🚀 Quick Start Guide - Australian Super Portal

Get up and running in 5 minutes!

---

## Prerequisites Check ✓

Before starting, verify you have:
- [ ] Node.js v16.13.0+ installed
- [ ] npm or yarn installed
- [ ] A code editor (VS Code recommended)

```bash
# Check versions
node --version
npm --version
```

---

## Step 1: Install Dependencies (2 min) ⏱️

```bash
cd /workspace
npm install
```

This installs all required packages including React, Redux, Bootstrap, and animation libraries.

---

## Step 2: Start Development Server (1 min) 🖥️

```bash
npm run serve
```

**Wait for**:
```
[webpack] Build succeeded
[spfx-serve] Server running on https://localhost:4321
```

---

## Step 3: View in Browser (30 sec) 🌐

Open: `https://localhost:4321/temp/workbench.html`

**If you see a security warning**:
- Chrome: Click "Advanced" → "Proceed to localhost"
- Firefox: Click "Advanced" → "Accept the Risk"
- Edge: Click "Advanced" → "Continue to localhost"

---

## Step 4: Add Web Part (30 sec) ➕

1. Click the **"+"** icon on the workbench
2. Search for **"Australian Super Portal"**
3. Click to add it
4. Watch the 3D animations come to life! ✨

**Notice:** All SharePoint elements (suite bar, navigation, ribbons) are automatically hidden for a full-screen SPA experience!

---

## Step 5: Explore Features (1 min) 🎮

### Landing Page (Pre-Login)
- Hero section with parallax effects
- 3D feature carousel (drag to scroll)
- Animated statistics

### Click "Login" or "Get Started"
- Username: `demo` (or any text)
- Password: `password` (or any text)
- Click "Login"

### Dashboard (Post-Login)
- **Create a Post**: Click the text area at top
- **Like Posts**: Click the heart icon ❤️
- **Comment**: Click the comment icon 💬
- **View Profile**: Check out the left sidebar
- **Trending Topics**: See what's hot on the right

---

## Common Commands 📝

```bash
# Development
npm run serve          # Start dev server
npm run build          # Build only (no bundle)

# Production
npm run bundle         # Create production build
npm run package-solution  # Create .sppkg file

# Maintenance
npm run clean          # Clean build artifacts
npm test              # Run tests (if configured)
```

---

## Project Structure at a Glance 📂

```
/workspace/
├── src/
│   ├── components/     ← React components
│   ├── store/          ← Redux state
│   ├── styles/         ← SCSS files
│   └── webparts/       ← SPFx integration
├── config/             ← SPFx config
└── package.json        ← Dependencies
```

---

## Customization Quick Tips 🎨

### Change Colors
Edit `src/styles/variables.scss`:
```scss
$primary-color: #YOUR_COLOR;
$secondary-color: #YOUR_COLOR;
```

### Change Logo
Edit `src/components/Layout/Header.tsx`:
```tsx
<div className="logo-icon">YOUR_LOGO</div>
```

### Add New Feature
1. Create component in `src/components/`
2. Add to Dashboard or Landing page
3. Create matching `.scss` file
4. Import and use!

---

## Troubleshooting 🔧

### Port Already in Use
```bash
# Kill process on port 4321
npx kill-port 4321
npm run serve
```

### Build Errors
```bash
# Clear everything and reinstall
rm -rf node_modules lib temp
npm install
npm run serve
```

### Animations Slow
Set `enableAnimations: false` in web part properties

---

## Key Features to Try 🌟

1. **3D Card Hover**: Hover over any post card
2. **Modal Animation**: Open/close login modal
3. **Carousel**: Swipe the features carousel
4. **Search Bar**: Click search (UI only, ready for backend)
5. **Profile Menu**: Click your avatar
6. **Notifications**: Click the bell icon
7. **Sidebar**: Toggle sidebar with hamburger menu
8. **Responsive**: Resize browser to see mobile/tablet layouts
9. **SPA Mode**: Notice no SharePoint elements visible!

---

## Deploy to SharePoint 🚀

When ready for production:

```bash
# 1. Build
npm run bundle

# 2. Package
npm run package-solution

# 3. Find package at:
# solution/australian-super-portal.sppkg

# 4. Upload to SharePoint App Catalog
# 5. Add to your site
# 6. Add web part to page
```

---

## Next Steps 📚

- Read **README.md** for full documentation
- Check **WIREFRAMES.md** for design details
- Follow **IMPLEMENTATION_GUIDE.md** for deployment
- Review **PROJECT_SUMMARY.md** for features

---

## Need Help? 💡

1. Check the documentation files
2. Review code comments
3. Inspect browser console for errors
4. Ensure all dependencies installed

---

## Keyboard Shortcuts ⌨️

- `Ctrl/Cmd + R` - Refresh page
- `F12` - Open DevTools
- `Esc` - Close modal
- `Tab` - Navigate elements

---

## Tips for Best Experience 💎

✅ Use Chrome or Edge for best performance
✅ Enable hardware acceleration in browser
✅ Use a modern monitor (1920x1080+)
✅ Test on mobile by resizing browser
✅ Keep DevTools open to see console

---

**You're all set!** Enjoy building with the Australian Super Portal! 🎉

For detailed documentation, see the other .md files in this workspace.

*Happy coding!* 👨‍💻👩‍💻
