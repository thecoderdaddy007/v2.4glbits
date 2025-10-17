# Global Algo IT Solutions Website

A comprehensive, fully dynamic multi-page website for Global Algo IT Solutions, a premier financial technology and IT services provider.

## Project Overview

This website showcases the company's services, expertise, and values through a modern, professional design featuring a lavender color scheme and responsive layout.

## Features

### Pages
1. **Home** - Dynamic slideshow with company overview and key statistics
2. **About** - Company story, mission, vision, values, and leadership team
3. **Services** - Detailed service offerings with visual presentations
4. **Pricing & Payment** - Transparent pricing plans and payment options
5. **Contact** - Contact form with validation, location map, and company details

### Technical Features
- Responsive design (mobile-first approach)
- Automatic image slideshow with manual controls
- Dynamic navigation with active page highlighting
- Client-side form validation
- Smooth scrolling and animations
- Touch/swipe support for slideshow
- Accessibility features (ARIA labels, semantic HTML)
- SEO-optimized structure with meta tags

## File Structure

```
project/
├── home.html                    # Homepage with slideshow
├── about.html                   # About us page
├── services.html                # Services page
├── pricing.html                 # Pricing and payment page
├── contact.html                 # Contact page with form
├── src/
│   ├── css/
│   │   └── main.css            # Main stylesheet with lavender theme
│   └── js/
│       ├── navigation.js       # Navigation and footer components
│       ├── slideshow.js        # Slideshow functionality
│       └── contact-form.js     # Form validation
└── README.md                    # This file
```

## Design Specifications

### Color Scheme
- Primary Accent: #E6E6FA (Lavender)
- Dark Lavender: #D0D0F5
- Light Lavender: #F5F5FF
- Text Dark: #1a1a2e
- Background: #fafafa

### Typography
- Font Family: Inter
- Heading Sizes: 1.5rem - 3.5rem
- Body Text: 1rem - 1.25rem
- Line Heights: 1.6 - 1.8

### Responsive Breakpoints
- Mobile: < 480px
- Tablet: < 768px
- Desktop: > 768px

## Setup and Installation

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Web server (optional, for local testing)

### Local Development

1. Clone or download the project files

2. Open with a local server:
   ```bash
   # Using Python 3
   python -m http.server 8000

   # Using PHP
   php -S localhost:8000

   # Using Node.js (http-server)
   npx http-server
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:8000/home.html
   ```

### Direct Browser Access

You can also open the HTML files directly in your browser, though some features work best with a local server.

## Usage Guide

### Navigation
- Use the top navigation menu to move between pages
- Mobile users can tap the hamburger menu icon
- Navigation automatically highlights the current page

### Homepage Slideshow
- Automatically advances every 5 seconds
- Use arrow buttons to manually navigate
- Click dots to jump to specific slides
- Keyboard: Use arrow keys for navigation
- Touch devices: Swipe left/right

### Contact Form
The contact form includes comprehensive validation:
- Name: Minimum 2 characters, letters only
- Email: Valid email format required
- Phone: Minimum 10 digits
- Service: Must select an option
- Message: Minimum 10 characters
- Privacy: Must be checked

Real-time validation provides immediate feedback as users type.

## Browser Compatibility

Tested and verified on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile Safari (iOS 13+)
- Chrome Mobile (Android 8+)

## Accessibility Features

- Semantic HTML5 structure
- ARIA labels for interactive elements
- Alt text for all images
- Keyboard navigation support
- Screen reader friendly
- High contrast text
- Focus indicators

## SEO Optimization

Each page includes:
- Unique, descriptive title tags
- Meta descriptions
- Relevant keywords
- Semantic heading hierarchy
- Optimized image loading
- Clean URL structure

## Performance Optimizations

- Optimized image loading from Pexels CDN
- Minimal CSS and JavaScript
- Efficient animations using CSS transforms
- Lazy loading for animations
- Debounced scroll events

## Customization

### Changing Colors
Edit `src/css/main.css` and modify the CSS variables in `:root`:
```css
:root {
  --lavender: #E6E6FA;
  --lavender-dark: #D0D0F5;
  --lavender-light: #F5F5FF;
  /* ... */
}
```

### Updating Content
Each HTML file contains semantic, well-structured content that can be easily modified:
- Company information
- Service descriptions
- Team members
- Pricing plans
- Contact details

### Modifying Navigation
Edit `src/js/navigation.js` to:
- Add/remove menu items
- Update footer content
- Change company information

## Deployment

### Static Hosting
The website can be deployed to any static hosting service:
- GitHub Pages
- Netlify
- Vercel
- AWS S3
- Google Cloud Storage

### Steps
1. Upload all files maintaining the directory structure
2. Set `home.html` as the index/default page
3. Ensure all relative paths remain intact

## Form Submission

The contact form currently uses client-side validation only. To implement form submission:

1. Add a backend endpoint
2. Update `src/js/contact-form.js` to POST data
3. Configure email service or database storage

Example implementation:
```javascript
fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
})
```

## Credits

### Images
- All images sourced from Pexels (royalty-free)
- Photos by various photographers

### Fonts
- Inter font family from Google Fonts

### Icons
- SVG icons (custom designed)

## Support

For technical support or questions:
- Email: info@globalalgoitsolutions.in
- Phone: +91 80 4567 8900

## License

This website is proprietary to Global Algo IT Solutions. All rights reserved.

## Version History

- v1.0.0 (2025) - Initial release
  - 5 complete pages
  - Responsive design
  - Interactive slideshow
  - Form validation
  - Lavender theme

---

Built with modern web standards for optimal performance and user experience.
