# Clinica Dental of Texas — Project Overview

## 1. Project purpose

Clinica Dental of Texas is a responsive marketing website for a modern dental clinic. The experience is designed to help visitors:

- Understand the clinic’s approach to dental care
- Explore common dental services
- Feel confident about becoming a new patient
- Find answers to common questions
- Request an appointment or contact the clinic

The current site is a polished front-end/demo experience. Clinic-specific information such as the final address, phone workflow, approved reviews, insurance details, and production appointment submission still needs to be connected to real business data.

## 2. Technology stack

- **Framework:** Next.js 16 App Router
- **Language:** TypeScript with React 19
- **Styling:** Tailwind CSS v4 with `app/globals.css` for global tokens and custom styles
- **UI icons:** `lucide-react`
- **Motion:** `motion/react`
- **Fonts:** Inter for body copy and Plus Jakarta Sans for headings
- **Analytics:** Vercel Analytics in production
- **Build tool:** Next.js Turbopack
- **Package manager:** pnpm (npm also works with the existing lockfile)

## 3. Application architecture

```text
clinica-dental-website-development/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata, analytics
│   ├── page.tsx            # Main one-page clinic experience
│   ├── contact/
│   │   └── page.tsx        # Contact page and client-side form state
│   ├── globals.css         # Theme tokens, utilities, scrollbar, motion rules
│   └── loading.tsx         # App loading state
├── components/
│   └── ui/button.tsx       # Reusable UI button primitive
├── lib/
│   └── utils.ts            # Shared class-name utility
├── public/                 # Clinic photography, icons, and image assets
├── package.json            # Scripts and dependencies
└── PROJECT_OVERVIEW.md     # This document
```

### Rendering model

The site uses the Next.js App Router. Both primary pages are client components because they include interactive UI state:

- Mobile navigation menu
- FAQ accordion
- Testimonial carousel controls
- Contact form success state
- Motion-based entrance and reveal animations

There is currently no server API, database, CMS, authentication layer, or external appointment provider integrated.

## 4. Page and user flow

### Homepage: `/`

The homepage is a single scrolling conversion journey:

```text
Announcement bar
        ↓
Sticky navigation
        ↓
Hero / primary value proposition
        ↓
Services overview
        ↓
About the practice
        ↓
Why choose us
        ↓
New patient experience
        ↓
Patient stories / testimonial carousel
        ↓
Appointment call-to-action
        ↓
FAQ accordion
        ↓
Footer and contact links
```

#### Homepage sections

| Section | Anchor | Purpose |
| --- | --- | --- |
| Hero | `#top` | Introduces the clinic, communicates the main promise, and drives appointment/service exploration. |
| Services | `#services` | Shows six example service categories with unique imagery and service descriptions. |
| About | `#about` | Explains the patient-first philosophy and practice values. |
| Why choose us | No public anchor | Reinforces personalized care, comfort, clarity, and modern dentistry. |
| Patient experience | `#experience` | Explains the new-patient journey in three steps. |
| Patient stories | No public anchor | Displays rotating sample testimonial content. |
| Appointment CTA | `#appointment` | Main conversion block for requesting an appointment. |
| FAQs | `#faq` | Expandable answers to common patient questions. |
| Footer | `#contact` | Secondary navigation, clinic contact details, and final booking CTA. |

### Contact page: `/contact`

The contact page provides a focused follow-up flow:

1. Visitor reads the contact invitation and clinic details.
2. Visitor reviews email, phone, location, and appointment hours.
3. Visitor fills out the contact form.
4. The client-side form prevents a page reload and shows a thank-you state.
5. Visitor can reset the form state and send another message.

The form currently does not send data to a backend. A production implementation should connect the submit handler to an email service, CRM, server action, or appointment platform.

## 5. Data and state architecture

Homepage content is currently defined as local constants in `app/page.tsx`:

- `clinic`: clinic name, tagline, location, hours, phone, and email
- `services`: service names, descriptions, icons, color tones, and image paths
- `faqs`: question and answer pairs
- `testimonials`: sample testimonial content and review notes

Local React state controls interaction:

| State | Purpose |
| --- | --- |
| `mobileOpen` | Opens and closes the responsive navigation menu. |
| `activeFaq` | Tracks which FAQ is expanded; clicking the open item collapses it. |
| `testimonial` | Tracks the currently visible testimonial. |
| `submitted` | Displays the contact form success state after a local submit. |

## 6. Visual system

The visual direction is calm, modern, and healthcare-focused:

- Deep navy for headings and high-contrast surfaces
- Teal as the primary action and brand color
- Seafoam, peach, yellow, sky, lavender, and rose accents for service categories
- Large rounded corners and soft shadows
- Editorial dental photography with distinct images across major sections
- Inter body typography and Plus Jakarta Sans display typography

Global visual rules live in `app/globals.css`. The stylesheet also includes:

- Smooth scrolling
- Branded browser scrollbar styling
- Reduced-motion support
- Service icon color utilities
- Global background, border, text, and focus tokens

## 7. Image architecture

Images are served locally from `public/` and referenced with Next.js `Image` components. The project includes unique images for:

- Hero
- General dentistry
- Cosmetic dentistry
- Teeth whitening
- Dental implants
- Clear aligners
- Emergency dentistry
- About/story imagery
- Patient experience
- Contact imagery

Generated assets use descriptive filenames such as `clinic-hero-v2.png` and `service-general.png`. Before launch, replace demo imagery with approved clinic photography or brand-approved generated assets and confirm image usage rights.

## 8. Navigation and interaction conventions

- Desktop navigation is visible at large breakpoints.
- Mobile navigation opens from a rounded menu button and closes after selecting a link.
- Primary actions use the `#appointment` anchor.
- Contact navigation routes to `/contact`.
- FAQ buttons use semantic buttons, `aria-expanded`, `aria-controls`, and an associated region for accessibility.
- Image content uses descriptive alt text where the image communicates meaning; decorative service card images use empty alt text.
- Motion respects `prefers-reduced-motion` through the global media rule.

## 9. Local development

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Open the local site at the URL printed by Next.js, normally `http://localhost:3000`.

Create a production build:

```bash
pnpm build
```

Run the production server after building:

```bash
pnpm start
```

## 10. Validation checklist

Before launch, verify:

- Homepage at mobile, tablet, desktop, and wide desktop widths
- Mobile navigation open/close behavior
- FAQ keyboard navigation, focus state, and open/close animation
- All CTA anchors and `/contact` links
- Contact form validation and production submission integration
- Real phone number, address, hours, email, insurance, and service data
- Image loading, image alt text, and image cropping
- Reduced-motion behavior
- Keyboard focus visibility and color contrast
- No horizontal page overflow
- Production build with `pnpm build`

## 11. Recommended next production steps

1. Replace demo content with verified clinic information.
2. Connect the appointment and contact forms to a real submission workflow.
3. Add a privacy policy and consent language before collecting patient information.
4. Add analytics events for appointment clicks, contact submissions, phone taps, and FAQ usage.
5. Add SEO schema for the dental clinic, local business details, FAQs, and social sharing images.
6. Add automated accessibility and end-to-end coverage for navigation, FAQs, and contact submission.
7. Add a CMS or content configuration layer if clinic staff need to update services and hours without code changes.
