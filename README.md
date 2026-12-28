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

The public homepage is `/` in `src/app/page.jsx`. Its sections keep the original fragment links, including `#services`, `#work`, `#preview`, `#about` and `#contact`. The layout loads the shared stylesheets. No environment variables are required.

## Preview the offers panel

Run `npm run dev`, then open [Manage offers](http://localhost:3000/admin/offers) and the [homepage](http://localhost:3000/#offers) in the same browser using the same host and port. The static export includes `dist/admin/offers/index.html`.

- The local preview has no staff login. It stores offers and poster files in IndexedDB for this browser profile and origin. Clearing site data deletes them. Other devices and browsers have independent data. Preview links identify an offer in the local store. Do not distribute them as public campaigns.
- A new database on localhost or the loopback address includes labelled examples. Other hosts start empty. Use **New offer** to upload a JPEG, PNG or WebP poster up to 5 MB, or choose a related service for its default image. Set the optional price in whole rupees.
- Use **Details** to preview, duplicate, archive or copy a link. Restore an archived offer to drafts via the Archived filter. Editing a sample preserves its label. Duplicate it to start a new offer.
- Publishing and scheduling use inclusive Sri Lanka dates. The homepage shows the featured live offer first. With no active offers the section and menu link disappear. A WhatsApp button opens a real draft addressed to the studio. Customers review and send it themselves.
- For shared publishing, follow [the Supabase guide](docs/supabase.md) later. Replace the adapter in `src/lib/offerStore.js`, connect the customer page to live offers only, and enforce authenticated staff access for the admin page and uploads before launch. Keep the existing browser data until any offers you want to keep have been migrated.

## Preview the services panel

Open [Manage services](http://localhost:3000/admin/services) and [Our services](http://localhost:3000/#services) using the same browser, host and port. The static export also includes `dist/admin/services/index.html`.

- Use **New service** to add a photo card or a text link. New cards appear first in the carousel and services menu. Text links appear below the expanded grid. Both types appear in the quote form and the offer editor.
- Upload a JPG, PNG or WebP up to 5 MB or keep the default photo. The editor previews the service name, image and optional quote description. The optional hint appears in the project details field.
- **Edit** keeps the same service ID for quotes and offers. **Delete** requires confirmation. Existing offers keep their own artwork or fall back to the studio image when the related service disappears. **Other project** remains available for custom quotes.
- Changes are a local preview with no staff sign-in. IndexedDB stores edits and photos in this browser only. Clearing site data restores the original catalogue. Deploying the site does not publish local edits. Shared editing requires authenticated storage for services and images in addition to the planned offers setup.

## Preview the work gallery

Open [Our work in the admin panel](http://localhost:3000/admin/work) and [the gallery](http://localhost:3000/#work) in the same browser on the same host and port. The static export includes `dist/admin/work/index.html`.

- Use **New project** for each design. Give it a name, choose a service and upload a JPG, PNG or WebP photo up to 5 MB. A caption and photo description are optional. Reuse the same category for as many projects as needed.
- **View** opens the selected project in the gallery. **Edit** can replace its image or move it to another category. **Delete** asks for confirmation and removes only that project.
- Visitors can filter projects by category, open the full photo and request a quote with the project name included. The gallery shows only categories with projects. The three starting designs can be edited or removed.
- Add or rename categories in **Services**. Removing a service keeps the related projects under **Other projects**, where they use the general quote form. Edit those projects to assign another service.
- Projects, photos and preview links use the same browser-local storage model as offers and services. A deployment includes the original samples. Changes made through the admin panel require shared storage and authenticated editing before they can be published to other visitors.

## Project structure

- `src/app/` contains the root layout, page composition and global CSS.
- `src/components/layout/` contains the header and footer.
- `src/components/sections/` contains a component for each page section.
- `src/components/ui/` contains the logo, WhatsApp icon, quote buttons, form and shared quote state.
- `src/components/services/` contains the live catalogue, admin and card preview.
- `src/components/work/` contains the project editor, category controls and gallery data provider.
- `src/data/` holds contact details, default services and gallery samples.
- `src/lib/serviceStore.js`, `src/lib/workStore.js` and `src/lib/offerStore.js` are the local preview storage adapters.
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

Run `npm test` to check services, project storage rules, category changes, offers, image references and quote drafts with the Node.js test runner.

The production build was checked in Chrome at 320, 390, 768, 1024 and 1440 pixels. The service menu, carousel, keyboard return, form validation, draft links, gallery and photo crop choices were checked locally without contacting the business.
