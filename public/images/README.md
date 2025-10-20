# Images Folder

Place your portfolio images in this folder.

## Recommended Images:

1. **hero-photo.jpg** - Your professional photo for the hero section (recommended size: 600x800px)
2. **project-1.jpg** - First project image (recommended size: 800x600px)
3. **project-2.jpg** - Second project image (recommended size: 800x600px)
4. **project-3.jpg** - Third project image (recommended size: 800x600px)

## Usage in React Components:

To use images in your components, import them like this:

```jsx
import heroPhoto from '/images/hero-photo.jpg'

// Then use in your JSX:
<img src={heroPhoto} alt="Your Name" />
```

Or reference them directly:

```jsx
<img src="/images/hero-photo.jpg" alt="Your Name" />
```

## Image Optimization Tips:

- Use WebP format for better compression
- Keep file sizes under 500KB for web performance
- Use descriptive filenames
- Optimize images before uploading (use tools like TinyPNG or Squoosh)
