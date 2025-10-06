# 🚀 Quick Start Guide - Asset Setup

## Step 1: Add Your Images 📸

Place your images in these folders:

### `assets/images/` - Vehicle Photos
```
📁 assets/images/
   ├── before-photo.jpg          ← Original dealership photo
   ├── after-photo.jpg           ← AI-enhanced photo
   └── hero-background.jpg       ← Optional hero background
```

### `assets/logos/` - Branding
```
📁 assets/logos/
   ├── logo.svg                  ← Main logo (best quality)
   ├── logo.png                  ← PNG fallback
   ├── logo-white.svg            ← For dark backgrounds
   └── favicon.ico               ← Browser tab icon
```

### `assets/videos/` - Hero Videos
```
📁 assets/videos/
   ├── hero-video.mp4            ← Main hero background video
   └── hero-video.webm           ← (Optional) Compressed version
```

---

## Step 2: Update index.html 🔧

### Current Code (Lines 177-189 in index.html):
```html
<!-- Replace these external URLs: -->
<img id="after-image" 
     src="https://storage.googleapis.com/..." 
     alt="After AI Enhancement">

<img id="before-image" 
     src="https://storage.googleapis.com/..." 
     alt="Before AI Enhancement">
```

### New Code (Use your local images):
```html
<!-- Update to local paths: -->
<img id="after-image" 
     src="assets/images/after-photo.jpg" 
     alt="After AI Enhancement">

<img id="before-image" 
     src="assets/images/before-photo.jpg" 
     alt="Before AI Enhancement">
```

---

## Step 3: Add Your Logo (Optional) 🎨

### In the `<header>` section (Line 123 in index.html):

**Current:**
```html
<a href="#" class="text-2xl font-bold tracking-tight">
    MRicks AI Solutions
</a>
```

**With Logo:**
```html
<a href="#" class="flex items-center space-x-2">
    <img src="assets/logos/logo.svg" 
         alt="MRicks AI Solutions Logo" 
         class="h-8 w-auto">
    <span class="text-2xl font-bold tracking-tight">
        MRicks AI Solutions
    </span>
</a>
```

---

## Step 4: Add Hero Video (Optional) 🎥

See the detailed implementation guide in:
`assets/videos/hero-video-implementation.html`

Quick summary:
1. Add your video file to `assets/videos/hero-video.mp4`
2. Copy the code from the implementation guide
3. Replace the hero section in `index.html` (Lines 159-167)

---

## Step 5: Add Favicon 🔖

Add this in the `<head>` section of index.html (after Line 107):

```html
<!-- Favicon -->
<link rel="icon" type="image/x-icon" href="assets/logos/favicon.ico">
<link rel="apple-touch-icon" sizes="192x192" href="assets/logos/icon-192.png">
```

---

## 📋 Checklist

- [ ] Added before/after images to `assets/images/`
- [ ] Updated image URLs in `index.html`
- [ ] Added logo files to `assets/logos/`
- [ ] Added logo to header (optional)
- [ ] Created favicon and added to HTML (optional)
- [ ] Added hero video to `assets/videos/` (optional)
- [ ] Implemented hero video in HTML (optional)
- [ ] Tested website locally
- [ ] Optimized all images (under 500KB each)
- [ ] Ready to deploy to Netlify!

---

## 🎯 Image Optimization Tools

Before uploading, optimize your images:
- **TinyPNG**: https://tinypng.com (PNG/JPG compression)
- **Squoosh**: https://squoosh.app (Google's image optimizer)
- **CloudConvert**: https://cloudconvert.com (Format conversion)
- **Compressor.io**: https://compressor.io (Quick compression)

---

## 🚀 Deploy to Netlify

Once your assets are in place:

1. Drag and drop your entire project folder to Netlify
2. Or connect your Git repository
3. Files will automatically deploy with optimized caching

Your folder structure should look like:
```
mricks-ai-solutions-site/
├── assets/
│   ├── images/
│   ├── logos/
│   └── videos/
├── index.html
├── styles.css
└── script.js
```

---

## ❓ Questions?

Refer to the full documentation: `assets/README.md`

Contact: (804) 839-5404
