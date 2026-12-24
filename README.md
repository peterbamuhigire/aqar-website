# Aqar website

The English and French pages serve landlords and property managers at https://aqarproperty.co.uk/. The site uses Astro with a PHP enquiry endpoint.

## Build and review

Use Node 24 and npm. Run these commands in the website checkout.

    npm ci
    npm run check
    npm run build
    npm test
    npm run preview

Tests inspect the built site in dist. Check both languages at phone and desktop widths. Try the menu with a keyboard, follow a link to an individual tour screen, enlarge the image, close it with Escape and switch languages. With scripts disabled, all six steps should remain readable and direct contact links must work.

## Product tour

The six screenshots in src/assets/tour were captured from the Aqar Property Management System demo at revision ccc7b1ab with synthetic company records. Their explanations and stable fragment IDs live in src/data/tour.ts. When updating the tour, use a seeded demo, verify the displayed values and exclude personal or production data. Keep the screenshot links and both translations in sync. Public visitors use /en/demo/ and /fr/demo/. The DEMO button points to https://demo.aqarproperty.co.uk/. That service is managed separately from this website.

The route map in src/utils/i18n.ts supplies navigation, canonical alternates and the sitemap.

## Brand assets

The official AqarProperty Logos folder contains four master PNGs. Keep the masters in the shared drive. The site uses the following web exports.

| Source filename prefix | Website use |
| --- | --- |
| 0AA4206D | Light horizontal logo in the header and fallback pages |
| EAC71D99 | Reversed horizontal logo in the footer and social previews |
| 5C31952E | Square logo for search and article metadata |
| BEBD826C | Symbol from the reversed square logo for browser and touch icons |

Preserve the proportions, colours and attribution of each full logo. When the artwork changes, update public/brand, the PNG and ICO icons, and both 1200 × 630 preview images. Check the brand links at 320 px and the thumbnail previews in both languages. The skyline comes from the existing photo library. Source Sans 3 and Source Serif 4 are self-hosted through Fontsource under the SIL Open Font License 1.1.

## Contact

Serve dist as the document root. Run composer install --no-dev in the checkout and configure .env there from .env.example. The PHP runtime needs the Composer dependencies (including the mbstring polyfill), permission to write rate-limit state and the existing PHP handler for /api/. Keep dotfiles private. Astro preview only serves static pages. Do not use it to verify mail delivery.

Use a local mail sink for form tests. Check a validation error, a failed delivery and a successful enquiry. A failed acknowledgement after the team’s notification has been accepted must not ask a visitor to resubmit. No live enquiry or outbound mail is needed for a website build.
