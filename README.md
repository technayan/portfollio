# Personal Portfolio (React + Vite)

A fully responsive personal portfolio site, built for a fresher developer.
Themed around a "code editor" motif — section headers look like file tabs
(`about.md`, `skills.json`, `projects/`, `contact.sh`) since the portfolio
itself is presented like a project.

## Tech stack

- React 18 + Vite
- React Router (for the individual project detail pages)
- react-icons (social + UI icons)
- Plain CSS, one stylesheet per component (no CSS framework)

## Getting started

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/         One folder per component, each with its own .jsx + .css
    Navbar/
    Hero/
    About/
    Skills/
    Education/
    Projects/          Includes ProjectCard.jsx
    Contact/
      Contact.jsx        Contact section: form + direct contact cards
      ContactForm.jsx    The contact form itself (name, email, message)
    Footer/
    SectionTab/        Shared "file tab" heading used across sections
    ScrollTop/          Scrolls to top on route change
  pages/
    Home.jsx            Assembles all the homepage sections
    ProjectDetails.jsx   Individual project detail page (/projects/:id)
  data/                Edit these files to update your content — no need
                        to touch component code for basic customization
    personal.js         Name, designations, email, phone, resume link
    social.js            GitHub / LinkedIn / Twitter / Facebook / email links
    skills.js            Skill categories + proficiency levels
    education.js         Degrees / institutes
    projects.js          Your projects (name, image, stack, links, etc.)
  hooks/
    useTypewriter.js     Powers the rotating designation text in the hero
    useReveal.js          Scroll-triggered fade/slide-in animation
  App.jsx
  main.jsx
  index.css             Design tokens (colors, fonts, spacing) + shared styles
public/
  resume.pdf            Placeholder — replace with your real resume file
  profile.svg            Placeholder — replace with your real photo
  projects/               Placeholder project preview images
```

## What you should personalize before publishing

1. **`src/data/personal.js`** — your name, designations, tagline, email, phone,
   WhatsApp number.
2. **`src/data/social.js`** — your real GitHub / LinkedIn / Twitter / Facebook
   URLs.
3. **`src/data/skills.js`** — your real skills and honest proficiency levels.
4. **`src/data/education.js`** — your real degrees and institutions.
5. **`src/data/projects.js`** — swap in your real projects: name, live link,
   GitHub link (client repo only, per the brief), description, challenges,
   and future improvement plans.
6. **`public/profile.svg`** — replace with an actual photo. Any image works —
   just keep the filename `profile.svg` or update the `src` in `Hero.jsx`
   (e.g. rename to `profile.jpg` and update the reference).
7. **`public/resume.pdf`** — replace this placeholder with your real resume.
   The download button in the hero section already points to it.
8. **`public/projects/*.svg`** — replace with real screenshots of your
   projects (any image format works, just update the `image` path in
   `projects.js`).

## Notes

- **Contact form**: since this is a static frontend with no backend, the
  form currently opens the visitor's email client with a pre-filled message
  (via a `mailto:` link) after validating the name, email, and message
  fields. When you're ready to connect it to a real backend, swap the
  `handleSubmit` logic in `ContactForm.jsx` for an API call to a service like
  Formspree, EmailJS, or your own server endpoint.
- The "Experience" section from the original brief was intentionally left out
  since this is a fresher's portfolio with no professional experience yet.
  If you gain relevant experience later, you can add an `Experience/` component
  the same way the other sections are structured, and drop it into
  `src/pages/Home.jsx`.
- The site is fully responsive (desktop, tablet, and mobile) and respects
  `prefers-reduced-motion` for users who disable animations.
