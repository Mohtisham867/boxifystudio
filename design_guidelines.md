# Design Guidelines for Custom Packaging Website

## Design Approach
**Reference-Based Design**: Draw inspiration from customdesignsboxes.com while creating a modern, premium conversion-focused experience.

## Visual Identity

**Color Palette**
- Primary: Blues (professional trust)
- Secondary: Whites and subtle grays
- Accent: Use for CTAs and interactive elements
- High-contrast combinations for accessibility (4.5:1 normal text, 3:1 large text)

**Typography Hierarchy**
- Hero Headlines: Bold, impactful (48-64px desktop, 32-40px mobile)
- Section Headers: Strong presence (32-48px desktop, 24-32px mobile)
- Body Text: Clean readability (16-18px)
- CTA Buttons: Medium weight, clear hierarchy
- Use Google Fonts via CDN (limit to 2 font families)

**Spacing System**
- Tailwind units: Primarily use 2, 4, 8, 12, 16, 20, 24, 32
- Section padding: py-16 to py-24 (desktop), py-8 to py-12 (mobile)
- Component spacing: Consistent gaps using gap-4, gap-8
- Container: max-w-7xl for main content areas

## Layout Structure

**Header (Sticky)**
- Logo left, navigation center, "Get a Quote" CTA right
- Height: h-16 to h-20
- Mega menu on hover: Multi-column grid with category thumbnails
- Promo bar above header: Thin strip (h-8 to h-10) with trust badge icons

**Hero Section**
- Height: 80vh minimum on desktop
- Two-column layout (desktop): Left (60%) - Headline/subheadline/CTAs, Right (40%) - 3D box viewer
- Mobile: Stack vertically with 3D viewer below text
- Dual CTAs: Primary "Get a Quote" + Secondary "Explore Products"
- 3D box: Interactive rotating display using React Three Fiber, subtle animations

**Categories Grid**
- 8 categories in responsive grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Card design: Image-dominant with overlay on hover
- Hover effects: Scale (1.05), shadow elevation, info overlay fade-in
- Each card: Aspect ratio 4:3 or 1:1

**Portfolio Slider**
- Minimum 8 project cards
- Auto-scroll with manual navigation arrows
- Card layout: Large image with project title and brief description overlay
- Integrated testimonial cards interspersed every 3-4 projects

**Process Roadmap**
- 4-step horizontal timeline (desktop), vertical stack (mobile)
- Each step: Icon (top), Title, Description, Timeline estimate
- Connect steps with visual line/arrow
- Icons from Heroicons or Font Awesome

**Quote Request Form**
- Two-column layout (desktop): Left - Form fields, Right - Real-time price estimator preview
- Form fields: Name, Company, Email, Phone, Dimensions (3 inputs + unit dropdown), Material (dropdown), Quantity (number), File upload
- File upload: Drag-drop area, max 10MB, visual feedback
- Real-time calculator updates as user inputs dimensions/material/quantity
- Validation: React Hook Form with clear error states below each field
- Success state: Confirmation message overlay/modal

**Trust & Credibility**
- Trust badges: 4-6 icons in horizontal row (Quality, Eco-Friendly, Support, Guarantee)
- FAQ: Accordion component, minimum 8 questions, expand/collapse with smooth transitions
- Sample Kit section: Small form or prominent CTA with optional video element

**Footer**
- Multi-column layout: Company info, Quick Links, Contact, Social
- Contact: Email, Phone, Business hours clearly displayed
- Social icons: Consistent sizing, spacing

**Floating Contact Widget**
- Fixed position: bottom-right (desktop), bottom-center (mobile)
- Two options: Phone icon + WhatsApp icon
- Expand on hover/click with contact details
- Z-index management to stay above content

## Component Library

**Buttons**
- Primary CTA: Solid background, rounded corners (rounded-lg), px-8 py-3
- Secondary: Outlined or ghost style
- On images: Backdrop blur (backdrop-blur-md), semi-transparent background
- No custom hover states needed (inherit default)

**Cards**
- Rounded corners: rounded-xl
- Shadow: shadow-md default, shadow-xl on hover
- Padding: p-6 to p-8
- Transition: All interactive states smooth (transition-all duration-300)

**Forms**
- Input fields: Border, rounded-md, px-4 py-3, focus ring
- Labels: Above inputs, font-medium
- Error messages: Text-red-600, text-sm, mt-1
- Dropdowns: Consistent styling with inputs

**Navigation**
- Mega menu: Dropdown with multi-column grid, smooth fade-in
- Mobile: Hamburger menu, slide-in drawer
- Active state: Underline or background highlight

## Images

**Hero Section**
- Option A (Preferred): 3D interactive box model (no static image)
- Option B: High-quality video loop background showcasing custom boxes

**Category Grid (8 images needed)**
1. Mailer boxes with products
2. Display boxes in retail setting
3. Eco-friendly packaging materials
4. Food-safe boxes with food items
5. Luxury gift boxes
6. Shipping boxes with branding
7. Custom printed boxes close-up
8. Packaging design mockups

**Portfolio Slider (8+ images needed)**
- Previous client projects showcasing finished custom boxes
- High-resolution product photography
- Varied box types and industries

**Process Section**
- Icons only (no photos needed)

**Trust Section**
- Badge/certification icons (SVG preferred)
- Optional: Sample kit photo or video

## Animations

**Use Sparingly with Framer Motion**
- Hero 3D box: Subtle continuous rotation
- Category cards: Hover scale and shadow
- Form: Field focus animations
- Scroll reveals: Fade-in for sections (optional, subtle)
- Promo bar: Gentle slide animation for text rotation
- Portfolio slider: Smooth transitions between slides

**Avoid**: Excessive parallax, distracting movements, auto-playing videos with sound

## Accessibility
- Full keyboard navigation for all interactive elements
- ARIA labels on all icons and interactive components
- Focus indicators clearly visible
- Form validation accessible to screen readers
- Alt text for all images

## Performance Targets
- Page load under 3 seconds
- Lazy load images below fold
- Optimize 3D model file size
- Defer non-critical JavaScript

## SEO Requirements
- Semantic HTML5 structure
- Meta tags: Title, description, keywords
- OpenGraph tags for social sharing
- JSON-LD structured data for LocalBusiness
- Proper heading hierarchy (single H1, logical H2-H6)