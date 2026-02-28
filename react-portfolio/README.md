# Jabez F - Portfolio Website

A modern, dark-themed portfolio website built with React, showcasing full-stack development and UI/UX design work.

## 🚀 Features

- **Modern React Architecture**: Built with Create React App and React Router
- **Responsive Design**: Fully responsive across mobile, tablet, and desktop
- **Dark Theme**: Professional dark UI with blue accent colors
- **Smooth Animations**: Scroll-triggered animations and transitions
- **SEO Optimized**: Meta tags and semantic HTML for better search visibility
- **Component-Based**: Reusable, maintainable component structure
- **Performance**: Optimized loading and rendering

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

## 🛠️ Installation

1. **Clone or download this repository**

2. **Navigate to the project directory**
   ```bash
   cd react-portfolio
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```
   or if you use yarn:
   ```bash
   yarn install
   ```

## 🏃 Running the Application

### Development Mode

Start the development server with hot-reload:

```bash
npm start
```

The application will open automatically in your browser at `http://localhost:3000`

### Production Build

Create an optimized production build:

```bash
npm run build
```

This creates a `build` folder with optimized static files ready for deployment.

### Testing

Run tests (if configured):

```bash
npm test
```

## 📁 Project Structure

```
react-portfolio/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/         # React components
│   │   ├── Navbar.jsx      # Navigation bar
│   │   ├── Hero.jsx        # Hero section
│   │   ├── About.jsx       # About section
│   │   ├── Skills.jsx      # Skills section
│   │   ├── Projects.jsx    # Projects showcase
│   │   ├── CaseStudies.jsx # UX case studies
│   │   ├── Certifications.jsx # Certifications
│   │   ├── Contact.jsx     # Contact section
│   │   ├── Footer.jsx      # Footer
│   │   └── *.css           # Component styles
│   ├── App.jsx             # Main app component
│   ├── App.css             # App-level styles
│   ├── index.js            # Entry point
│   └── index.css           # Global styles
├── package.json            # Dependencies
└── README.md              # This file
```

## 🚀 Deployment

### Netlify (Recommended)

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Install Netlify CLI** (if not already installed)
   ```bash
   npm install -g netlify-cli
   ```

3. **Deploy to Netlify**
   ```bash
   netlify deploy --prod --dir=build
   ```

   Or drag and drop the `build` folder to [Netlify Drop](https://app.netlify.com/drop)

### Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

### GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json**
   ```json
   "homepage": "https://yourusername.github.io/your-repo-name",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

## 🎨 Customization

### Changing Content

1. **Personal Information**: Edit text in component files
2. **Colors**: Modify CSS variables in `src/index.css`
3. **Projects**: Update data in `src/components/Projects.jsx`
4. **Skills**: Update data in `src/components/Skills.jsx`

### Adding Resume

Replace the alert in `Navbar.jsx` and `Hero.jsx`:

```javascript
// Replace this:
alert('Resume download will be available soon!');

// With this:
window.open('/resume.pdf', '_blank');
```

Then add your `resume.pdf` file to the `public` folder.

### Color Scheme

Edit CSS variables in `src/index.css`:

```css
:root {
  --accent-blue: #3b82f6;      /* Primary accent color */
  --accent-blue-light: #60a5fa; /* Light accent color */
  --bg-primary: #0a0a0f;        /* Background color */
}
```

## 📦 Dependencies

- **react**: ^18.2.0
- **react-dom**: ^18.2.0
- **react-router-dom**: ^6.20.0
- **react-scripts**: 5.0.1

## 🐛 Troubleshooting

### Port Already in Use

If port 3000 is already in use:
```bash
# On Windows
set PORT=3001 && npm start

# On Mac/Linux
PORT=3001 npm start
```

### Build Errors

Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Module Not Found

Ensure all dependencies are installed:
```bash
npm install
```

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Jabez F**
- Email: jbjabezfelix@gmail.com
- Phone: +91-8148048825

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## ⭐ Show Your Support

If you like this project, please give it a ⭐!

---

Built with ❤️ using React
