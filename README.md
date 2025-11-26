# Australian Super Portal

A modern, 3D-animated knowledge management and social media portal built with SPFx, React, Redux Toolkit, and Bootstrap.

## 🎨 Features

- **3D Animations**: Stunning 3D effects and smooth animations throughout
- **Social Media Integration**: Post, like, comment, and share knowledge
- **Knowledge Management**: Access articles, resources, and community insights
- **Fully Responsive**: Perfect display on all devices (320px to 4K)
- **SPA Mode**: Hides all SharePoint elements for full-screen experience
- **Touch Optimized**: 44px+ tap targets, gesture support, mobile-first
- **Secure Authentication**: Member login with secure session management
- **Real-time Stats**: Track your balance, contributions, and performance
- **Trending Topics**: Stay updated with what's hot in the community
- **Interactive Carousels**: 3D carousels showcasing features and content
- **Safe Area Support**: iPhone X+ notch and home indicator handling
- **Reduced Motion**: Respects user accessibility preferences

## 🛠️ Tech Stack

- **Framework**: SharePoint Framework (SPFx)
- **Frontend**: React 18+ with TypeScript
- **State Management**: Redux Toolkit
- **Styling**: Bootstrap 5 + Custom SCSS with 3D effects
- **Animations**: Framer Motion, React Spring
- **Carousel**: Swiper.js with 3D effects
- **Icons**: React Icons

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run serve

# Build for production
npm run bundle

# Package solution
npm run package-solution
```

## 🚀 Getting Started

### Development

1. Clone the repository
2. Run `npm install` to install dependencies
3. Run `npm run serve` to start the development server
4. Open workbench: `https://localhost:4321/temp/workbench.html`

### Build & Deploy

```bash
# Create production build
npm run bundle

# Package the solution
npm run package-solution

# Deploy the .sppkg file from solution folder to your SharePoint App Catalog
```

## 📁 Project Structure

```
australian-super-portal/
├── config/                    # SPFx configuration files
├── src/
│   ├── components/
│   │   ├── Auth/             # Authentication components
│   │   ├── Dashboard/        # Social media feed components
│   │   ├── Landing/          # Landing page components
│   │   ├── Layout/           # Header, Footer, Sidebar
│   │   └── Shared/           # Reusable 3D components
│   ├── store/                # Redux store and slices
│   ├── styles/               # Global styles and SCSS
│   ├── webparts/             # SPFx web parts
│   ├── App.tsx               # Main application component
│   └── index.tsx             # Entry point
├── WIREFRAMES.md             # Design documentation
├── package.json              # Dependencies and scripts
└── tsconfig.json             # TypeScript configuration
```

## 🎭 Components Overview

### Layout Components
- **Header**: Sticky header with search, notifications, and profile
- **Sidebar**: Collapsible navigation with smooth animations
- **Footer**: Glassmorphism footer with links and social media

### Authentication
- **LoginModal**: 3D animated login modal with form validation

### Dashboard
- **Feed**: Social media-style feed with infinite scroll
- **PostCard**: Interactive post cards with like, comment, share
- **CreatePost**: Rich post creation with media support
- **ProfileCard**: User profile with stats and quick links
- **TrendingTopics**: Real-time trending topics sidebar

### Landing
- **HeroSection**: Parallax hero with animated statistics
- **FeaturesCarousel**: 3D carousel showcasing features

### Shared
- **Card3D**: Reusable 3D card with tilt effect
- **Button3D**: Animated 3D buttons with press effect
- **Carousel3D**: 3D carousel component (cube, cards effects)

## 🎨 Design Features

### 3D Effects
- Card hover with tilt and lift
- Button press depth effect
- Parallax scrolling
- Glassmorphism overlays
- Smooth transitions and transforms

### Animations
- Framer Motion page transitions
- Staggered element loading
- Micro-interactions on hover
- Loading skeletons
- Pulse and floating animations

### Color Palette
- Primary: #0066CC (Australian Super Blue)
- Secondary: #00A3E0 (Light Blue)
- Accent: #FFB81C (Golden Yellow)
- Dark: #1A1A2E (Deep Navy)
- Light: #F8F9FA (Off White)

## 📱 Responsive Design

### Breakpoints
- **Small Mobile**: 320px - 374px
- **Mobile**: 375px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px - 1439px
- **Large Desktop**: 1440px - 1919px
- **Extra Large**: 1920px+

### SharePoint SPA Mode
The app automatically **hides all SharePoint elements**:
- ✅ Suite bar & Office 365 header
- ✅ Navigation (top & side)
- ✅ Page title & command bar
- ✅ Web part chrome
- ✅ Edit mode UI (in view mode)

**Result**: True Single Page Application experience

See [RESPONSIVE_SPA_GUIDE.md](RESPONSIVE_SPA_GUIDE.md) for complete details.

## 🔐 Authentication

The portal includes a mock authentication system. In production, integrate with your actual authentication provider:

- Azure AD
- MSAL
- SharePoint authentication
- Custom identity provider

## 📊 State Management

Redux Toolkit slices:
- **authSlice**: User authentication and profile
- **knowledgeSlice**: Posts, articles, comments
- **userSlice**: User stats, notifications, preferences

## 🎯 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

Australian Super Development Team

## 🙏 Acknowledgments

- SharePoint Framework team
- React community
- Framer Motion
- Swiper.js
- Bootstrap team

## 📞 Support

For support, email support@australiansuper.com or visit our help center.

---

Built with ❤️ for Australian Super members
