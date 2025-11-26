# Australian Super Portal - Responsive & SPA Implementation Guide

## 🎯 Overview

The Australian Super Portal is now **fully responsive** across all screen sizes and configured to work as a **true Single Page Application (SPA)** within SharePoint, hiding all SharePoint chrome elements for an immersive experience.

---

## 📱 Responsive Design Features

### Supported Screen Sizes

| Device Type | Width Range | Layout Behavior |
|-------------|-------------|-----------------|
| **Small Mobile** | 320px - 374px | Single column, minimal spacing |
| **Mobile** | 375px - 767px | Single column, touch-optimized |
| **Tablet Portrait** | 768px - 1023px | Two columns, collapsible sidebar |
| **Desktop** | 1024px - 1439px | Three columns, full sidebar |
| **Large Desktop** | 1440px - 1919px | Wider spacing, enhanced layouts |
| **Extra Large** | 1920px+ | Maximum width containers |

### Breakpoint System

```scss
// Defined in variables.scss
$breakpoint-xs: 0;        // Mobile
$breakpoint-sm: 576px;    // Small tablets
$breakpoint-md: 768px;    // Tablets
$breakpoint-lg: 992px;    // Small desktops
$breakpoint-xl: 1200px;   // Large desktops
$breakpoint-xxl: 1400px;  // Extra large
```

---

## 🚫 SharePoint Element Hiding (SPA Mode)

### What Gets Hidden

The following SharePoint elements are completely hidden:

#### Top Chrome
- ✅ Suite Bar (Office 365 black bar)
- ✅ SharePoint branding/logo
- ✅ Navigation links
- ✅ Search box
- ✅ User menu

#### Side Navigation
- ✅ Left navigation panel
- ✅ Quick Launch
- ✅ Side nav box

#### Page Elements
- ✅ Page title area
- ✅ Command bar/ribbon
- ✅ Edit controls (in view mode)
- ✅ Web part chrome

#### Modern Page Elements
- ✅ Modern page header
- ✅ App bar
- ✅ Teams top bar (when in Teams)

### Implementation

All SharePoint overrides are in: `src/styles/sharepoint-overrides.scss`

```scss
// Example: Hiding suite bar
#suiteBarDelta,
#suiteBar {
  display: none !important;
  visibility: hidden !important;
  height: 0 !important;
}
```

### Full Screen Experience

The app automatically:
1. Removes all SharePoint margins/padding
2. Sets web part container to 100vw/100vh
3. Hides scrollbars on SharePoint containers
4. Applies proper z-indexing for modals
5. Adds class `australianSuperPortalWebPart` to root

---

## 📐 Responsive Components

### Header (App Bar)

**Mobile (< 768px)**
- Height: 60px
- Search hidden
- Logo text hidden
- Compact icons
- Hamburger menu visible

**Tablet (768px - 1023px)**
- Height: 65px
- Search visible (max 400px)
- Logo text visible
- All features available

**Desktop (1024px+)**
- Height: 70px
- Full search bar
- All features with spacing
- Dropdown menus

### Sidebar Navigation

**Mobile (< 768px)**
- Hidden by default
- Slides in as overlay (280px)
- Full-screen backdrop
- Touch-optimized targets

**Tablet (768px+)**
- Width: 240px
- Toggle behavior

**Desktop (1024px+)**
- Width: 280px
- Always visible
- Push content layout

### Dashboard Layout

**Mobile (< 768px)**
```
┌─────────────┐
│   Center    │  Feed (main content)
├─────────────┤
│    Left     │  Profile cards
├─────────────┤
│    Right    │  Trending topics
└─────────────┘
```

**Tablet (768px - 1023px)**
```
┌──────┬──────────┐
│ Left │  Center  │
├──────┤          │
│ Right│          │
└──────┴──────────┘
```

**Desktop (1024px+)**
```
┌──────┬──────────┬──────┐
│ Left │  Center  │ Right│
│      │          │      │
└──────┴──────────┴──────┘
```

---

## 🎨 Mobile Optimizations

### Touch Targets

All interactive elements have **minimum 44x44px** tap targets on mobile:

```scss
button, a, [role="button"] {
  min-height: 44px;
  min-width: 44px;
}
```

### Input Handling

- Font size **16px** on inputs (prevents iOS zoom)
- Touch-friendly spacing
- Keyboard-aware layouts
- Proper viewport handling

### Performance

**Hardware Acceleration**
```scss
.accelerated {
  transform: translateZ(0);
  backface-visibility: hidden;
  perspective: 1000px;
}
```

