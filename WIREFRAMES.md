# Australian Super Portal - Wireframes & Design Documentation

## 🎨 Design Overview

### Design Philosophy
- **3D Depth**: Layered UI with depth perception using shadows, transforms, and parallax
- **Modern & Clean**: Professional interface with Australian Super branding
- **Engaging Animations**: Smooth transitions, hover effects, and micro-interactions
- **Responsive**: Mobile-first approach with breakpoints for all devices

### Color Palette
- **Primary**: #0066CC (Australian Super Blue)
- **Secondary**: #00A3E0 (Light Blue)
- **Accent**: #FFB81C (Golden Yellow)
- **Dark**: #1A1A2E (Deep Navy)
- **Light**: #F8F9FA (Off White)
- **Success**: #28A745
- **Gradient**: Linear gradients for 3D depth

---

## 📐 Wireframe Layouts

### 1. Landing Page (Pre-Login)
```
┌────────────────────────────────────────────────────────────┐
│  HEADER (3D Floating)                                      │
│  ┌────────────────────────────────────────────────────┐   │
│  │  [Australian Super Logo]    [Nav Links]   [Login] │   │
│  └────────────────────────────────────────────────────┘   │
├────────────────────────────────────────────────────────────┤
│                                                             │
│  HERO SECTION (3D Parallax)                               │
│  ┌────────────────────────────────────────────────────┐   │
│  │                                                     │   │
│  │     🎯 Welcome to Australian Super Portal          │   │
│  │                                                     │   │
│  │     Your Future, Secured                           │   │
│  │                                                     │   │
│  │     [3D Animated Graphics]                         │   │
│  │                                                     │   │
│  │     [Get Started] [Learn More]                     │   │
│  └────────────────────────────────────────────────────┘   │
│                                                             │
├────────────────────────────────────────────────────────────┤
│  FEATURES CAROUSEL (3D Card Flip)                          │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐     │
│  │ Feature │  │ Feature │  │ Feature │  │ Feature │     │
│  │   #1    │  │   #2    │  │   #3    │  │   #4    │     │
│  │  [Icon] │  │  [Icon] │  │  [Icon] │  │  [Icon] │     │
│  └─────────┘  └─────────┘  └─────────┘  └─────────┘     │
│      ◄───────────────────────────────────────►            │
├────────────────────────────────────────────────────────────┤
│  FOOTER (Glassmorphism)                                    │
│  [Links] [Social] [Contact] [© 2025 Australian Super]    │
└────────────────────────────────────────────────────────────┘
```

### 2. Login Modal (3D Pop-up)
```
        ┌─────────────────────────────┐
        │   🔐 Member Login           │
        ├─────────────────────────────┤
        │                             │
        │   Username: [_____________] │
        │                             │
        │   Password: [_____________] │
        │                             │
        │   □ Remember Me             │
        │                             │
        │   [Login Button - 3D]       │
        │                             │
        │   Forgot Password?          │
        │   Register New Account      │
        │                             │
        └─────────────────────────────┘
```

### 3. Dashboard (Post-Login - Social Media Style)
```
┌────────────────────────────────────────────────────────────┐
│  HEADER (Sticky with 3D Shadow)                            │
│  [Logo] [Search 🔍] [Notifications 🔔] [Profile Avatar]   │
└────────────────────────────────────────────────────────────┘
┌────────┬──────────────────────────────────┬───────────────┐
│        │                                  │               │
│ SIDEBAR│  MAIN FEED (Center)             │  RIGHT PANEL  │
│        │                                  │               │
│ [Home] │  ┌────────────────────────────┐ │  MY PROFILE   │
│ [News] │  │ Create Post   [📷][📹][📊]│ │  ┌─────────┐  │
│ [Docs] │  └────────────────────────────┘ │  │ [Avatar]│  │
│ [Team] │                                  │  │  Name   │  │
│ [Help] │  ┌────────────────────────────┐ │  │  Title  │  │
│        │  │ 👤 John Doe                │ │  └─────────┘  │
│        │  │ 2 hours ago          [...]  │ │               │
│ QUICK  │  ├────────────────────────────┤ │  QUICK STATS  │
│ LINKS  │  │                            │ │  ┌─────────┐  │
│        │  │ Post Content with 3D Card │ │  │ Balance │  │
│ • Bal  │  │ [Image/Video Carousel]    │ │  │ $XX,XXX │  │
│ • Cont │  │                            │ │  └─────────┘  │
│ • Perf │  ├────────────────────────────┤ │               │
│        │  │ 👍 24  💬 8  📤 Share     │ │  TRENDING     │
│        │  └────────────────────────────┘ │  • Topic 1    │
│        │                                  │  • Topic 2    │
│        │  [More Posts...]                │  • Topic 3    │
│        │                                  │               │
└────────┴──────────────────────────────────┴───────────────┘
┌────────────────────────────────────────────────────────────┐
│  FOOTER                                                     │
└────────────────────────────────────────────────────────────┘
```

