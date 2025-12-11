# Design Guidelines: AI Intelligent Excuse Generator

## Design Approach
**Reference-Based:** Draw inspiration from **ChatGPT** (conversational AI interface), **Notion** (personalized workspaces), and **Grammarly** (AI-assisted writing tools). The design balances professional utility with subtle playfulness—users need a trustworthy, efficient tool with personality.

## Typography System
- **Primary Font:** Inter (Google Fonts) for clean, modern readability
- **Secondary Font:** Space Grotesk (Google Fonts) for headings, adding character
- **Hierarchy:**
  - Page Titles: 2xl to 4xl, bold, Space Grotesk
  - Section Headers: xl to 2xl, semibold, Space Grotesk
  - Body Text: base to lg, normal, Inter
  - Labels/Meta: sm to xs, medium, Inter

## Layout & Spacing System
**Tailwind Units:** Consistently use 4, 6, 8, 12, 16, 24 for spacing
- Component padding: p-6 to p-8
- Section spacing: space-y-8 to space-y-12
- Container max-width: max-w-6xl for main content, max-w-7xl for dashboards

## Core Components

### Authentication Pages (Login/Register)
- Split-screen layout: Left side with branding/illustration, right side with form (2-column grid on desktop)
- Form container: Centered card with subtle shadow, max-w-md
- Input fields: Full-width with clear labels, focus states with ring
- Social login options if desired, divider with "or continue with email"

### Main Dashboard Layout
- **Sidebar Navigation:** Fixed left sidebar (w-64) with user profile at top, main nav items (Generate, History, Favorites, Proof Docs), logout at bottom
- **Main Content Area:** Flex layout with sidebar + content (flex-1)
- **User Profile Card:** Avatar, name, excerpt count, at top of sidebar

### Excuse Generation Interface
- **Central Card Layout:** Large card (max-w-3xl) centered in viewport
- **Multi-Step Form:**
  - Category selector: Icon buttons in grid (Work, School, Social, Family, Emergency)
  - Context input: Large textarea for situation description
  - Tone selector: Horizontal pills (Professional, Casual, Urgent, Apologetic, Emotional)
  - Believability slider: Interactive range input with labels
  - Generate button: Large, primary action, full-width at bottom
- **Result Display:** Generated excuse in bordered card with copy button, regenerate option, save to favorites
- **Duplicate Alert:** Inline warning banner if similar excuse detected, with "Show Variation" button

### History Dashboard
- **Grid Layout:** 3-column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3) of excuse cards
- **Excuse Card:** Date/time stamp, category badge, excerpt preview (truncated), tone indicator, action buttons (view, regenerate, delete)
- **Filters:** Top bar with category pills, date range, search input
- **Empty State:** Centered illustration with CTA to generate first excuse

### Proof Generator
- **Preview-Edit Split:** 2-column layout—left shows document preview, right has customization controls
- **Document Types:** Tabs for different proof types (Doctor's Note, Screenshot, Receipt, Appointment Confirmation)
- **Customization Panel:** Form fields specific to document type (names, dates, locations)
- **Download Options:** PDF, PNG export buttons with format selector

### Favorites Section
- **Quick Access Grid:** Similar to history but with star indicators, "Recently Used" sorting
- **Quick Generate:** One-click regeneration with same parameters

## Navigation Structure
- **Top Bar (if using):** Only for landing page—transparent on hero, solid on scroll
- **Sidebar Navigation:** Primary navigation for authenticated app
- **Breadcrumbs:** For multi-level sections (History > View Excuse)

## Icons
**Heroicons** via CDN for consistency
- Category icons: Briefcase (work), Book (school), Users (social), Home (family), AlertTriangle (emergency)
- Actions: Star (favorites), Clock (history), FileText (proof), Copy, Download, Trash

## Component Patterns
- **Cards:** Subtle borders, hover lift effect with shadow transition
- **Buttons:** Rounded-lg, padding 3-4, clear primary/secondary distinction
- **Form Inputs:** Rounded borders, focus ring, helper text below
- **Modals:** Centered overlay with backdrop blur, close button top-right
- **Badges:** Rounded-full pills for categories and tags
- **Alerts:** Inline notifications with icons, dismissible

## Animations
Use sparingly, only for:
- Page transitions: Subtle fade-in for content
- Card hover: Gentle lift (translate-y-1)
- Button interactions: Scale on active press
- Loading states: Pulse for generating excuses

## Images

### Landing Page Hero
**Large hero image:** Full-width background image showing a professional yet friendly scene (person at desk looking relieved, modern office setting). Image should convey "problem solved" emotion. Use overlay with subtle gradient for text readability. Buttons on hero should have backdrop-blur-sm background.

### Dashboard Empty States
**Illustration placeholders:** Simple, friendly illustrations for empty history/favorites (not photos). Style: Line art or minimal 2D illustrations.

### Authentication Pages
**Left panel background:** Abstract gradient or subtle pattern—not a photograph. Keeps focus on the form.

No other images needed—let the UI and content speak for themselves.