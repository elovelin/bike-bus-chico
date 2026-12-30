# Bike Bus Chico — Website

The website for **Bike Bus Chico**, a volunteer-led community bike bus program in Chico, CA.

Live site: **[bikebuschico.org](https://bikebuschico.org)**

This site is intentionally simple. It's built to be fast, easy to run on a plain
laptop, and friendly to edit even if you've never touched code. Everything you'll
normally want to change lives in a handful of clearly labeled files.

---

## What this site is built with

- **[Astro](https://astro.build)** — a website builder that turns simple files into
  a fast, static website. "Static" means the finished site is just plain HTML files —
  no database, no server to babysit, nothing to log into.
- A little **CSS** for styling and a tiny bit of JavaScript. That's it.

You don't need to understand any of that to keep the site running. The sections
below cover everything you'll actually do.

---

## Running the site on your own computer

You only need this if you want to *preview* the site locally before publishing.

### One-time setup

1. Install **[Node.js](https://nodejs.org)** (pick the "LTS" version). This is the
   engine that runs the site builder.
2. Open a terminal (on Windows: **PowerShell**), and go to this folder:
   ```powershell
   cd "C:\Users\erilov\OneDrive\Documents\Bike Bus Chico\website"
   ```
3. Install the site's building blocks (only needed once, or after an update):
   ```powershell
   npm install
   ```

### Preview the site

```powershell
npm run dev
```

Then open **http://localhost:4321/** in your browser. The page updates automatically
as you save changes. Press `Ctrl + C` in the terminal to stop it.

### Build the final site (for publishing)

```powershell
npm run build
```

This creates a `dist/` folder containing the finished website. That folder is what
gets published to the internet (see **Publishing** below).

Run `npm run check` before publishing to type-check the Astro components and route data.

---

## The things you'll actually want to edit

### 1. Email, navigation, and site text

Open **`src/data/site.ts`**.

This file holds the site name, canonical domain, description, contact email,
navigation, and calls to action. Community Discord access is invite-only: families
find a route and contact its ride leader. No public invite link is required.
It's safe to edit any text inside quotes.

### 2. Routes (bike bus schedules)

Open **`src/data/routes.ts`**.

Each route is one block of information — school name, meeting day, start time,
arrival time, stops along the way, and its status. To add a new route, copy an
existing block, paste it below, and change the details. To retire one, change its
`status` to `'paused'`.

All public contact links use `site.contactEmail` (`hello@bikebuschico.org`),
including route leader inquiries and weekly ride coordination. Do not add
personal email addresses to route data or public page copy.

Statuses you can use:
- `'active'` — running now
- `'forming'` — starting soon, not riding yet
- `'paused'` — on a break

Discovery starts with compact school-logo circles on the homepage and school-logo
cards on `/routes/`.
School names, slugs, supplied logos, and introduction text live in
`src/data/schools.ts`; `/schools/<slug>/` lists routes with the matching
`schoolSlug`. Hancock Park, West Chico, and SE Chico / Baroni Park serve Chico Country Day School,
and their existing detail URLs are unchanged. School logos in `public/schools/`
are byte-for-byte copies of the supplied originals, displayed proportionally.

The active **SE Chico / Baroni Park** Friday route rolls out at **7:35 AM**,
joins the Hancock Park crew at the bridge under Hwy 99 in Bidwell Park, and
continues through downtown together. Its exact gathering spot, bridge meetup
time, separate arrival time, distance, and leader are not yet confirmed; do not
infer them from the map. Stop times and `arrivalTime` are optional so only
confirmed times appear. Its content-hashed static PNG is an unaltered copy of the
supplied map and uses the existing shared CCDS public live-map viewer link.

Parkview's **8th St to school** route starts at Centennial Avenue and E 8th Street
is **active**, with its first ride confirmed for October 30, 2026. Its existing
`/routes/centennial-parkview/` URL is unchanged. It departs Fridays at 8:00 AM
and arrives by 8:10 AM.
`joinLocations` lists untimed joining locations separately from scheduled stops.
Distance and a named leader are omitted until confirmed. Its public Google My
Maps viewer was accessible without sign-in during preview preparation;
`mapViewerUrl` is a viewing link, not an editor link. Existing CCDS maps remain
unchanged. A school logo identifies the destination, not school endorsement.

### School chooser design review (local only)

The selected circle design (A) is the normal homepage chooser. Shared CSS subgrid
rows align the full school names and status lines across both choices, even when
names wrap to different numbers of lines. The selected labels use two lines:
“Chico Country” / “Day School” and “Parkview” / “Elementary”. Narrow screens stack
the choices.
The route index and dedicated school pages retain their existing layouts.
To include the opt-in `/review/circles/` and `/review/tiles/` homepage mockups in a
local build, run `$env:SCHOOL_DESIGN_REVIEW='1'; npm run build` in PowerShell,
then start the preview as usual. Each page has comparison links and
`noindex, nofollow` metadata. A normal build omits both review pages.
`src/components/HomePage.astro` shares the real homepage context;
`SchoolChooser.astro` holds the two alternatives. Both use the unchanged supplied
transparent rider-only PNGs, with school names as real text. The A review URL
mirrors the selected homepage design; B remains review-only.
After starting the review preview, check both layouts and capture desktop/mobile
comparisons with:

```powershell
python tests\school_design_browser.py --url http://127.0.0.1:8783 --artifacts "$env:TEMP\bike-bus-school-options"
```

### Merchandise shop

The owner approved publication of `/shop` and its desktop/mobile navigation link.
**`site.shopPublished: true` in `src/data/site.ts`** persistently enables the
shop in ordinary `npm run build` output, using the existing main -> Cloudflare
Pages workflow without changing production environment settings. The shared
navigation places Shop immediately before About and keeps Find your ride as
the primary CTA. Production output has no staging notice/noindex and includes
the shop in the sitemap.

Optional **`SHOP_STAGED=1`** previews retain the notice, `noindex, nofollow`
and sitemap exclusion, even after publication. Leave this flag unset in
production. Setting `site.shopPublished` to `false` omits the shop from normal
builds and navigation, while the staging flag still permits local previews.
Staging is not access control: anyone with a deployed preview URL could visit it.

From an isolated worktree, preview the nine products with:

```powershell
$env:SHOP_STAGED='1'; npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

Open `http://127.0.0.1:4321/shop/`. Alternatively, enable the same gate before
`npm run dev`. The catalog uses the owner's exact supplied product links,
product order and independently verified current public retail prices:

| Order | Product | ID | Category | Retail price | Verified details page |
|---|---|---|---|---|---|
| 1 | One Mile Bidwell Park Tee | 34402078 | Youth T-shirt | USD 9.99 | https://bike-bus-chico.printify.me/product/34402078 |
| 2 | Bike Bus Chico Trucker Hat | 34402305 | Hat | USD 24.99 | https://bike-bus-chico.printify.me/product/34402305 |
| 3 | Bike Bus Chico Bicycle Kid's Crewneck Sweatshirt | 34402616 | Youth sweatshirt | USD 21.99 | https://bike-bus-chico.printify.me/product/34402616 |
| 4 | Bike Bus Chico Retro Ride Tee | 34413817 | T-shirt | From USD 16.99 | https://bike-bus-chico.printify.me/product/34413817 |
| 5 | Chico Rides Youth Tee - CCDS | 34621182 | Youth T-shirt | USD 9.99 | https://bike-bus-chico.printify.me/product/34621182 |
| 6 | Chico Rides Youth Tee - Parkview | 34621292 | Youth T-shirt | USD 9.99 | https://bike-bus-chico.printify.me/product/34621292 |
| 7 | The School Run Kids T-Shirt | 37174309 | Youth T-shirt | USD 9.99 | https://bike-bus-chico.printify.me/product/37174309 |
| 8 | Bike Bus Varsity Crewneck Sweatshirt | 37142202 | Sweatshirt | From USD 29.99 | https://bike-bus-chico.printify.me/product/37142202 |
| 9 | Under the Sycamores Adult T-Shirt | 37178384 | T-shirt | From USD 16.99 | https://bike-bus-chico.printify.me/product/37178384 |

**Catalog refresh, 2026-12-30 (Pacific):** Printify's public All Products page listed eight products. All eight details pages loaded with enabled Add to cart; the two newly added products use unchanged supplier mockups copied from their public product pages. The School Run tee is Light Blue, XS–XL at USD 9.99. The Varsity crewneck is Ash, S–XL USD 29.99, 2XL USD 31.99, 3XL USD 40.68, 4XL USD 43.46, and 5XL USD 46.24. Both new products are single-color and therefore use the existing photo-only card layout. Existing order is preserved, with new products appended; two titles are aligned with their current Printify listings. The 14 Retro Ride size/color prices were also rechecked. No cart, checkout, order or payment was submitted during this refresh. Catalog refresh is staged in source and has not been published.

**Later on 2026-12-30:** the public Printify store listed nine products, including Under the Sycamores Adult T-Shirt in Ivory and Blue Spruce. All fourteen size/color combinations had enabled Add to cart and matching prices: S–2XL USD 16.99, 3XL USD 20.04, 4XL USD 22.93. Both original 2048x2048 front mockups are included with the existing color preview controls; Blue Spruce leads, then Ivory automatically rotates in. No checkout or payment was submitted.


The two school tees were checked in hydrated public browsers on **2026-11-17
(Pacific)**. Both offer XS, S, M, L and XL at USD 9.99 with enabled Add to cart:
CCDS in Navy and Parkview in Forest Green. One representative option per tee
reached its own hosted Contact Information checkout with the correct USD price
and thumbnail. No customer details, order or payment were submitted.
Their original primary front mockups are copied unchanged as
`chico-rides-youth-tee-ccds-34621182.jpg` and
`chico-rides-youth-tee-parkview-34621292.jpg` (both 2048x2048).
These two catalog additions were approved for publication after local review.

The Retro Ride Tee was independently checked in a hydrated public browser:
all fourteen combinations of S through 4XL and Ivory/True Navy were available.
S through 2XL cost USD 16.99; 3XL and 4XL cost USD 19.99 in either color.
Its verified range is stored as `price.amount` and `price.maxAmount`, displaying
**From $16.99** rather than implying one price for every size. Hosted checkout
was reachable without entering customer details or submitting an order/payment.
Catalog changes still require explicit publication approval after local review.

Following purchase activation, all three public product pages were rechecked in
a hydrated browser on **2026-11-13 (Pacific)**, then freshly rechecked for final
polish. Every exposed size/color
combination had an enabled Add to cart button: ten Tee variants at USD 9.99,
two Hat variants at USD 24.99, and ten Sweatshirt variants at USD 24.99.
No variant price range was observed, so no "From" prefix is needed.
The Hat's fresh public price was USD 24.99 for both Navy and Navy / White;
the selected Navy checkout item matched, not a previously reported USD 32.03.
For each product, selecting options and adding one item reached Printify's own
hosted checkout Contact Information form; item prices matched and checkout
currency was USD. No customer details, order or payment were submitted.
At that check the Navy Hat's external checkout thumbnail showed "No image".
The November 27, 2026 recheck confirmed the corrected Navy thumbnail now loads,
with distinct Navy/Navy / White public mockups and the same USD 24.99 price.
Later customer, shipping and payment steps were not exercised.
Each is now `available` with `productUrlVerified`, `purchaseVerified` and
`priceVerified` explicitly `true`. Dashboard publication alone is never proof
of purchasability. Keep products `coming_soon`/details-only when purchasing
cannot be verified, and withhold prices until their current public values
are verified.
The sweatshirt's public title still contains "Bicycle Kid's"; the site's display
name follows the owner's latest exact wording above.
The site displays USD prices as **$9.99 / $24.99 / $21.99 / From $16.99 / $9.99 / $9.99** for US customers,
while retaining ISO currency metadata. Other currencies retain their appropriate
currency symbols (for example, `CA$` for Canadian dollars).
Categories stay in the configuration but are not repeated on the cards.
Product copy and the compact "Made for the ride. Priced for our families."
mission section follow the owner's approved wording, without donation or
proceeds claims.

The updated youth crewneck was freshly checked on **2026-11-26 (Pacific)**.
Its current colors are **Sport Grey, Royal and Navy**; White is no longer offered.
All fifteen XS-XL/color combinations are purchasable at USD 21.99, down from the
previous USD 24.99. A Sport Grey XS item reached hosted checkout with the matching
price and thumbnail, without submitting customer details, payment or an order.
The staged website uses the current primary Sport Grey mockup, copied unchanged
as `bike-bus-crewneck-youth-sport-grey-34402616.jpg` (2048x2048), with matching
alt text and current color copy. The former white mockup is not rendered.
This correction and the color galleries await publication approval.

#### Color image previews

Optional `gallery` entries in `src/data/shop.ts` contain unique verified color
names and genuine image metadata. The first entry must match the existing featured
image. Currently One Mile has White/Royal, the crewneck has Sport Grey/Royal/Navy,
and Retro has True Navy/Ivory, retaining True Navy as its initial image.
School tees remain single-image cards. The hat now has distinct verified Navy
and Navy / White front mockups. Its existing featured photo is confirmed to be
Navy / White and remains first; the genuine Navy original is stored unchanged
as `bike-bus-chico-trucker-hat-navy-34402305.png` (2000x2000).
Both one-size variants were verified at USD 24.99 on November 27, 2026.
Navy reached hosted checkout with the correct price and a working thumbnail,
without entering customer details, payment or placing an order.

The small shop-only gallery script cycles every 6.5 seconds while its image is
onscreen. Compact named color chips are the only buttons: selecting a color holds
it persistently; selecting that displayed color again explicitly resumes cycling.
Screen-reader-only instructions identify whether colors are cycling or held;
no interaction hint is displayed below the chips.
These are image previews only; the buyer still chooses actual options on Printify. Hover, keyboard focus
within the card, offscreen images and background tabs suspend cycling. Manual
selection holds the color until explicitly resumed. Reduced-motion starts held,
with manual selection and explicit cycling opt-in available through the same chips.
Automatic changes have no live announcements or visual animations.
Alternate originals load only when needed, decode before replacing the current
image and retain a reserved frame. Load failures keep the previous image and
show an explicit retry message. Without JavaScript, the initial photo and product
links work, and gallery controls stay hidden. Image/title/purchase links are
separate from gallery buttons, never nested.

Run `python tests\shop_gallery_browser.py --url http://127.0.0.1:4321` against
the built preview for focused playback/loading/error checks, alongside the
existing shop browser and build tests. No commerce integration or dependency
was added.

The four product mockups from these exact public pages are copied unchanged
under `public/shop/`: `one-mile-bidwell-park-tee-34402078.jpg` (2048x2048),
`bike-bus-chico-trucker-hat-34402305.png` (2000x2000), and
`bike-bus-chico-kids-crewneck-34402616.jpg` (2048x2048), and
`bike-bus-chico-retro-ride-tee-navy-34413817.jpg` (2048x2048).
The Retro Ride Tee image is the front mockup exposed after selecting **True Navy**
on its exact public product page, visually confirmed against the stripe/cyclist artwork.
They are genuine
Printify mockups, not AI imagery, recreated artwork, cropped dashboard thumbnails,
or recommendation images. Dimensions were checked by decoding the actual files.
These are static local assets, not a supplier/API integration.

#### Maintain product details and verify purchase activation

Edit the small typed catalog in **`src/data/shop.ts`** using only the actual
Printify Pop-Up product URLs, mockup assets and details supplied by the owner:

| Field | Required value |
|---|---|
| `id` | Unique real product identifier |
| `name` | Owner-confirmed display name |
| `description` | Verified descriptive copy; no unconfirmed funding or donation claims |
| `image` | `null` until supplied; otherwise `{ src, alt, width, height }` using a genuine local `/...` asset or HTTPS image URL with meaningful alt text and original dimensions |
| `price` | `null` until confirmed; otherwise `{ amount, currency, maxAmount? }`, with a nonnegative major-unit amount and supported ISO currency code. For varying prices, `amount` is the verified minimum and `maxAmount` the verified maximum; a greater maximum adds a "From" prefix |
| `priceVerified` | `false` until the current public price and currency are verified across exposed options; unverified prices and their shipping note are hidden |
| `status` | `coming_soon`, `available`, or `sold-out`, explicitly confirmed rather than inferred |
| `category` | Owner-confirmed category |
| `displayOrder` | Unique positive integer; cards are sorted by this value |
| `productUrl` | `null` until supplied; otherwise the corresponding actual Printify Pop-Up product page using HTTPS, without embedded credentials |
| `productUrlVerified` | `false` until the owner-provided product page has been checked; set `true` only after confirming it belongs to this shop and matches this product |
| `purchaseVerified` | `false` until the actual product page supports choosing its options and proceeding into a real purchase path; this is separate from verifying a details page |

Available products require a supplied mockup. A verified-price flag requires
a supplied price; missing or unverified prices suppress purchasing controls.
Invalid
configuration fails the staged build explicitly instead of displaying guessed
data or a broken purchase link. A valid HTTPS URL is **not** proof of a verified
Printify product page. Confirm the actual owner-supplied link opens the intended
product and agrees with the supplied name, mockup and price before setting
`productUrlVerified: true`. That flag alone does not enable purchasing.
Verification is an explicit editorial approval, not an automated API check.
Changing a URL requires resetting all verification flags and repeating checks.

Verified URLs enable a clickable **"View details"** card, including for
`coming_soon` products. Only `available` products with a verified supplied URL
**and `purchaseVerified: true` and `priceVerified: true`** show
**"Choose options & buy"**. Resolve the
external shop's coming-soon state, verify actual option selection and its
purchase path, then verify current price/currency and update status and
verification flags explicitly. Never submit an order or customer/payment
details as part of checking reachability. If exposed options have different
prices, do not present one variant's price as universal; review the range
before configuring the display.
Coming-soon and sold-out products never have purchasing controls.
The entire linked card is one
accessible anchor, with a styled button-like label rather than a nested button
or a duplicate keyboard stop. Links open in the **same tab**, with or without
JavaScript. Unverified and missing URLs have no link or purchase button.
A details-verification flag without a URL, or purchase verification without a
verified details URL, fails the staged build.
Malformed URLs, unsafe schemes, embedded credentials, onsite purchase URLs,
invalid prices/currencies and incomplete available products are rejected.

**"Shipping calculated at checkout"** appears next to verified prices; it is
not shown when a price is missing or unverified. Option selection, purchases, shipping, tax and
payment and fulfillment happen in the Printify Pop-Up Store, not on Bike Bus
Chico; no Bike Bus Chico website account is needed. No store URL is invented.
Configuration remains provider-independent: there is no supplier API,
Shopify/Fourthwall integration, onsite cart, payment processor or token requirement.
`.env.example` enables only the optional local `SHOP_STAGED` preview.

**Static hosting limitation:** product information is maintained explicitly in
the catalog and updated by rebuilding the website. **Printify product edits do
not automatically update website prices, descriptions, images or availability.**
Edit `src/data/shop.ts`: update `price.amount`/`currency`, `description`, genuine
`image` asset/alt/dimensions, `status` and `productUrl` as appropriate; reset and
recheck verification flags whenever those facts change. Use `coming_soon` or
`sold-out` to remove purchase controls. Final pricing and stock are confirmed
in the external shop. Run checks and publish through the established main ->
Cloudflare Pages workflow after verifying the updated products.

Run the configuration/rendering checks with `npm run test:shop` (Node 22.18+ for
native TypeScript loading), plus `npm run check`. Test-only catalog fixtures
and real Astro output stay in temporary directories, never in `dist/`. The
checks cover safe URLs, explicit verification and availability boundaries,
currency-aware prices, approved production/staged/unpublished indexing rules,
navigation order and preservation of public pages.
They also use the existing Python Playwright + Edge tooling to check synthetic
configured cards on mobile/desktop, single-stop keyboard access, same-tab
navigation, no-JS behavior and shipping notes. The real preview check covers
320/375/390/768/1440px, desktop card/price/button alignment, full-width tap targets,
meaningful lazy-loaded images with reserved dimensions, text contrast, visible
focus, reduced motion, mobile navigation and horizontal overflow. No test product is written to
the real preview or source catalog.
Verify an ordinary `npm run build` with `SHOP_STAGED` unset includes
`dist\shop\index.html` without preview notices or noindex, and omits `dist\review`.
Check production-mode responsive screenshots and keyboard
behavior using the existing Python Playwright + Edge tooling:

```powershell
python tests\shop_browser.py --production --url http://127.0.0.1:4321 --artifacts "$env:TEMP\bike-bus-shop-review"
```

#### Release checklist

- Publication and the Shop navigation link have owner approval.
- Recheck all configured exact public URLs, current variant prices and Add to cart/
  hosted checkout reachability; reset verification flags for any unavailable,
  changed or unverified product. Do not enter customer details or place an order.
- Review Printify's Navy Hat checkout thumbnail mapping; the public sweatshirt
  title is longer than the owner's chosen site display title.
- Leave `SHOP_STAGED` unset; normal builds use the approved persistent
  `site.shopPublished` setting. Do not change DNS, domains or SSL.
- Confirm approved launch output has no staging notice/noindex, includes
  `/shop/` in the sitemap, retains working same-tab product links and passes
  mobile/keyboard checks before publishing through the existing release process.

### 3. Photos

The homepage carousel uses all 11 supplied community photos. Oriented, sRGB,
high-quality WebP derivatives live in **`public/photos/community/`**; the original
JPEGs remain unchanged outside the repository. Derivatives preserve full images,
have a maximum long edge of 1440 pixels, omit EXIF/XMP metadata, and use filenames
containing the first 12 characters of their SHA-256 hash.

| File name | Where it shows |
|---|---|
| `community/community-<hash>.webp` | Homepage carousel immediately below the hero |
| `hero.jpg` | About page photo |

Update **`src/data/gallery.ts`** when adding/replacing carousel images: include the
new content-specific URL, actual dimensions, and descriptive alt text grounded in
the visible photo. Keep referenced files available when replacing them.
The older `ride-*.jpg` files remain available for existing direct links, but are
not duplicated in a second homepage gallery.

`PhotoCarousel.astro` shows uncropped landscape and portrait images in a
scroll-snap row with a styled horizontal scrollbar beneath the images. There are
no Previous/Next buttons and no carousel JavaScript. Focus the photo row and use
the native arrow keys, drag its scrollbar, scroll horizontally, or swipe on touch
screens. These work without JavaScript. There is no automatic rotation.
Noninitial images use native lazy loading with
explicit dimensions. The original gallery's community copy is retained here.

### Homepage promo video

`src/components/PromoVideo.astro` places the uncropped 16:9 promo beside the
homepage headline and CTA, replacing the former hero photo. Mobile stacks the
headline/CTA, video, then carousel. Its versioned poster and two MP4s live in
`public/media/`; the original source file remains unchanged outside the repository.
Desktop uses an original-quality 1080p fast-start remux with copied H264 video
and AAC audio streams: no lossy re-encoding, cadence change, or content trimming.
Both renditions retain the complete promo and its original 32 fps cadence.
Narrow screens and data-conscious playback use a smaller 720p rendition.
Reduced motion disables autoplay, but does not lower resolution after explicit
Play. Save-Data, slow effective connections, or a positive downlink estimate below
1 Mbps disable autoplay and select 720p for manual playback. Missing/unknown
connection information does not force desktop into lower quality. The poster is
generated directly from the original at 1920 x 1080 with high JPEG quality.
Do not overwrite these URLs when replacing media: create new versioned filenames
and update the component.

The native baseline has controls, a poster, and `preload="none"`, with no autoplay.
JavaScript enables two always-visible icon controls at the video's lower-right
corner: Play/Pause and Sound on/off. Their high-contrast translucent navy backing,
44 x 44 pixel touch targets, visible focus, accessible labels, titles, and
event-driven states remain usable by touch and keyboard. Clicking/tapping the
video itself also toggles playback; the separate buttons never double-toggle it.
There is no under-video toolbar or extra caption. Autoplay rejection and genuine
load failures provide visible status text and a working Play/retry control.
Muted autoplay only runs while the video is visible and the page is active.
Reduced motion, Save-Data, and supported slow-connection signals disable autoplay;
visitors can explicitly press Play. Explicit pauses are never undone by scrolling
or returning to the tab, and sound is only enabled by a visitor's gesture.
Active playback rechecks resolution when crossing the mobile/desktop breakpoint,
preserving playback position and sound preference. A paused or offscreen video
does not fetch another rendition on resize; it selects the appropriate one on
the next permitted playback. No download link is promoted, including in fallback
markup. Browsers without enhancement retain native playback controls; supported
browsers suppress their download item via `controlslist="nodownload"`. This only
removes download UI, not the ability to save publicly playable media. No source
files are removed or reduced in quality as part of the control simplification.

No unverified captions or audio description are supplied. Before production
publication, review the actual soundtrack for speech and provide verified captions
if needed. The initial video implementation is for local review only; publishing
requires separate approval. Each file is below Cloudflare Pages' 25 MiB asset limit.

Optional browser regression checks use an already-installed Python Playwright
and Microsoft Edge, without adding application dependencies. After building
and starting `npm run preview -- --host 127.0.0.1 --port 8778`, run:

```powershell
python tests\promo_video_browser.py --url http://127.0.0.1:8778 --artifacts "$env:TEMP\bike-bus-video-review"
```

The checks cover responsive full-frame layout, real playback/control events,
keyboard interaction, sound/loop state, reduced motion, simulated connection and
page-visibility signals, autoplay rejection, media errors, and native no-JS playback.
The same suite verifies hero/gallery placement, all carousel images, button-free
scrolling, focus, native touch scrolling and JavaScript-disabled content. Screenshots and
JSON results go to the selected artifact directory, not the site.

School discovery, route facts, public map access, local links, logo proportions,
responsive layouts, and no-JS school navigation are checked separately:

```powershell
python tests\school_pages_browser.py --url http://127.0.0.1:8778 --artifacts "$env:TEMP\bike-bus-school-review"
```

### 4. Route maps & optional PDF

Store route maps in **`public/routes/`** and set each route's `mapImage` in
`src/data/routes.ts` to the current file:

| File name | What it is |
|---|---|
| `hancock-park-map-3b93b79529e3.png` | Current Hancock Park route map |
| `west-chico-map-6832c28e94a5.png` | Current two-branch West Chico route map |
| `parkview-map-61d79e1a6e69.png` | Supplied Parkview map, unchanged at 1680 × 1268 |
| `hancock-park-route.pdf` | A downloadable/printable route sheet |

All three routes have static map images with full-size and download links. The
Parkview PNG is a byte-for-byte copy of the supplied screenshot; its endpoints,
labels, and full frame are unchanged. No printable PDF is currently included; the download
link appears only when the corresponding PDF is present. Maps show geography;
the stop list generated from `src/data/routes.ts` is the schedule reference.
Keep map screenshots uncropped with their original aspect ratios and visible
attribution. Each route page offers the full-size image and a PNG download for
static/print use. To avoid duplicate maps and long pages, interactive maps are
links only: a compact **Live map** segment appears beneath **This week's ride**
in the ride-summary sidebar (stacked above the stop list on mobile). CCDS routes
use the shared public viewer configured by `routeMapViewerUrl` in
`src/data/site.ts`; Parkview uses its own `mapViewerUrl` in the route data.
There are no embedded map iframes or edit links.

When replacing a map, use a new filename containing the first 12 lowercase
characters of its SHA-256 hash, then update `mapImage`, `mapWidth`, and `mapHeight`.
Images can remain cached in browsers for four hours, so overwriting an existing
filename can leave families seeing old artwork. Full-size and download links
automatically use `mapImage`; old files may remain for older direct links.

West Chico has two neighborhood branches. Its confirmed Warner St. Orchard
departure is 7:50 AM, both branches meet at the flashing sign at 8:00 AM, and
arrive at school by 8:15 AM. The other branch's starting point and departure
time are not published until confirmed. `startLabel` and `scheduleNote` make
this distinction explicit; do not apply the Warner departure to both branches.

### 5. Rider Bold brand assets

The approved Path 3 identity lives in **`public/brand/path3/`**. Header and footer
logos and the wide wheel-pattern banner are exact original kit SVGs. Do not
recolor, distort, or redraw them. The homepage callout uses the wide banner as a
cover/no-repeat background, with a compact navy text backdrop and a separate
cream button; it does not use a repeating square tile or a circular badge.

Lilita One headlines, Montserrat ExtraBold labels, and Inter body text are
self-hosted under `public/brand/path3/fonts/`, alongside their OFL license notices.
`social.png` uses the original logo proportionally on a 1200 x 630 warm-white
canvas. The favicon uses the original standalone color rider SVG at the versioned
`/brand/path3/rider-favicon-v2.svg` URL; the old badge asset is retained but no longer
linked. Site colors and responsive
layouts are defined in `src/styles/global.css`.

---

## Publishing to the internet (Cloudflare Pages)

This site is designed for **[Cloudflare Pages](https://pages.cloudflare.com)**, which
hosts sites like this for free.

**The short version:**

1. Put this project in a **GitHub** repository (a free code-storage account).
2. In Cloudflare Pages, choose **Create a project → Connect to Git** and pick that repo.
3. When it asks for build settings, use:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Click deploy. Cloudflare builds the site and gives you a live web address.
5. In Cloudflare, add your custom domain **bikebuschico.org** under the project's
   **Custom domains** tab and follow the prompts.

The existing project is **bike-bus-chico**, connected to
**elovelin/bike-bus-chico**. Its production branch is **main**. Push a feature
branch, check its Cloudflare Pages build, and merge normally into `main` to
publish. Do not change DNS or the Pages configuration for ordinary site updates.
Verify the Cloudflare check and the actual custom domain after merging; a push
alone is not proof of publication. Keep the previous production commit as a
rollback reference and use a normal revert commit if a rollback is needed.

---

## Editing with GitHub Copilot

You don't have to hand-edit these files if you'd rather describe what you want.
Copilot can make the change for you. Some prompts that work well:

- *"In `src/data/site.ts`, update the contact email or navigation label."*
- *"Add a new forming route to `src/data/routes.ts` for Chico Junior High that meets
  Thursdays, leaving at 7:45am and arriving 8:10am, with stops at Bidwell Park and
  1st & Flume."*
- *"Change the status of the Hancock Park route to paused."*
- *"Update the homepage headline in `src/components/HomePage.astro` to say '…'."*

Always **preview with `npm run dev`** after a change to make sure it looks right.

---

## Folder map (so you know where things live)

```
website/
├─ public/            ← Photos, maps, and files that get served as-is
│  ├─ photos/         ← Hash-versioned carousel derivatives and About photo
│  └─ routes/         ← Hash-versioned map images, optional route PDFs
├─ src/
│  ├─ data/
│  │  ├─ site.ts      ← ★ Site name, links, menu, calls-to-action
│  │  ├─ gallery.ts   ← Carousel image URLs, dimensions, and alt text
│  │  └─ routes.ts    ← ★ All bike bus routes & schedules
│  ├─ pages/          ← One file per page of the site
│  ├─ components/     ← Reusable building blocks (header, footer, cards…)
│  ├─ layouts/        ← The shared page frame
│  └─ styles/         ← Colors, fonts, spacing
├─ package.json       ← Project settings (rarely touched)
└─ README.md          ← This file
```

The two files marked ★ are the ones you'll edit most.

---

## Quick reference

| I want to… | Do this |
|---|---|
| Preview the site | `npm run dev`, open http://localhost:4321/ |
| Build for publishing | `npm run build` |
| Type-check the site | `npm run check` |
| Change email/navigation | Edit `src/data/site.ts` |
| Add or edit a route | Edit `src/data/routes.ts` |
| Add carousel photos | Generate versioned, metadata-free derivatives; update `src/data/gallery.ts` |
| Add the route map/PDF | Drop files in `public/routes/` |
| Publish a change | Merge into `main`, then verify Cloudflare and bikebuschico.org |

---

*Built with care for the families of Chico. Ride. Connect. Start one.* 🚲
