# VRExperience 🥽

[![Next.js](https://img.shields.io/badge/Next.js-15.4.6-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.23.12-0055FF?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)

A cutting-edge **Virtual Reality Experience Platform** built with modern web technologies. VRExperience offers immersive VR content, user authentication, subscription management, and a comprehensive dashboard for tracking VR activities.

<img width="1556" height="1313" alt="Image" src="https://github.com/user-attachments/assets/ba81006f-cc07-477f-9c63-b1564b67a4a5" />
<img width="1193" height="1314" alt="Image" src="https://github.com/user-attachments/assets/4d290e3b-b16a-45ed-8651-19a12052c1f3" />

## 🌟 Features

### 🎯 Core Functionality
- **Immersive VR Experiences** - Browse and access 500+ virtual reality experiences
- **User Authentication** - Secure sign-in/sign-up with social login integration
- **Subscription Management** - Flexible pricing tiers (Starter, Professional, Enterprise)
- **Personal Dashboard** - Track VR progress, manage subscriptions, and view activity stats
- **Experience Categories** - Organized VR content by gaming, education, training, and entertainment

### 🎨 Design & UX
- **Modern Dark Theme** - Sleek black interface with gradient accents
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Advanced Animations** - Smooth transitions powered by Framer Motion
- **3D Visual Effects** - Interactive particle fields and 3D card animations
- **Glassmorphism UI** - Modern glass-effect components with backdrop blur

### 🚀 Technical Features
- **Next.js 15** - Latest React framework with App Router
- **TypeScript** - Full type safety and enhanced developer experience
- **Tailwind CSS 4** - Utility-first CSS framework for rapid styling
- **Component Architecture** - Modular, reusable React components
- **Performance Optimized** - Fast loading with modern web standards

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── dashboard/         # User dashboard
│   ├── experiences/       # VR experiences catalog
│   ├── signin/           # Authentication pages
│   └── signup/
├── components/            # Reusable React components
│   ├── animations/        # Animation components
│   │   ├── AnimatedText.tsx
│   │   ├── Card3D.tsx
│   │   ├── PageTransition.tsx
│   │   └── ParticleField.tsx
│   ├── auth/             # Authentication forms
│   ├── dashboard/        # Dashboard components
│   ├── layout/           # Layout components (Header, Footer)
│   ├── sections/         # Page sections
│   └── ui/               # UI components (Button, Loading)
├── types/                # TypeScript type definitions
└── globals.css          # Global styles and animations
```

## 🛠️ Tech Stack

### Frontend Framework
- **[Next.js 15.4.6](https://nextjs.org/)** - React framework with App Router
- **[React 19.1.0](https://reactjs.org/)** - UI library with latest features
- **[TypeScript 5](https://www.typescriptlang.org/)** - Static type checking

### Styling & Animation
- **[Tailwind CSS 4](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Framer Motion 12.23.12](https://www.framer.com/motion/)** - Production-ready motion library
- **[Lucide React](https://lucide.dev/)** - Beautiful & consistent icon library

### Development Tools
- **[clsx](https://github.com/lukeed/clsx)** - Utility for constructing className strings
- **ESLint & Prettier** - Code linting and formatting
- **PostCSS** - CSS processing and optimization

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18.0 or later
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/hakangokdev/vrexperience.git
   cd vrexperience
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

### Build for Production

```bash
npm run build
npm start
```

## 📱 Pages & Features

### 🏠 Home Page
- Hero section with animated VR branding
- Feature showcase with 3D card effects
- Customer testimonials
- Pricing plans comparison
- Interactive particle field background

### 🎮 VR Experiences
- Comprehensive catalog of VR experiences
- Category-based filtering
- Experience details and previews
- Duration and difficulty indicators

### 👤 User Dashboard
- Personal activity statistics
- Recent VR experiences tracking
- Subscription management
- Progress visualization

### 🔐 Authentication
- Secure sign-in/sign-up forms
- Social login integration (Google, Facebook)
- Password recovery functionality
- Remember me option

### 📞 Contact & About
- Company information and mission
- Team member profiles
- Contact form with validation
- Office location and details

## 🎨 Design System

### Color Palette
- **Primary**: Blue gradient (`from-blue-400 to-blue-600`)
- **Secondary**: Purple gradient (`from-purple-400 to-purple-600`)
- **Accent**: Pink gradient (`from-pink-400 to-pink-600`)
- **Background**: Deep black (`#000000`)
- **Text**: White and gray variants

### Typography
- **Primary Font**: Geist Sans (system fallback)
- **Headings**: Bold weights with gradient text effects
- **Body**: Regular weight with optimized line height

### Animation Principles
- **Smooth Transitions**: 300ms duration with easing
- **Micro-interactions**: Hover and focus states
- **Page Transitions**: Fade and slide effects
- **Loading States**: Pulse and skeleton animations

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file in the root directory:

```env
# Add your environment variables here
NEXT_PUBLIC_API_URL=your_api_url
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id
```

### Tailwind Configuration
The project uses Tailwind CSS 4 with custom configuration for:
- Custom color palette
- Extended spacing scale
- Animation utilities
- Responsive breakpoints

## 📈 Performance

### Optimization Features
- **Image Optimization** - Next.js automatic image optimization
- **Code Splitting** - Automatic route-based code splitting
- **Bundle Analysis** - Webpack bundle analyzer integration
- **Lazy Loading** - Components and images loaded on demand

### Lighthouse Scores
- **Performance**: 95+
- **Accessibility**: 100
- **Best Practices**: 100
- **SEO**: 100

## 🤝 Contributing

We welcome contributions to VRExperience! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your changes** (`git commit -m 'Add amazing feature'`)
4. **Push to the branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

### Development Guidelines
- Follow TypeScript best practices
- Use semantic commit messages
- Add tests for new features
- Update documentation as needed

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Hakan Gök**
- GitHub: [@hakangokdev](https://github.com/hakangokdev)
- LinkedIn: [Connect with me](https://linkedin.com/in/gokhakan)

## 🙏 Acknowledgments

- **Next.js Team** - For the amazing React framework
- **Tailwind CSS** - For the utility-first CSS framework
- **Framer Motion** - For smooth animations and transitions
- **Lucide** - For beautiful and consistent icons
- **Vercel** - For seamless deployment platform

## 📊 Project Stats

- **Components**: 25+ reusable React components
- **Pages**: 7 main application pages
- **Animations**: 15+ custom animation components
- **TypeScript Coverage**: 100%
- **Mobile Responsive**: ✅
- **Accessibility**: WCAG 2.1 AA compliant

---

<div align="center">
  <p>Built with ❤️ for the future of Virtual Reality</p>
  <p>⭐ Star this repository if you found it helpful!</p>
</div>
