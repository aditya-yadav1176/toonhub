# TOONHUB — 3D Art Figurines Showcase 🎨

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Deploy-GitHub_Pages-222222?logo=github&logoColor=white" alt="GitHub Pages" />
  <img src="https://img.shields.io/badge/License-MIT-green" alt="MIT License" />
</p>

An interactive, stunning 3D art figurine showcase built with **React 19**, **TypeScript**, **Vite 8**, and **Tailwind CSS v4**. Featuring smooth 3D depth-of-field carousel animations, dynamic background theme color adaptation, keyboard arrow controls, touch swipe gestures, and a responsive glassmorphic design.

---

## 🔗 Live Demo

> **[View Live Demo on GitHub Pages](https://your-username.github.io/your-repo-name/)**  
> *(Replace `your-username` and `your-repo-name` with your GitHub username and repository name after deployment)*

---

## ✨ Key Features

- **🖼️ Interactive 3D Figurine Carousel**: Fluid depth-of-field transitions with active center scaling, side blur styling, and layered Z-indexes.
- **🎨 Dynamic Theme Transitions**: The background color automatically morphs with smooth cubic-bezier easing to match each figurine's curated color palette.
- **⌨️ Keyboard & Swipe Navigation**:
  - **Desktop**: Navigate figurines using the <kbd>←</kbd> **Left Arrow** and <kbd>→</kbd> **Right Arrow** keys, or click the custom interactive navigation buttons.
  - **Mobile**: Full touch swipe navigation support for an intuitive native app feel.
- **⚡ Ultra-Fast & Lightweight**: Zero runtime overhead, powered by Vite 8 and Tailwind CSS v4's modern CSS-first `@theme` engine.
- **📱 Responsive Mobile-First Layout**: Dynamically optimized for mobile and desktop screens using efficient media query listeners (`window.matchMedia`).
- **🔮 Subtle Visual Aesthetics**: Uses SVG fractal noise overlays and high-impact modern Google Fonts (**Anton** and **Inter**).

---

## 🛠️ Technology Stack

| Technology | Purpose |
| :--- | :--- |
| **[React 19](https://react.dev/)** | Core UI library & functional component architecture |
| **[TypeScript](https://www.typescriptlang.org/)** | Type safety & developer ergonomics |
| **[Vite 8](https://vite.dev/)** | High-performance bundler & dev server |
| **[Tailwind CSS v4](https://tailwindcss.com/)** | CSS-first utility styling & design tokens |
| **[Lucide React](https://lucide.dev/)** | Crisp SVG icons |
| **[Oxlint](https://oxc.rs/)** | Ultra-fast TypeScript & React linter |

---

## 🚀 Getting Started (Local Development)

### Prerequisites
- **Node.js** v18+ or higher
- **npm** (comes with Node.js)

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your browser to inspect the application.

### 3. Lint & Build for Production
```bash
# Check code quality and formatting with Oxlint
npm run lint

# Generate optimized production build in ./dist
npm run build
```

---

## 🌐 Deploying to GitHub Pages

This project is pre-configured for seamless deployment to **GitHub Pages**. Relative paths (`base: './'`) and an automated deployment workflow (`.github/workflows/deploy.yml`) are included out of the box.

### Method 1: Automatic Deployment via GitHub Actions (Recommended ⭐)

1. **Push your code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/your-username/your-repo-name.git
   git push -u origin main
   ```
2. Open your GitHub repository in your browser and navigate to **Settings** > **Pages**.
3. Under **Build and deployment** > **Source**, select **GitHub Actions**.
4. That's it! Every time you push to the `main` branch, GitHub Actions will automatically build and publish your site. Your site will be live at:  
   `https://your-username.github.io/your-repo-name/`

---

### Method 2: Manual Deploy via `gh-pages` Package (Alternative)

If you prefer deploying manually from your terminal:

1. **Install `gh-pages` as a development dependency**:
   ```bash
   npm install -D gh-pages
   ```
2. **Add the deploy script** to your `package.json` under `"scripts"`:
   ```json
   "scripts": {
     "dev": "vite",
     "build": "tsc -b && vite build",
     "lint": "oxlint",
     "preview": "vite preview",
     "deploy": "gh-pages -d dist"
   }
   ```
3. **Build and Deploy**:
   ```bash
   npm run build
   npm run deploy
   ```
4. In your repository on GitHub, go to **Settings** > **Pages** and set the **Branch** to `gh-pages` (root `/`).

---

## 📁 Project Structure

```text
toonhub/
├── .github/
│   └── workflows/
│       └── deploy.yml       # Automated GitHub Pages CI/CD workflow
├── public/
│   └── favicon.svg          # Project favicon
├── src/
│   ├── App.tsx              # Main 3D figurine carousel application & logic
│   ├── index.css            # Tailwind v4 imports, @theme tokens & keyframe animations
│   └── main.tsx             # Application root entry point
├── index.html               # HTML entry point with Google Fonts & SEO metadata
├── package.json             # Dependencies & project scripts
├── tsconfig.json            # TypeScript configuration
└── vite.config.ts           # Vite config (configured with base: './' for GitHub Pages)
```

---

## 🎨 Customizing Figurines & Themes

To add or modify figurines, update the `IMAGES` array in [`src/App.tsx`](file:///d:/Antigravity/toonhub/src/App.tsx#L6-L11):

```tsx
const IMAGES = [
  {
    src: 'https://your-image-url.png', // URL to figurine PNG
    bg: '#F4845F',                     // Hex color for background adaptation
    alt: 'Toonhub Figurine 1'          // Accessible alt text
  },
  // Add more figurines here...
];
```

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
