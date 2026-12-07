# Image sources and replacements

The original images for the Service Ecosystem (Ecosystem, Train, Produce, Digitise, Assure, and Connect) and Joyce Gema have been restored. Africa-focused Pexels photos are used for the About, Team, and Contact page headers and the home-page CTA background; the Founder header uses an illustrative photo (see the hero table below); Joyce’s portrait stays in the page body.

The Pexels assets are illustrative stock photos, not TradeCare client or project documentation. Keep named staff portraits and project evidence separate from stock imagery.

## Pexels assets

| Local file | Used for | Photographer and source |
|---|---|---|
| `public/images/african-agriculture/kenya-farmland-aerial.jpg` | Not currently used in site mappings | Vince Pictures · [Mau Narok farms, Kenya](https://www.pexels.com/photo/aerial-view-of-patchwork-farms-in-mau-narok-kenya-30255157/) · 7937×5669 |
| `public/images/african-agriculture/african-field-worker.jpg` | About page header | Stephanie Bujiriri · [Woman farming in an African landscape](https://www.pexels.com/photo/woman-farming-in-african-landscape-with-volcano-36683210/) · 4892×3256 |
| `public/images/african-agriculture/nigerian-tomato-farmer.jpg` | Contact page header | Achor David · [Farmer with fresh tomatoes, Kaduna, Nigeria](https://www.pexels.com/photo/smiling-nigerian-farmer-with-fresh-tomatoes-34705724/) · 5472×3648 |
| `public/images/african-agriculture/nigeria-crop-inspection.jpg` | Team page header | mk_photoz · [Farmer inspecting crops, Nigeria](https://www.pexels.com/photo/african-farmer-inspecting-crops-in-field-34411687/) · 3200×2560 |
| `public/images/african-agriculture/nigeria-market-sorting-onions.jpg` | Not currently used in site mappings | Nannawa Badiya · [Vendor sorting onions, Maiduguri, Nigeria](https://www.pexels.com/photo/african-market-scene-with-vendor-sorting-onions-35255685/) · 4089×2713 |
| `public/images/african-agriculture/nigeria-tomato-harvest.jpg` | Home-page CTA background | Achor David · [Tomato harvest, Nigeria](https://www.pexels.com/photo/african-farmers-harvesting-tomatoes-in-nigeria-34705725/) · 5472×3648 |

All six images are distributed under the [Pexels License](https://www.pexels.com/license/). Photographer and source links are recorded here for reference.

## Images intentionally retained

- Founder and staff portraits remain tied to the people named on the Team page; do not replace them with unrelated stock models. Joyce uses `/images/team/1.png`, including the Founder page header.
- Project case-study and nutrition-garden photos remain tied to specific work. Replace them only with approved, high-resolution TradeCare photos, or clearly label any stock replacement as illustrative.

The original YouTube link is not embedded, so no video assets are present.

## Page-header (hero) photos

Every page except the home page now has a hero photo matched to what the page covers. The paths live in `HERO_IMG` in `src/lib/site.ts`. The files go in `public/images/heroes/`; download them with `npm run images:heroes` (script: `scripts/fetch-hero-images.mjs`). All are Pexels photos under the [Pexels License](https://www.pexels.com/license/) and are illustrative, not TradeCare documentation.

| Page | Local file | Pexels photo |
|---|---|---|
| About | `heroes/about-women-farmers-harvest.jpg` | [31537320](https://www.pexels.com/photo/31537320/) · women harvesting tea with baskets |
| Founder | `heroes/founder-woman-farmer-harvest.jpg` | [15897037](https://www.pexels.com/photo/15897037/) · woman farmer harvesting (not a photo of Joyce) |
| Team | `heroes/team-farmers-in-field.jpg` | [36846173](https://www.pexels.com/photo/36846173/) · farm team in the field |
| Contact | `heroes/contact-partnership-handshake.jpg` | [13116381](https://www.pexels.com/photo/13116381/) · partners shaking hands, Lusaka |
| Impact (projects) | `heroes/impact-coffee-harvest.jpg` | [34792534](https://www.pexels.com/photo/34792534/) · women picking coffee |
| Service Ecosystem | `heroes/ecosystem-farm-to-market-loading.jpg` | [36874145](https://www.pexels.com/photo/36874145/) · cabbages loaded onto a truck for market |
| Privacy, Terms, Cookies | `heroes/legal-signing-documents.jpg` | [8815843](https://www.pexels.com/photo/8815843/) · signing documents |
| Tradecare Academy | `african-agriculture/nigeria-crop-inspection.jpg` | already in the repo · farmer examining crops in the field |
| Zao Safi | `heroes/zaosafi-avocado-harvest.jpg` | [10551974](https://www.pexels.com/photo/10551974/) · crate of harvested avocados |
| Farm Data Pod | `heroes/farmdatapod-farmer-tablet.jpg` | [17797257](https://www.pexels.com/photo/17797257/) · farmer checking mangoes with a tablet |
| T-Cert | `heroes/tcert-quality-sorting.jpg` | [8877381](https://www.pexels.com/photo/8877381/) · quality-control sorting line |
| Tradecare Market | `heroes/market-produce-crates.jpg` | [36853837](https://www.pexels.com/photo/36853837/) · crates of produce ready for distribution |

Project case pages keep their own project photos in the header.

## AI-generated images replaced

The AI-generated images are no longer used anywhere on the site. The files are still in `public/images/` and can be deleted.

| AI image (no longer used) | Was used for | Replaced with |
|---|---|---|
| `background/investors_background_image_description.png` | Home hero first slide, default page header, project fallback | `african-agriculture/kenya-farmland-aerial.jpg` |
| `academy_training_field_1793344044305.jpg` | Academy lead on Team page, IDH case | `african-agriculture/nigeria-crop-inspection.jpg` |
| `zao_safi_harvest_1793344045547.jpg` | Zao Safi lead, Dutch Embassy case | `heroes/zaosafi-avocado-harvest.jpg` |
| `farm_data_pod_digital_1793344046730.jpg` | Farm Data Pod lead | `heroes/farmdatapod-farmer-tablet.jpg` |
| `tcert_inspection_audit_1793344046749.jpg` | T-Cert lead | `heroes/tcert-quality-sorting.jpg` |
| `market_export_packhouse_1793344064517.jpg` | Market lead, FPEA case | `heroes/market-produce-crates.jpg` |
| `background/farmer_background_image.png` | Farm Data Pod card (Service Ecosystem) | `heroes/farmdatapod-farmer-tablet.jpg` |
| `background/consumer_background_image.png` | T-Cert card (Service Ecosystem) | `heroes/tcert-quality-sorting.jpg` |

No free stock photo of an African farmer-training session was found, so Academy uses a field photo for now. A real TradeCare Academy training photo would be the best replacement.

The five home-page product slides (Train, Produce, Digitise, Assure, Connect) were later switched back to their original images on request, so those five files are still in use there and should not be deleted.
