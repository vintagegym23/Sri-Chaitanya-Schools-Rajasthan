# Sri Chaitanya Schools Rajasthan: website build

Build the website in `design/` exactly as designed. The design is approved. Do not redesign, restyle or reword it.

## What is in this folder

| Path | What it is |
|---|---|
| `design/html/*.html` | Every page as plain HTML. This is the source of truth for markup, spacing, colours and text. Open them in a browser. |
| `design/html/styles.css` | The stylesheet all those pages use, including every breakpoint. |
| `design/html/state-*.html` | Open states: desktop menus, phone menus, admissions popup. |
| `design/screenshots/` | Each page at 1280 px (desktop), 820 px (tablet) and 390 px (phone). Compare your build to these. The other seven branches have desktop shots only, because they share one layout. |
| `design/data/*.json` | Branch, achievement and site data. |
| `design/data/photo-sources.md` | Where the stock photos came from. |
| `public/images/` | Logos, photos and icons, ready to use. |

Most styles in the HTML are inline. Move them into clean, reusable components and CSS, but the rendered result must stay the same.

## Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: PostgreSQL
- SEO matters on this project. Pages must arrive as real HTML, not an empty React shell. Prerender the public pages at build time, or render them on the server.
- Fonts: Red Hat Display (headings) and Red Hat Text (body). Self-host them.

## Pages

| Route | Reference |
|---|---|
| `/` | `home.html` |
| `/about` | `about.html` |
| `/academics` | `academics.html` |
| `/admissions` | `admissions.html` |
| `/news` | `news.html` |
| `/public-disclosure` | `public-disclosure.html` |
| `/contact` | `contact.html` |
| `/branches/:slug` | `branch-<slug>.html` |

## Branch pages: one template, many branches

This is the most important part. There is **one** branch page component. The slug picks a branch, and that branch's data fills the page, so each branch looks like its own site.

What changes per branch:

- the name under the logo, in the header and footer
- hero name, city, photo and theme colours (`theme.dark`, `theme.bright`, `theme.tint`, used as CSS variables `--d`, `--b`, `--t`)
- classes, timings, phone, address, email
- which stages show: Senior only when `hasSenior` is true
- principal, campus text, facilities, news, FAQs
- map, enquiry form and popup

Rules:

- Adding a branch must need data only, no new code. There will be 14. Eight are in `branches.json`.
- Branch pages use their own menu (About, Classes, Admissions, Facilities, Gallery, News, Contact, plus Our Branches). Main pages use the main menu.
- Unknown slugs return a real 404.
- Hide "Call us" when a branch has no phone.
- Do not publish placeholder branches 9 to 14 as pages.

## Behaviour

- **Header:** sticky. Main pages have dropdown panels for Our Branches (with live search), About Us and Academics. Close on Escape, outside click and link click. At 1250 px and below it becomes a Menu button with expandable groups.
- **About Us and Academics panels:** hovering or focusing an item changes the description on the right. Items link to the matching section, for example `/about#founders`.
- **Admissions popup (branch pages only):** opens about 1.5 seconds after load, once per browser session. Also opens from "Apply now" and "Apply for admission". Closes with the X, Escape and a click outside. Trap focus inside, and return it on close.
- **Home branch picker, Contact and Public Disclosure pickers:** choosing a branch updates the details next to it.
- **Achievements on News:** tabs change the panel.
- **Maps:** replace the drawn map with a Google Maps iframe for that branch's address, lazy loaded. Keep the "Open in Google Maps" button.
- **FAQs:** native `<details>`, as in the reference.
- Respect `prefers-reduced-motion`.

## Forms

There are three: the full enquiry form, the short branch enquiry form and the popup. All save to one `enquiries` table with branch, name, phone, email, class, message, source and time.

- Validate in the browser and on the server. Accept Indian phone numbers.
- Add a honeypot field and rate limiting.
- Send an email to the chosen branch. Read SMTP settings from environment variables, and never commit them.
- Replace the "design preview" message with real success and error messages.

## Suggested data model

`branches`, `branch_facilities`, `branch_faqs`, `news_items` (branch optional), `gallery_images` (branch optional), `achievements`, `disclosure_items` (per branch, with PDF link), `enquiries`, `site_settings`. Seed from `design/data/*.json`.

An admin area was not designed. Ask before building one.

## SEO and speed

- Unique title, description, canonical and Open Graph tags on every page
- `School` structured data on each branch page, using only confirmed details
- `sitemap.xml`, `robots.txt`, one `h1` per page
- Branch pages share a layout, so real text about each campus matters for search
- Responsive images (WebP or AVIF, `srcset`), and lazy loading below the first screen
- Target Lighthouse scores of 90 or more on mobile

## Missing content: never invent it

Text in `[square brackets]` and `null` values in the JSON are waiting on the school. Keep them as editable data. Do not make up phone numbers, dates, fees, names, results or facilities. During development, show the bracketed text. In production, hide an empty field or section instead of showing brackets.

To confirm with the school before launch:

- names and details of branches 9 to 14
- phone numbers for every branch except Udaipur
- admission session and dates, school timings, transport routes
- principals' and founders' names, photos and messages
- facilities at each branch
- years for every achievement. They are group results across India, not Rajasthan's alone
- all Public Disclosure numbers and PDFs, checked against CBSE's current format
- two different Ajmer Road addresses: Kamala Nehru Nagar (office) and Yojna Vishnu Vihar (branch)
- two spellings of one email: `chandrabhan.singh@` and `chandrabhansingh@`
- Jhotwara and Ajmer Road list "Nursery to IX, and XI", with no Class X
- the Bharatpur address names "CGL World School"
- real school photos. The current ones are stock, and the children are not Sri Chaitanya pupils
- a sharper logo, ideally SVG

## How to work

1. Read this file, then open the HTML references and screenshots.
2. Write a short plan and wait for approval before coding.
3. Build in this order: project setup, shared header, footer and forms, home, branch template, other main pages, backend, SEO.
4. After each page, take screenshots at 1280, 820 and 390 px, compare them with `design/screenshots/`, and fix the differences before moving on.
5. Check every page at 320 px for sideways scrolling.