**Reduced Animations on Mobile**
- Parallax disabled
- Animation duration reduced to 0.3s
- Complex transforms simplified

### Gesture Support

- Swipe gestures for carousels
- Pull-to-refresh ready
- Horizontal scroll for card lists
- Touch-optimized scrolling

---

## 🎯 Viewport Configuration

### Meta Tags (in index.html)

```html
<meta name="viewport" 
      content="width=device-width, 
               initial-scale=1, 
               maximum-scale=5, 
               user-scalable=yes, 
               viewport-fit=cover" />
```

### Dynamic Viewport Setting

The app dynamically sets viewport in `App.tsx`:

```typescript
React.useEffect(() => {
  const viewport = document.querySelector('meta[name="viewport"]');
  if (viewport) {
    viewport.setAttribute('content', 
      'width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes'
    );
  }
}, []);
```

---

## 🔧 Custom Hooks for Responsiveness

### useResponsive Hook

```typescript
import { useResponsive } from './hooks/useResponsive';

const MyComponent = () => {
  const { isMobile, isTablet, isDesktop, width } = useResponsive();
  
  return (
    <div>
      {isMobile && <MobileView />}
      {isTablet && <TabletView />}
      {isDesktop && <DesktopView />}
    </div>
  );
};
```

**Returns:**
- `isMobile: boolean` - < 768px
- `isTablet: boolean` - 768px - 1023px
- `isDesktop: boolean` - 1024px - 1439px
- `isLargeDesktop: boolean` - 1440px - 1919px
- `isXL: boolean` - 1920px+
- `width: number` - Current viewport width
- `height: number` - Current viewport height
- `orientation: 'portrait' | 'landscape'`

### useIsTouchDevice Hook

```typescript
import { useIsTouchDevice } from './hooks/useResponsive';

const { isTouch } = useIsTouchDevice();
// Returns true on touch devices
```

### usePrefersReducedMotion Hook

```typescript
import { usePrefersReducedMotion } from './hooks/useResponsive';

const shouldAnimate = !usePrefersReducedMotion();
```

### useViewportHeight Hook

Handles mobile address bar properly:

```typescript
import { useViewportHeight } from './hooks/useResponsive';

const vh = useViewportHeight();
// Also sets CSS variable --vh
```

---

## 🎭 Responsive Utilities

### CSS Classes

**Show/Hide by Breakpoint**
```html
<div class="show-mobile">Mobile Only</div>
<div class="show-tablet">Tablet Only</div>
<div class="show-desktop">Desktop Only</div>

<div class="hide-mobile">Hidden on Mobile</div>
<div class="hide-tablet">Hidden on Tablet</div>
<div class="hide-desktop">Hidden on Desktop</div>
```

**Responsive Spacing**
```html
<div class="spacing-mobile-sm">Small padding on mobile</div>
<div class="spacing-mobile-md">Medium padding on mobile</div>
```

**Responsive Width**
```html
<button class="full-width-mobile">Full width on mobile</button>
```

**Text Alignment**
```html
<div class="text-center-mobile">Centered on mobile</div>
```

---

## 📱 Device-Specific Features

### iPhone X+ Safe Areas

Properly handles notch and home indicator:

```scss
.safe-all {
  padding-top: env(safe-area-inset-top);
  padding-right: env(safe-area-inset-right);
  padding-bottom: env(safe-area-inset-bottom);
  padding-left: env(safe-area-inset-left);
}
```

### iOS Specific
- Bounce scroll disabled
- Input styling normalized
- Keyboard handling
- Tap highlight customized

### Android Specific
- Tap feedback optimized
- Back button handling
- Status bar theming

---

## 🎨 Responsive Typography

### Font Scaling

Fonts automatically scale based on screen size:

| Element | Mobile | Tablet | Desktop |
|---------|--------|--------|---------|
| h1 | 2.25rem | 3rem | 3.5rem |
| h2 | 1.875rem | 2.5rem | 3rem |
| h3 | 1.5rem | 2rem | 2.25rem |
| body | 1rem | 1rem | 1rem |

### Line Height

- Desktop: 1.5
- Mobile: 1.6 (easier reading)

### Word Breaking

Long words automatically break on mobile:

```scss
.word-break-mobile {
  word-wrap: break-word;
  overflow-wrap: break-word;
  hyphens: auto;
}
```

---

## 🖼️ Responsive Images

### Image Optimization

```scss
@media (max-width: 767px) {
  img {
    max-width: 100%;
    height: auto;
    image-rendering: -webkit-optimize-contrast;
  }
}
```

