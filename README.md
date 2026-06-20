# Nouran Waheeb — Portfolio Website

Premium, responsive portfolio for a Software Engineering student and Flutter Mobile Developer.

## Quick Start

Open `index.html` in a browser, or serve locally:

```bash
npx serve .
```

Then visit `http://localhost:3000`.

## Project Structure

```
Portfolio/
├── index.html          # Main page (all 10 sections)
├── css/
│   ├── styles.css      # Core styles & responsive layout
│   └── animations.css  # Scroll animations & effects
├── js/
│   └── main.js         # Interactions, modals, carousel
└── assets/
    ├── images/         # Profile, certificates, projects
    └── cv/             # Place your CV PDF here
```

## Customize

### Replace placeholder images

| File | Purpose |
|------|---------|
| `assets/images/profile.svg` | Your professional photo |
| `assets/images/cert-*.svg` | AWS & CIB certificate previews |
| `assets/images/metro-app-*.svg` | Project screenshots |
| `assets/images/testimonial-*.svg` | Testimonial avatars |

Use `.jpg` or `.png` and update paths in `index.html` and `js/main.js`.

### CV download

Add your resume as `assets/cv/Nouran_Waheeb_CV.pdf`.

### Google Drive certificate links

In `index.html`, replace `PLACEHOLDER_*` in certificate View links:

```html
<a href="https://drive.google.com/file/d/YOUR_FILE_ID/view" ...>
```

### Add a new project

1. Add screenshots to `assets/images/`
2. Add an entry in `PROJECTS` in `js/main.js`
3. Copy a `.project-card` block in the Projects section of `index.html`

### Edit testimonials

Update text and names directly in the Testimonials section of `index.html`.

## Features

- Sticky navigation with active section highlighting
- Scroll progress indicator & back-to-top button
- Loading animation & typing hero text
- Glassmorphism UI with blended color palette
- Animated timelines, counters, and skill bars
- Certification gallery with hover previews
- Project modal with screenshot gallery
- Service cards with Learn More modals
- Testimonial carousel (auto-advance + manual controls)
- Contact form (opens email client)
- Mobile-first responsive design
- SEO meta tags & accessibility support

## Deploy

Static hosting works on GitHub Pages, Netlify, Vercel, or Cloudflare Pages. Upload the entire folder or connect the repo.

## License

Personal portfolio — © Nouran Waheeb
