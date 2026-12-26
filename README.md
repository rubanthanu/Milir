# Milir Design

A responsive, single-page printing studio website for Thirunelvely, Jaffna. The site uses Next.js with the App Router, React 19 and Tailwind CSS 4. Images, icons and Public Sans are served locally.

## Run locally

Use Node.js 22.12 or later. In this folder, run the following commands.

```sh
npm ci
npm run dev
```

## Build and publish

- For a Next.js server, run `npm run build` followed by `npm start`. Use `npm run preview` to run the same production build on port 4173.
- For static hosting, run `npm run build:static` and upload the contents of `dist/` to the root of the site. Run `npm run build` again before switching back to the Next.js server.

The only page is `/` in `src/app/page.jsx`. Its sections keep the original fragment links, including `#services`, `#work`, `#preview`, `#about` and `#contact`. The layout loads the two global stylesheets. No environment variables are required.

## Project structure

- `src/app/` contains the root layout, page composition and global CSS.
- `src/components/layout/` contains the header and footer.
- `src/components/sections/` contains a component for each page section.
- `src/components/ui/` contains the logo, WhatsApp icon, quote buttons, form and shared quote state.
- `src/data/` holds contact details, services and gallery samples.
- `src/lib/quoteLinks.js` builds the WhatsApp and email drafts.
- `src/styles/` and `src/fonts/` contain the studio stylesheet and local font declarations.

## Before launch

- Confirm that 077 0033 952 accepts WhatsApp requests and that milirdesign@gmail.com is the correct inbox. Both destinations are in `src/data/contact.js`.
- Confirm the service descriptions, order steps and answers in `src/data/catalog.js`, `src/components/sections/OrderGuide.jsx` and `src/components/sections/FAQ.jsx` with the studio. The site quotes individual jobs and does not advertise past offers.
- The header, footer and browser tab use `public/milir.svg`, traced from Milir’s supplied Tamil logo. `src/components/ui/Logo.jsx` pairs the mark with the English lettering from Milir’s printed posts.
- The photos and sample projects are generated illustrations of print services. Replace them with approved work as needed. The original image prompts and file names are in [docs/images.md](docs/images.md). Product files live in `public/images/`.
- If you replace the main photo, update the product button positions in `src/components/sections/Hero.jsx`. Coordinates use percentages of image width and height.

## How requests work

Visitors select a service, quantity and optional details. The site prepares a message for WhatsApp or the visitor’s email app. They can attach artwork, edit the draft and send it there. No form data or customer photos are stored on a server.

The frame preview uses a temporary browser object URL for the main image and each frame sample. The selected photo stays on the device. The frame quote includes the crop and preferred finish. Confirm the preview options in `src/components/sections/FramePreview.jsx` with the studio before advertising stock.

## Verification

Run `npm test` to check the catalogue, image references and quote drafts with the Node.js test runner.

The production build was checked in Chrome at 320, 390, 768, 1024 and 1440 pixels. The service menu, carousel, keyboard return, form validation, draft links, gallery and photo crop choices were checked locally without contacting the business.