### 4. Knowledge Article View (3D Card)
```
┌────────────────────────────────────────────────────────────┐
│  ← Back to Feed                                [Bookmark]  │
├────────────────────────────────────────────────────────────┤
│                                                             │
│  📰 Article Title                                          │
│  By Author Name | Date | Category                         │
│                                                             │
│  ┌───────────────────────────────────────────────────┐    │
│  │ [Featured Image - 3D Hover Effect]                │    │
│  └───────────────────────────────────────────────────┘    │
│                                                             │
│  Article Content with rich formatting...                  │
│  Paragraphs, images, videos, embedded content             │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐  │
│  │  RELATED CAROUSEL                                   │  │
│  │  [Card 1] [Card 2] [Card 3] [Card 4] →            │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                             │
│  💬 COMMENTS (3D Threaded)                                │
│  ┌─────────────────────────────────────────┐             │
│  │ User 1: Great article! [Reply]          │             │
│  │   └─ User 2: Agreed! [Reply]           │             │
│  └─────────────────────────────────────────┘             │
│                                                             │
└────────────────────────────────────────────────────────────┘
```

---

## 🎭 3D Animation Features

### 1. **Card Hover Effects**
- Lift and tilt on hover (3D transform)
- Soft shadow expansion
- Smooth color transitions

### 2. **Page Transitions**
- Fade and slide animations
- Parallax scrolling
- Staggered element loading

### 3. **Micro-interactions**
- Button press depth effect
- Like/reaction animations
- Loading skeletons

### 4. **Carousel Animations**
- 3D carousel with perspective
- Card flip transitions
- Smooth slide with momentum

### 5. **Glassmorphism**
- Frosted glass effects
- Backdrop blur
- Translucent layers

---

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (Stack layout)
- **Tablet**: 768px - 1024px (Sidebar collapse)
- **Desktop**: > 1024px (Full layout)
- **Large**: > 1440px (Wider content area)

---

## 🎯 User Flow

1. **Landing** → User sees hero with 3D animations
2. **Explore** → Browse features carousel
3. **Login** → Click login, modal appears with 3D effect
4. **Authenticate** → Credentials validated
5. **Dashboard** → Smooth transition to social feed
6. **Interact** → Create posts, like, comment, share
7. **Navigate** → Browse articles, view profiles, check stats
8. **Carousel** → View related content in 3D carousels

---

## 🔧 Technical Stack

- **Framework**: SPFx (SharePoint Framework)
- **UI Library**: React 18+
- **State Management**: Redux Toolkit
- **Styling**: Bootstrap 5 + Custom SCSS
- **Animations**: Framer Motion, React Spring, CSS3
- **3D Effects**: CSS Transform, Perspective
- **Icons**: React Icons, Font Awesome
- **Carousel**: Swiper.js with 3D effects

---

## 🎨 Component Hierarchy

```
App
├── Layout
│   ├── Header (3D sticky)
│   ├── Sidebar (collapsible)
│   ├── MainContent
│   └── Footer (glassmorphism)
├── Auth
│   ├── LoginModal (3D popup)
│   └── LoginForm
├── Landing
│   ├── HeroSection (parallax)
│   ├── FeaturesCarousel (3D)
│   └── CTASection
├── Dashboard
│   ├── Feed
│   │   ├── CreatePost
│   │   ├── PostCard (3D hover)
│   │   └── InfiniteScroll
│   ├── Profile
│   │   ├── ProfileCard
│   │   └── StatsWidget
│   └── Trending
└── Shared
    ├── Carousel3D
    ├── Card3D
    ├── Button3D
    └── LoadingSpinner
```

---

This design provides an immersive, modern experience for Australian Super members with engaging 3D visuals and smooth animations throughout the journey.
