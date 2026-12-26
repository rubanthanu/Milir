# Milir Design

A responsive, single-page printing studio website for Thirunelvely, Jaffna. The site uses React 19, Tailwind CSS 4 and Vite. Images, icons and Public Sans are served locally.

## Run locally

Use Node.js 22.12 or later. In this folder, run the following commands.

```sh
npm ci
npm run dev
```

## Build and publish

Run `npm run build` to generate the static site in `dist/`. Run `npm run preview` to inspect the build. To publish, upload the contents of `dist/` to the root of a static web host.

## Before launch

- Confirm that 077 0033 952 accepts WhatsApp requests and that milirdesign@gmail.com is the correct inbox. Both destinations and the service catalogue are in `src/catalog.js`.
- Confirm the service descriptions, order steps and answers in `src/Studio.jsx` with the studio. The site quotes individual jobs and does not advertise past offers.
- The wordmark in `src/Brand.jsx` is drawn from the supplied references. The photos and sample projects are generated illustrations of print services. Replace them with approved work as needed. The original image prompts and file names are in [docs/images.md](docs/images.md). Product files live in `public/images/`.
- If you replace the main photo, update the product button positions in `src/Opening.jsx`. Coordinates use percentages of image width and height.

## How requests work

Visitors select a service, quantity and optional details. The site prepares a message for WhatsApp or the visitor’s email app. They can attach artwork, edit the draft and send it there. No form data or customer photos are stored on a server.

The frame preview uses a temporary browser object URL. The selected photo stays on the device and does not become an attachment automatically.

## Verification

The production build was checked in Chrome at 320, 390, 768, 1024 and 1440 pixels. The service menu, carousel, keyboard return, form validation, draft links, gallery and photo crop choices were checked locally without contacting the business.
