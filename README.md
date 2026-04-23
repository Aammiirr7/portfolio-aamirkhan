# Aamir Khan - Portfolio Website

A modern, professional portfolio website built with **SAP UI5** showcasing the professional profile, skills, projects, and achievements of Aamir Khan - Software Engineer (STAR Scholar) at SAP Labs.

![SAP UI5](https://img.shields.io/badge/SAP%20UI5-1.120.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 🌟 Features

- **Modern Design**: Clean, minimal, and visually appealing UI
- **Responsive**: Fully responsive design for desktop, tablet, and mobile
- **SAP UI5**: Built following SAP UI5 best practices and standards
- **Smooth Animations**: Hover effects, smooth scrolling, and section transitions
- **Modular Architecture**: Fragment-based component structure for reusability

## 📋 Sections

1. **Hero Section** - Landing section with name, title, tagline, and CTAs
2. **About Me** - Professional summary and core expertise highlights
3. **Technical Skills** - Categorized skills with progress indicators
4. **Projects** - Featured work with technologies and impact
5. **Work Experience** - Professional journey with key contributions
6. **Education** - Academic background
7. **Achievements & Certifications** - Recognition and credentials
8. **Contact** - Contact information and message form

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/aamirkhan/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:8080
```

### Alternative: Using UI5 CLI

```bash
npm run start-noflp
```

## 📁 Project Structure

```
portfolio/
├── webapp/
│   ├── controller/
│   │   ├── App.controller.js
│   │   └── Main.controller.js
│   ├── css/
│   │   └── style.css
│   ├── i18n/
│   │   └── i18n.properties
│   ├── model/
│   │   └── portfolioData.json
│   ├── view/
│   │   ├── fragments/
│   │   │   ├── HeroSection.fragment.xml
│   │   │   ├── AboutSection.fragment.xml
│   │   │   ├── SkillsSection.fragment.xml
│   │   │   ├── ProjectsSection.fragment.xml
│   │   │   ├── ExperienceSection.fragment.xml
│   │   │   ├── EducationSection.fragment.xml
│   │   │   ├── AchievementsSection.fragment.xml
│   │   │   └── ContactSection.fragment.xml
│   │   ├── App.view.xml
│   │   └── Main.view.xml
│   ├── Component.js
│   ├── index.html
│   └── manifest.json
├── package.json
├── ui5.yaml
└── README.md
```

## 🎨 Design Highlights

- **Color Palette**: Professional blue gradient theme with SAP-inspired colors
- **Typography**: Clean, readable fonts with proper hierarchy
- **Cards**: Elevated cards with hover effects for skills, projects, and education
- **Icons**: SAP UI5 icon library for consistent iconography
- **Animations**: Subtle animations for enhanced user experience

## 📊 Data Source

All portfolio data is extracted from the resume and stored in `webapp/model/portfolioData.json`, including:

- Profile information (name, title, contact)
- Skills (Programming, ML/DS, Visualization, Tools)
- Work experience with key achievements
- Education details
- Projects with technologies and impact
- Certifications and achievements

## 🛠️ Technologies Used

- **SAP UI5** - Enterprise-grade UI framework
- **OpenUI5** - Open-source version of SAP UI5
- **XML Views** - Declarative UI definition
- **JSON Models** - Data binding
- **CSS3** - Custom styling with CSS variables
- **JavaScript ES5+** - Controller logic

## 📱 Responsive Breakpoints

- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px

## 🔧 Customization

To customize the portfolio for your own use:

1. Update `webapp/model/portfolioData.json` with your information
2. Modify `webapp/css/style.css` to change colors and styles
3. Update `webapp/i18n/i18n.properties` for text changes

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Aamir Khan**
- Email: aamir.khan01@sap.com
- Phone: +91 7389001231
- Location: Bengaluru, India

---

Built with ❤️ using SAP UI5