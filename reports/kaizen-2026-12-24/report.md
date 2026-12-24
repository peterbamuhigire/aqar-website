# Aqar Property website review, 24 December 2026

The visitor journey starts with a landlord or agency checking whether Aqar supports a daily task. From either homepage, the visitor can open a relevant sample screen, inspect it, move between steps and contact the Kampala team.

[Earlier homepage](rendered/before-en.png) · [Updated homepage](rendered/home-en.png) · [French mobile view](rendered/home-fr-mobile.png)

## What changed

- The header, footer, browser icons, social previews and search metadata used a teal placeholder. They now use web exports from the four official logo files. The shared drive originals remain intact.
- The guided tour now leads the homepage. Visitors can see their position and go in either direction through the six screens. The demo remains a separate destination.
- The root page previously forced English when scripts were disabled. Both languages now remain selectable. The automatic language redirect still works with scripts enabled.
- A narrow tablet layout wrapped the headline and actions awkwardly. The revised layout and mobile image crop keep the text legible and both actions together.

## Verification

The baseline at f16d8e4 passed three tests. Astro checked 47 files with zero diagnostics. The updated build produced 24 pages and passed all four tests, including new checks for artwork, icon sizes, language selection and tour navigation.

Chromium checks covered the 22 translated routes and the error page at widths of 320, 801, 1025 and 1440 pixels. Additional homepage checks included phone and tablet breakpoints. The desktop screenshots above are scaled from a 1440-pixel viewport. The French mobile view was captured at 390 pixels.

The browser journeys covered keyboard menu operation, dismissal, deep links, enlarged screenshots, Escape, language switching, previous and next steps, contact navigation and the return home. With scripts disabled, both language links, all six tour steps and direct contact remained available. Automated accessibility checks used axe-core 4.12.1 on the translated pages and error page at 320 and 1440 pixels. No violations were reported by the selected WCAG A and AA rules. Full assistive technology testing and live enquiry delivery were outside these checks.

## Remaining external dependency

The main domain passed certificate validation. The separate demo host presented a self-signed certificate during the review. Its administrator should install a trusted certificate for the demo hostname and confirm browser access. No certificate checks were bypassed, no server configuration was changed and no live enquiries were sent.