### Responsive Videos

```html
<div class="video-responsive-mobile">
  <iframe src="..."></iframe>
</div>
```

Creates 16:9 aspect ratio container.

---

## 📊 Responsive Tables

### Horizontal Scroll

```html
<div class="table-responsive-mobile">
  <table>...</table>
</div>
```

### Card Layout on Mobile

Tables automatically convert to card layout:

```html
<table class="table-card-mobile">
  <tbody>
    <tr>
      <td data-label="Name">John Doe</td>
      <td data-label="Balance">$125,000</td>
    </tr>
  </tbody>
</table>
```

On mobile displays as:
```
┌─────────────────┐
│ Name: John Doe  │
│ Balance: $125k  │
└─────────────────┘
```

---

## 🎯 Testing Responsive Design

### Browser DevTools

1. Open DevTools (F12)
2. Click device toolbar icon
3. Select device or custom size
4. Test all breakpoints:
   - 320px (iPhone SE)
   - 375px (iPhone 12)
   - 768px (iPad Portrait)
   - 1024px (iPad Landscape)
   - 1440px (Desktop)
   - 1920px (Large Desktop)

### Real Device Testing

Recommended test devices:
- ✅ iPhone SE (small mobile)
- ✅ iPhone 12/13 (standard mobile)
- ✅ iPad (tablet)
- ✅ Desktop (1920x1080)

### Responsive Checklist

- [ ] Navigation works on mobile
- [ ] Modals fit on screen
- [ ] Forms are usable
- [ ] Images scale properly
- [ ] Text is readable
- [ ] Touch targets are 44x44px+
- [ ] No horizontal scroll
- [ ] Animations perform well
- [ ] Safe areas respected (iPhone X+)

---

## 🔍 Debugging Responsive Issues

### Common Issues & Solutions

**Issue**: Horizontal scroll on mobile
```scss
// Solution: Add to problematic element
overflow-x: hidden;
max-width: 100vw;
```

**Issue**: Fixed elements covering content
```scss
// Solution: Add padding for fixed header
.has-fixed-header {
  padding-top: 60px; // Header height
}
```

**Issue**: Inputs zooming on iOS
```scss
// Solution: Set font-size to 16px
input {
  font-size: 16px !important;
}
```

**Issue**: Sidebar not hiding on mobile
```scss
// Solution: Check transform property
.app-sidebar {
  transform: translateX(-100%);
  &.open {
    transform: translateX(0);
  }
}
```

---

## 🚀 Performance Tips

### Mobile Performance

1. **Reduce Animations**: Disabled parallax on mobile
2. **Optimize Images**: Use appropriate sizes
3. **Lazy Loading**: Load images on demand
4. **Code Splitting**: Load components as needed
5. **Minimize Reflows**: Use transforms over layout properties

### Testing Performance

```javascript
// Check performance
window.addEventListener('load', () => {
  const perfData = window.performance.timing;
  const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
  console.log('Page load time:', pageLoadTime + 'ms');
});
```

---

## 📦 Files Reference

### Responsive Styles
- `src/styles/responsive.scss` - Main responsive styles
- `src/styles/mobile-optimizations.scss` - Mobile-specific optimizations
- `src/styles/sharepoint-overrides.scss` - SharePoint hiding styles

### Hooks
- `src/hooks/useResponsive.ts` - Responsive utility hooks

### HTML
- `public/index.html` - Viewport meta tags

### Components
All component `.scss` files include responsive styles with media queries.

---

## 🎓 Best Practices

### Mobile First Approach

Write CSS mobile-first, then enhance for larger screens:

```scss
// ✅ Good: Mobile first
.element {
  width: 100%;
  
  @media (min-width: 768px) {
    width: 50%;
  }
}

// ❌ Bad: Desktop first
.element {
  width: 50%;
  
  @media (max-width: 767px) {
    width: 100%;
  }
}
```

### Use Relative Units

```scss
// ✅ Good: Relative
padding: 1rem;
font-size: 1.5rem;

// ❌ Bad: Fixed pixels
padding: 16px;
font-size: 24px;
```

### Test on Real Devices

Emulators are good, but always test on real devices before launch.

---

## 📞 Support

For responsive design issues:
1. Check browser console for errors
2. Verify viewport meta tag
3. Test in incognito mode
4. Clear cache and reload
5. Check SharePoint overrides are loading

---

**Your app is now fully responsive and works as a true SPA! 🎉**

All SharePoint chrome elements are hidden, and the portal adapts perfectly to any screen size from 320px to 4K displays.
