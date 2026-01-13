# Capacitor Integration Guide

This Next.js project has been integrated with Capacitor for mobile app deployment.

## Changes Made

### 1. Configuration Files
- **capacitor.config.ts**: Updated to use `out` directory and HTTPS scheme for Android
- **next.config.js**: Added static export configuration (`output: 'export'`)
- **package.json**: Added mobile build and platform scripts

### 2. New Utility Files
- **src/utils/capacitor.ts**: Platform detection and API URL handling
- **src/utils/storage.ts**: Cross-platform storage (localStorage for web, Preferences for mobile)
- **src/utils/fullscreen.ts**: Cross-platform fullscreen API handling
- **src/utils/routing.ts**: Capacitor-aware routing utilities

### 3. Updated Files
- **global/env.js**: Now uses Capacitor-aware API URL
- **src/hooks/useTheme.js**: Updated to use cross-platform storage

## Development Commands

### Web Development
```bash
npm run dev        # Start Next.js development server
npm run build      # Build for web
npm run start      # Start production web server
```

### Mobile Development
```bash
npm run build:mobile  # Build and sync for mobile
npm run android       # Build and open Android Studio
npm run ios          # Build and open Xcode
npm run sync         # Sync web build to mobile platforms
```

## Environment Setup

Create a `.env.local` file based on `.env.example`:

```env
NEXT_PUBLIC_API_URL=http://192.168.18.51:8000
NEXT_PUBLIC_API_URL_LOCAL=http://localhost:8000
NEXT_PUBLIC_ENVIRONMENT=development
NEXT_PUBLIC_CAPACITOR=true
```

## Platform-Specific Behavior

### API Calls
- Web: Uses local API URL in development, production URL in production
- Mobile: Always uses the configured production API URL

### Storage
- Web: Uses localStorage
- Mobile: Uses Capacitor Preferences plugin

### Fullscreen API
- Web: Uses standard Fullscreen API
- Mobile: Currently logs messages (can be enhanced with native plugins)

### Routing
- Web: Uses Next.js router
- Mobile: Uses window.location for reliable navigation

## Manual Testing Required

1. **API Connectivity**: Test that API calls work from mobile app
2. **Authentication**: Verify login/logout flow on mobile
3. **Storage**: Test that theme preference and other stored data persist
4. **Navigation**: Test all app navigation on mobile
5. **Video Playback**: Test video components and fullscreen behavior
6. **Responsive Design**: Verify UI looks good on mobile screens

## Building for Production

1. Update API URLs in environment variables for production
2. Run `npm run build:mobile`
3. Open platform-specific IDEs:
   - Android: `npm run android`
   - iOS: `npm run ios`
4. Build and deploy from respective IDEs

## Notes

- Images are unoptimized for mobile compatibility
- Static export is used instead of server-side rendering
- Some browser-specific features may need mobile alternatives
- Test thoroughly on actual devices, not just emulators
