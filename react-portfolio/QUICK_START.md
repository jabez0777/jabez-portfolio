# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run Development Server
```bash
npm start
```

Your portfolio will open at `http://localhost:3000` 🎉

### Step 3: Build for Production
```bash
npm run build
```

---

## 📝 Quick Customization

### Change Your Information

**Personal Details** → Edit these files:
- `src/components/Hero.jsx` - Your name and tagline
- `src/components/About.jsx` - Your bio
- `src/components/Contact.jsx` - Email and phone

**Projects** → `src/components/Projects.jsx`

**Skills** → `src/components/Skills.jsx`

**Colors** → `src/index.css` (CSS variables at top)

### Add Your Resume

1. Place `resume.pdf` in the `public/` folder
2. In `src/components/Navbar.jsx`, replace:
   ```javascript
   alert('Resume download will be available soon!');
   ```
   with:
   ```javascript
   window.open('/resume.pdf', '_blank');
   ```

---

## 🌐 Deploy to Netlify (Free)

1. Build your project: `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag and drop the `build` folder
4. Done! You'll get a live URL instantly ✨

---

## 💡 Common Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start development server |
| `npm run build` | Create production build |
| `npm test` | Run tests |
| `npm install` | Install dependencies |

---

## ❓ Need Help?

**Port already in use?**
```bash
PORT=3001 npm start
```

**Build errors?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Still stuck?**
Check the full [README.md](README.md) for detailed instructions.

---

Happy coding! 🎨✨
