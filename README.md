# 🚀 DevOps Engineer Portfolio

A modern, responsive portfolio website showcasing DevOps engineering expertise with interactive features and PDF generation capabilities.

![Portfolio Preview](https://img.shields.io/badge/Status-Live-brightgreen)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![Responsive](https://img.shields.io/badge/Mobile-Responsive-green)
![PDF Export](https://img.shields.io/badge/PDF-Export-orange)

## ✨ Features

### 🎨 **Modern Design**
- **Professional UI/UX** with smooth animations
- **Dark/Light mode toggle** for user preference
- **Gradient backgrounds** and modern styling
- **Responsive design** for all devices
- **Interactive hover effects** and animations

### 📱 **Mobile-First Responsive**
- **Perfect mobile experience** with optimized layouts
- **Touch-friendly** buttons and navigation
- **Adaptive typography** for different screen sizes
- **Mobile-optimized** photo display

### 🔧 **Interactive Components**
- **Fixed navigation bar** with smooth scrolling
- **Floating profile photo** with animations
- **Collapsible job descriptions** in experience section
- **Skill progress bars** with animations
- **Interactive project cards** with hover effects

### 📄 **PDF Generation**
- **One-click CV/Resume export** to PDF
- **High-quality output** with professional formatting
- **Multi-page support** with automatic pagination
- **Clean PDF layout** (removes decorative elements)
- **Auto-download** with proper filename

### 🎯 **Content Sections**
- **Hero Section** with professional photo and introduction
- **About Me** with skills visualization and contact info
- **Work Experience** with detailed job descriptions (collapsible)
- **Featured Projects** with company icons and details
- **Education** with academic background
- **Contact Information** with clickable actions

## 🛠️ Tech Stack

- **Frontend**: React 18.2.0
- **Styling**: Inline CSS with responsive design
- **Fonts**: Google Fonts (Inter)
- **PDF Generation**: html2canvas + jsPDF
- **Build Tool**: Create React App
- **Package Manager**: npm

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (version 14.0.0 or higher)
- **npm** (version 6.0.0 or higher)
- **Git** for version control

### Check Your Versions
```bash
node --version
npm --version
git --version
```

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd portofolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Add Your Profile Photo
```bash
# Place your profile photo in the public directory
cp "/path/to/your/photo.jpg" ./public/profile-photo.jpeg
```

### 4. Start Development Server
```bash
npm run dev
```

The application will start at `http://localhost:3000`

## 📂 Project Structure

```
portofolio/
├── public/
│   ├── index.html          # Main HTML template
│   ├── profile-photo.jpeg  # Your profile image
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── About.js        # About section with skills
│   │   ├── Contact.js      # Contact section with CTA
│   │   ├── Education.js    # Education background
│   │   ├── Experience.js   # Work experience (collapsible)
│   │   ├── Hero.js         # Main hero section
│   │   ├── Navbar.js       # Fixed navigation
│   │   └── Projects.js     # Project showcase
│   ├── data/
│   │   └── cv.json         # Your CV data
│   ├── App.js              # Main application component
│   └── index.js            # React entry point
├── package.json
└── README.md
```

## ⚙️ Configuration

### 1. Update Your Information
Edit `src/data/cv.json` with your personal information:

```json
{
  "name": "Your Name",
  "location": "Your Location",
  "linkedin": "@your-linkedin",
  "phone": "+your-phone",
  "email": "your@email.com",
  "summary": "Your professional summary...",
  "experiences": [
    {
      "title": "Your Job Title",
      "company": "Company Name",
      "period": "Start Date – End Date",
      "details": [
        "Job responsibility 1",
        "Job responsibility 2"
      ],
      "tools": ["Tool1", "Tool2", "Tool3"]
    }
  ],
  "education": [
    {
      "school": "University Name",
      "degree": "Your Degree",
      "period": "Start Date – End Date"
    }
  ],
  "projects": [
    {
      "name": "Project Name",
      "period": "Project Period",
      "role": "Your Role",
      "scope": "Project Description"
    }
  ]
}
```

### 2. Customize Theme Colors
Edit the theme object in `src/App.js`:

```javascript
const theme = {
  bg: darkMode ? "#0f0f23" : "#ffffff",
  text: darkMode ? "#e2e8f0" : "#2d3748",
  accent: "#667eea", // Change this to your preferred color
  secondary: darkMode ? "#1a202c" : "#f7fafc",
  border: darkMode ? "#2d3748" : "#e2e8f0"
};
```

### 3. Update Skills
Modify the skills array in `src/components/About.js`:

```javascript
const skills = [
  { name: "Your Skill", level: 95, icon: "🚀" },
  // Add more skills...
];
```

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints at:
- **Mobile**: ≤ 768px
- **Tablet**: 769px - 1024px  
- **Desktop**: ≥ 1025px

### Mobile Optimizations
- Single column layouts
- Stacked navigation (brand + theme toggle only)
- Touch-friendly button sizes
- Optimized photo dimensions
- Collapsible experience details

## 🎨 Customization Guide

### Adding New Sections
1. Create a new component in `src/components/`
2. Import and add to `src/App.js`
3. Add navigation link in `src/components/Navbar.js`

### Changing Animations
Animations are defined in `public/index.html`:
- `@keyframes float` - Floating effect
- `@keyframes pulse` - Pulsing dots
- `@keyframes fadeInUp` - Slide-up animation

### Updating Project Icons
Icons are generated in `src/components/Projects.js`:
```javascript
const getProjectIcon = (name) => {
  if (name.toLowerCase().includes('your-keyword')) return '🎯';
  return '🚀'; // default icon
};
```

## 📄 PDF Generation

The PDF generation feature uses `html2canvas` and `jsPDF` to create professional CVs.

### How It Works
1. **Capture**: Takes a screenshot of the entire page
2. **Process**: Removes decorative elements for clean output  
3. **Generate**: Creates multi-page PDF with A4 formatting
4. **Download**: Auto-saves as "YourName_CV_Resume.pdf"

### PDF Customization
Modify the PDF generation function in `src/components/Hero.js`:

```javascript
// PDF options
const options = {
  scale: 2,           // Higher = better quality
  useCORS: true,
  allowTaint: true,
  backgroundColor: '#ffffff'
};

// PDF format
const pdf = new jsPDF({
  orientation: 'portrait',
  unit: 'mm',
  format: 'a4'
});
```

## 🚀 Deployment

### Option 1: Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Option 2: Netlify
```bash
# Build for production
npm run build

# Deploy the build folder to Netlify
```

### Option 3: GitHub Pages
```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"predeploy": "npm run build",
"deploy": "gh-pages -d build"

# Deploy
npm run deploy
```

## 🔧 Available Scripts

```bash
npm start          # Start development server
npm run dev        # Start development server (alias)
npm run build      # Build for production
npm test           # Run tests
npm run eject      # Eject from Create React App
```

## 📚 Dependencies

### Main Dependencies
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "html2canvas": "^1.4.1",
  "jspdf": "^2.5.1"
}
```

### Dev Dependencies
```json
{
  "react-scripts": "5.0.1",
  "@testing-library/react": "^13.4.0"
}
```

## 🐛 Troubleshooting

### Common Issues

#### 1. **PDF Generation Not Working**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### 2. **Profile Photo Not Loading**
- Ensure image is in `public/` directory
- Check filename matches `profile-photo.jpeg`
- Verify image format is supported (JPEG, PNG)

#### 3. **Mobile Layout Issues**
- Clear browser cache
- Check responsive CSS classes are applied
- Test in different browsers

#### 4. **Build Errors**
```bash
# Fix dependency issues
npm audit fix

# Update React Scripts
npm update react-scripts
```

## 🎯 Performance Tips

### Optimization Strategies
1. **Image Optimization**: Compress profile photo (recommended: ≤ 500KB)
2. **Lazy Loading**: Components load as needed
3. **Code Splitting**: Automatic with Create React App
4. **Caching**: Static assets cached by default

### Production Build
```bash
npm run build
```
Creates optimized production build in `build/` directory.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Create React App** for the boilerplate
- **Inter Font** by Google Fonts
- **html2canvas** for PDF screenshot capability
- **jsPDF** for PDF generation
- **Modern portfolio design** inspiration from contemporary web design

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Search existing [GitHub Issues](issues)
3. Create a new issue with detailed description

---

**Made with ❤️ for DevOps Engineers**

*Last updated: August 2025*
