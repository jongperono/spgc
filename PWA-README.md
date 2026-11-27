# PWA Setup Documentation

## Overview
South Pacific Golf Club (SPGC) is now configured as a Progressive Web App (PWA), allowing users to install it on their devices and use it offline.

## Files Created

### Configuration Files
- **`/public/manifest.json`** - PWA manifest file with app metadata
- **`/public/sw.js`** - Service Worker for offline caching
- **`/public/offline.html`** - Offline fallback page

### Icons
- **`/public/icons/`** - PWA icons in multiple sizes (72x72 to 512x512)
  - icon-72x72.png
  - icon-96x96.png
  - icon-128x128.png
  - icon-144x144.png
  - icon-152x152.png
  - icon-192x192.png
  - icon-384x384.png
  - icon-512x512.png

### Components
- **`/app/components/PWAInstaller.tsx`** - Install prompt component

### Scripts
- **`/scripts/generate-icons.js`** - Generate SVG icons
- **`/scripts/convert-icons-to-png.js`** - Create PNG placeholders

## Features

### 1. **Installable**
Users can install the app on their devices:
- Chrome/Edge: "Add to Home Screen" or "Install App"
- Safari iOS: "Add to Home Screen"
- The PWAInstaller component shows a custom install prompt

### 2. **Offline Support**
- Service Worker caches pages and assets
- Users can browse cached pages offline
- Shows offline.html when network is unavailable

### 3. **Mobile-Optimized**
- Responsive design for all screen sizes
- Touch-friendly navigation
- Mobile-first approach

### 4. **App-Like Experience**
- Standalone display mode (no browser UI)
- Custom splash screen
- Theme color matching brand (#166534)

## PWA Manifest Configuration

```json
{
  "name": "South Pacific Golf Club",
  "short_name": "SPGC",
  "theme_color": "#166534",
  "background_color": "#ffffff",
  "display": "standalone",
  "orientation": "portrait-primary"
}
```

## Service Worker Caching Strategy

The service worker uses a **Cache-First** strategy:
1. Check cache for requested resource
2. Return cached version if available
3. Fetch from network if not in cache
4. Cache network response for future use

### Cached Resources
- Home page (/)
- About page (/about)
- Contact page (/contact)
- Login page (/login)
- Manifest file

## Installation Testing

### Desktop (Chrome/Edge)
1. Open the app in browser
2. Look for install icon in address bar
3. Or use the custom install prompt
4. Click "Install"

### Mobile (Android)
1. Open in Chrome/Edge
2. Tap menu (⋮)
3. Select "Add to Home Screen"
4. Or use the custom install prompt

### Mobile (iOS Safari)
1. Open in Safari
2. Tap Share button
3. Select "Add to Home Screen"
4. Tap "Add"

## Development Commands

### Generate Icons
```bash
node scripts/generate-icons.js
```

### Create PNG Placeholders
```bash
node scripts/convert-icons-to-png.js
```

## Production Considerations

### 1. **Replace Icon Placeholders**
The current PNG icons are placeholders. For production:
- Use the generated SVG icons as templates
- Convert to high-quality PNG using:
  - Photoshop/GIMP
  - Online tools: https://convertio.co/svg-png/
  - Sharp library (Node.js)

### 2. **HTTPS Required**
PWAs require HTTPS in production:
- Service Workers only work over HTTPS
- localhost is exempt for development

### 3. **Service Worker Updates**
When updating the service worker:
- Change `CACHE_NAME` version
- Old caches are automatically cleaned up
- Users get updates on next visit

### 4. **Testing**
Test PWA features using:
- Chrome DevTools > Application > Service Workers
- Chrome DevTools > Application > Manifest
- Lighthouse audit for PWA score

## Browser Support

- ✅ Chrome (Desktop & Mobile)
- ✅ Edge (Desktop & Mobile)
- ✅ Firefox (Limited support)
- ✅ Safari iOS (Add to Home Screen only)
- ✅ Samsung Internet

## Troubleshooting

### Service Worker Not Registering
- Ensure you're on HTTPS or localhost
- Check browser console for errors
- Clear browser cache and reload

### Install Prompt Not Showing
- Some browsers don't show prompts on first visit
- User must engage with site first
- iOS Safari requires manual Add to Home Screen

### Icons Not Displaying
- Verify manifest.json is accessible
- Check icon file paths are correct
- Ensure PNG files are valid images

## Resources

- [MDN PWA Guide](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [Google PWA Checklist](https://web.dev/pwa-checklist/)
- [Web.dev PWA Training](https://web.dev/learn/pwa/)

## Next Steps

1. Replace placeholder icons with branded PNG icons
2. Add more pages to service worker cache
3. Test on various devices and browsers
4. Run Lighthouse audit
5. Configure push notifications (optional)
6. Add background sync (optional)
