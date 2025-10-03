# Design Guidelines for Steve's Shell Gas Station Website

## Design Approach

**Reference-Based Approach** drawing from Shell's iconic global brand identity combined with local business best practices. The design will leverage Shell's distinctive yellow and red color palette while creating a welcoming, community-focused digital presence that builds trust and convenience for local customers.

## Core Design Elements

### A. Color Palette

**Primary Colors:**
- Shell Yellow: 43 97% 51% (primary brand color)
- Shell Red: 354 80% 49% (accent and CTA color)
- Deep Charcoal: 220 13% 18% (text and dark mode background)
- Pure White: 0 0% 100% (backgrounds and contrast)

**Supporting Colors:**
- Warm Gray: 30 5% 45% (secondary text)
- Light Gray: 210 20% 96% (section backgrounds)
- Success Green: 142 71% 45% (for status indicators like "Open Now")

### B. Typography

**Font Families:**
- Headlines: 'Inter', sans-serif (700-800 weight) - modern, professional
- Body Text: 'Inter', sans-serif (400-500 weight)
- Accents: 'Inter', sans-serif (600 weight)

**Scale:**
- Hero Headline: text-5xl lg:text-7xl font-bold
- Section Headers: text-3xl lg:text-4xl font-bold
- Subsections: text-xl lg:text-2xl font-semibold
- Body: text-base lg:text-lg
- Small Print: text-sm

### C. Layout System

**Spacing Primitives:** Tailwind units of 4, 8, 12, 16, 20, 24 for consistent rhythm
- Section padding: py-16 lg:py-24
- Component spacing: gap-8 lg:gap-12
- Card padding: p-6 lg:p-8
- Micro spacing: gap-4

**Container Strategy:**
- Max width: max-w-7xl mx-auto
- Content max: max-w-6xl
- Text content: max-w-4xl

### D. Component Library

**Navigation:**
- Sticky header with Shell yellow background
- Logo prominent on left
- Navigation items: Home, Services, Location, Contact
- "Get Directions" CTA button in Shell red
- Mobile: hamburger menu with smooth slide-in

**Hero Section:**
- Full-width section with Shell station imagery from provided photos
- Overlay with semi-transparent dark gradient for text readability
- Large headline: "Welcome to Steve's Shell"
- Subheadline: Location and tagline
- Dual CTAs: "Get Directions" (primary red) and "View Services" (outline white with backdrop-blur)
- Height: min-h-[600px] lg:min-h-[700px]

**Video Showcase Section:**
- Dedicated section with dark background (Shell red or charcoal)
- Embedded YouTube video (16:9 aspect ratio, responsive)
- Title: "Experience Shell Quality"
- Max width constraint for optimal viewing

**Services Grid:**
- 2-column on tablet, 3-column on desktop layout
- Service cards with icons (Heroicons for fuel pump, store, car wash, etc.)
- Shell yellow accent borders on hover
- Cards: white background, subtle shadow, rounded-xl

**Location & Hours:**
- Two-column split: Map embed (60%) | Info panel (40%)
- Embedded Google Maps with station location
- Hours displayed with "Open Now" status indicator
- Address, phone, amenities list
- Background: light gray section

**Image Gallery:**
- Masonry or grid layout showcasing station photos
- 3-column desktop, 2-column tablet, 1-column mobile
- Uses provided Shell pecten logo images
- Lightbox functionality for full-size viewing

**Footer:**
- Shell yellow background
- Three columns: About, Quick Links, Contact
- Social media icons if available
- Copyright and Shell trademark notices
- Newsletter signup option

### E. Animations

**Minimal, purposeful animations:**
- Smooth scroll to sections (scroll-behavior: smooth)
- Nav links: subtle underline slide on hover
- Cards: gentle lift on hover (translate-y-1, shadow increase)
- CTAs: scale-105 on hover
- Page transitions: fade-in for sections on scroll (intersection observer)

## Images

**Hero Section:**
- Large hero image: One of the provided Shell station photos as background
- Treatment: Dark overlay (bg-black/40) for text contrast
- Position: object-cover object-center
- Fallback: Shell yellow gradient if image fails

**Station Gallery:**
- All 6 provided Shell pecten logo photos arranged in grid
- Optimized for web, lazy-loaded
- Alt text describing each station view

**Service Icons:**
- Use Heroicons for service representations:
  - Fuel pump icon for gas services
  - Shopping bag for convenience store
  - Sparkles for car wash
  - Wrench for service bay (if applicable)

**Decorative Elements:**
- Shell pecten pattern as subtle watermark in sections
- Diagonal stripe motif echoing Shell's visual language

## Responsive Breakpoints

- Mobile: < 768px (single column, stacked layout)
- Tablet: 768px - 1024px (2-column grids)
- Desktop: > 1024px (full multi-column layouts)