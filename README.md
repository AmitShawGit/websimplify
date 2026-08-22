# Web Simplify — Website Template

A conversion-focused, responsive website built with HTML5, CSS3, Bootstrap 5, and
vanilla JavaScript for a web design / digital marketing agency targeting small
businesses in India & the USA.

## Files

```
website/
├── index.html        → All page content and section markup (well-commented by section)
├── css/style.css      → Design tokens (colors/fonts) + all custom styling
├── js/script.js        → Sticky header, before/after slider, pricing toggle,
│                         scroll animations, counters, form handling
└── README.md
```

## How to preview

Just open `index.html` in any browser — no build step, no dependencies to install.
It uses CDN links for Bootstrap 5, Bootstrap Icons, and Google Fonts, so an internet
connection is needed to see full styling.

## Key features included

- **Sticky header** that shrinks slightly on scroll
- **Signature hero element**: a draggable before/after slider showing an
  "outdated vs. modernized" website — directly ties to the modernization service
- **Animated counters** for hero stats (websites launched, rating, etc.)
- **Scroll-reveal animations** on every section (respects `prefers-reduced-motion`)
- **INR / USD pricing toggle** for the dual India + US audience
- **4 pricing cards** including a dashed-border "Custom Package" card
- **Portfolio grid** with hover overlays
- **Testimonial carousel** (Bootstrap carousel, dot navigation)
- **FAQ accordion**
- **Contact form** with client-side validation and a friendly success state
- **Sticky CTA**:
  - Desktop → floating pulsing "Text Us" button, bottom-right
  - Mobile → full-width bottom bar with Call / WhatsApp / Get Quote (WhatsApp
    button pulses)
- **Back-to-top button**
- Fully responsive: tested down to 375px mobile width

## Before you launch

1. **Replace placeholder images.** All images currently use Lorem Picsum
   (`picsum.photos`) seeded URLs so the layout looks realistic with real
   photography — swap these for your own photos or licensed stock before going live.
2. **Update contact details**: phone number (`tel:` and `wa.me` links), email,
   and office addresses are placeholders — search for `+18005551234` and
   `info.websimplify@gmail.com` in `index.html` and replace them.
3. **Connect the contact form** to an actual email/CRM (see WordPress notes below).
4. **Update social links** in the footer (currently `href="#"`).

## Converting to WordPress

This template is built with clean, semantic, section-based markup specifically to
make WordPress conversion straightforward:

- Each section in `index.html` is wrapped in an HTML comment banner
  (`<!-- SERVICES -->`, `<!-- PACKAGES -->`, etc.) — these map cleanly to
  individual Gutenberg blocks, ACF flexible-content layouts, or Elementor sections.
- **Page builder route (fastest)**: Recreate each section as a block in
  Elementor / Bricks / Breakdance, copying the copy and image URLs directly, and
  paste the contents of `css/style.css` into the theme's Custom CSS panel (or a
  child theme's `style.css`). Re-link the sticky CTA and slider JS via the
  page builder's "Custom HTML" widget or a small must-use plugin enqueueing
  `js/script.js`.
- **Custom theme route**: Split `index.html` into `header.php`, `footer.php`,
  and `front-page.php`/section template parts; enqueue `style.css` and
  `script.js` via `functions.php` with `wp_enqueue_style` / `wp_enqueue_script`.
  Turn the services, pricing cards, portfolio items, and testimonials into
  Custom Post Types or ACF repeater fields so they're editable from the admin.
- **Forms**: Swap the plain HTML contact form for **Contact Form 7**,
  **WPForms**, or **Gravity Forms** so submissions actually get emailed/stored —
  a note about this is left directly in `js/script.js` at the form-submit handler.
- **Currency toggle / slider / counters**: These are plain vanilla JS with no
  external dependencies, so `js/script.js` can be enqueued as-is in WordPress
  without conflicts (it only touches elements by ID/class, no jQuery required).

## Design system quick reference

| Token | Value | Use |
|---|---|---|
| `--color-primary` | `#1B3358` | Headers, dark backgrounds, primary text |
| `--color-accent` | `#F5A623` | CTAs, highlights (marigold) |
| `--color-success` | `#1FAA71` | Checkmarks, trust indicators |
| `--font-display` | Poppins | Headings |
| `--font-body` | Inter | Body copy |
| `--font-mono` | IBM Plex Mono | Eyebrows, labels, prices |
# websimplify
