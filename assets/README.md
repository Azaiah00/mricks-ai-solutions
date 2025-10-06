# MRicks AI Solutions - Asset Organization Guide

This folder contains all media assets for the website. Follow this guide to organize your files properly.

---

## 📁 Folder Structure

```
assets/
├── images/          # Product images, before/after photos, backgrounds
├── logos/           # Company logos and branding elements  
├── videos/          # Hero videos and promotional content
└── README.md        # This file
```

---

## 🖼️ Images Folder (`assets/images/`)

**Purpose**: Store all vehicle photos, before/after transformation examples, and background images.

### Recommended Files:
- `before-photo.jpg` - Original dealership photo (for slider)
- `after-photo.jpg` - AI-enhanced photo (for slider)
- `hero-background.jpg` - Optional custom hero section background
- `vehicle-*.jpg` - Additional vehicle showcase images

### Image Specifications:
- **Format**: JPG or WebP for photos, PNG for graphics with transparency
- **Resolution**: 1920x1080px or higher for hero/slider images
- **File Size**: Optimize to under 500KB for fast loading
- **Naming**: Use descriptive lowercase names with hyphens (e.g., `luxury-sedan-showroom.jpg`)

---

## 🎨 Logos Folder (`assets/logos/`)

**Purpose**: Store company branding assets like logos and icons.

### Recommended Files:
- `logo.svg` - Main company logo (vector format preferred)
- `logo.png` - PNG version for broader compatibility (transparent background)
- `logo-white.svg` - White version for dark backgrounds
- `favicon.ico` - Browser tab icon (16x16, 32x32, 48x48px)
- `icon-192.png` - Mobile home screen icon
- `icon-512.png` - High-res mobile icon

### Logo Specifications:
- **Format**: SVG preferred (scalable), with PNG fallbacks
- **Size**: Transparent background, minimum 500px width
- **Colors**: Match brand colors (Royal Blue #4169E1 and Dark #1a1a1a)

---

## 🎥 Videos Folder (`assets/videos/`)

**Purpose**: Store hero section videos and promotional content.

### Recommended Files:
- `hero-video.mp4` - Main hero background video
- `hero-video.webm` - WebM format for better compression
- `demo-transformation.mp4` - Quick demo/transformation video
- `testimonial-*.mp4` - Customer testimonial videos

### Video Specifications:
- **Format**: MP4 (H.264) for compatibility, WebM for optimization
- **Resolution**: 1920x1080px (Full HD) or 1280x720px (HD)
- **Duration**: 10-30 seconds for hero videos (looping)
- **File Size**: Optimize to under 5MB for hero videos
- **Settings**: 
  - No audio for background videos
  - 30fps frame rate
  - Muted and autoplay enabled in HTML

---

## 🚀 Implementation Notes

### Current Setup:
The website currently uses placeholder images from external URLs:
- Before image: External Google Cloud Storage link
- After image: External Google Cloud Storage link

### To Use Local Assets:
1. Place your images in the appropriate folders
2. Update `index.html` to reference local paths:
   ```html
   <!-- Change from external URL to: -->
   <img src="assets/images/before-photo.jpg" alt="...">
   <img src="assets/images/after-photo.jpg" alt="...">
   ```

### Adding a Hero Video:
To add a background video to the hero section, add this code in `index.html`:
```html
<section class="hero-bg text-white text-center py-20 md:py-32 relative overflow-hidden">
    <!-- Background Video -->
    <video autoplay muted loop playsinline class="absolute inset-0 w-full h-full object-cover opacity-30">
        <source src="assets/videos/hero-video.mp4" type="video/mp4">
        <source src="assets/videos/hero-video.webm" type="video/webm">
    </video>
    
    <!-- Content (existing hero content goes here) -->
    <div class="container mx-auto px-6 relative z-10">
        ...
    </div>
</section>
```

---

## 📋 File Naming Best Practices

✅ **Good Examples:**
- `luxury-sedan-after.jpg`
- `dealership-logo-white.svg`
- `hero-background-video.mp4`
- `before-transformation-001.jpg`

❌ **Avoid:**
- `IMG_1234.jpg` (not descriptive)
- `My Photo.png` (spaces in filename)
- `LOGO.PNG` (all caps)
- `final_FINAL_v3.jpg` (poor version control)

---

## 🔧 Image Optimization Tips

1. **Compress Images**: Use tools like TinyPNG, ImageOptim, or Squoosh.app
2. **Use WebP Format**: Modern format with better compression (fallback to JPG/PNG)
3. **Lazy Loading**: Images load only when needed (already implemented in HTML)
4. **Responsive Images**: Provide multiple sizes for different screen sizes
5. **Alt Text**: Always include descriptive alt attributes (already implemented)

---

## 📞 Need Help?

If you need assistance with asset preparation or optimization:
- Email: support@mricksaisolutions.com
- Phone: (804) 839-5404

---

**Last Updated**: October 2025
