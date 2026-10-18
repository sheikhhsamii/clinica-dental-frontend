# Clinica Dental of Texas

A polished, responsive dental clinic website built with Next.js, React, TypeScript, Tailwind CSS, and Motion.

## What this project is

Clinica Dental of Texas is a front-end marketing and patient-information experience for a modern dental practice. It helps visitors:

- Learn about the clinic and its care philosophy
- Explore dental services
- Understand the new-patient journey
- Read common FAQ answers
- Request an appointment
- Contact the clinic through a dedicated contact page

The project currently uses demo clinic content and local form state. Appointment and contact submissions are not connected to a production backend yet.

## Main routes

| Route | Description |
| --- | --- |
| `/` | Main clinic landing page with hero, services, about, patient experience, testimonials, appointment CTA, FAQs, and footer. |
| `/contact` | Contact page with clinic details and a contact form. |
| `/_not-found` | Next.js fallback route for unknown pages. |

## Tech stack

- Next.js 16 with App Router
- React 19
- TypeScript
- Tailwind CSS v4
- `lucide-react` icons
- `motion/react` animations
- Next Font with Inter and Plus Jakarta Sans
- Vercel Analytics in production

## Project structure

```text
app/
├── layout.tsx          # Root layout, metadata, fonts, analytics
├── page.tsx            # Homepage and interactive sections
├── contact/page.tsx    # Contact page and form state
├── globals.css         # Global theme, utilities, scrollbar, motion rules
└── loading.tsx         # Loading screen

components/
└── ui/button.tsx       # Reusable button primitive

lib/
└── utils.ts            # Shared utility helpers

public/
└── *.png / *.svg       # Clinic images, icons, and static assets
```

For the full architecture and user-flow documentation, read [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md).

## Getting started

### Requirements

- Node.js 20 or newer recommended
- pnpm 12 recommended

### Install dependencies

```bash
pnpm install
```

### Run the development server

```bash
pnpm dev
```

Open the local URL printed by Next.js, normally:

```text
http://localhost:3000
```

### Build for production

```bash
pnpm build
```

### Start the production server

```bash
pnpm start
```

## Current functionality

- Responsive desktop and mobile navigation
- Animated hero and content reveals
- Service cards with distinct clinic imagery
- FAQ accordion with keyboard-friendly buttons
- Testimonial carousel controls
- Client-side contact form success state
- Branded scrollbar and reduced-motion support
- Local static image assets served through Next.js Image

## Content configuration

Most homepage content is currently defined near the top of `app/page.tsx`:

- `clinic` for business details
- `services` for service cards
- `faqs` for FAQ content
- `testimonials` for patient story content

Update these values when the clinic provides final approved information.

## Production follow-up

Before launch:

1. Replace demo copy and sample testimonials with approved clinic content.
2. Confirm the phone number, address, email, hours, insurance details, and services.
3. Connect contact and appointment forms to a secure backend or CRM.
4. Add privacy, consent, and patient-data handling requirements.
5. Verify accessibility, SEO metadata, local business schema, and analytics events.
6. Test the website at mobile, tablet, desktop, and large desktop widths.

## License

This project is private and intended for the Clinica Dental of Texas website project.
