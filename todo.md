# ESSAI improvement todo

These items are planned, not implemented by creating this checklist. See [plan.md](plan.md) for scope and acceptance criteria.

## தற்போதைய நிலை

பொதுவான WhatsApp தொடர்பு, வீட்டு வகைகளின் பட்டியல், முகவரி மற்றும் map-search இணைப்பு ஏற்கனவே உள்ளன. கீழேயுள்ள பட்டியலில் முடிந்த மற்றும் மீதமுள்ள வேலைகள் உள்ளன. அடுத்த வேலையைத் தேர்ந்தெடுத்த பிறகு அதன் திட்டத்தையும் முடிவுகளையும் [plan.md](plan.md)-ல் பதிவு செய்யவும்.

## 1. Viewing enquiry

- [x] Add a prominent "Book a viewing" WhatsApp enquiry action using the existing helper and contact number.
- [x] Verify the prepared link and message, keyboard activation, and responsive placement.
- [ ] உண்மையான சாதனத்தில் புதிய WhatsApp tab திறந்து சரியான உரையைக் காட்டுகிறதா உறுதிப்படுத்தவும்.

## 2. Residence comparison

- [x] Compare the existing verified two- and three-bedroom details responsively.
- [x] Verify approximate sizes and shared features against `src/data/project.ts`.
- [ ] Add approved floor plans only if supplied and mapped to the correct residence types.

## 3. Location

- [x] Improve the presentation of the existing verified address and map-search link.
- [x] Use the supplied Google Maps road link as an interim location reference.
- [ ] Confirm the exact location using an approved pin; Google Maps currently returns a partial match for the supplied address.
- [ ] Add landmarks, coordinates, distances, or travel times only after confirmation.

## 4. Gallery and branding

- [ ] Obtain the official logo and approved new photographs with accurate descriptions.
- [ ] Incorporate approved assets while preserving accessible gallery filters and lightbox behavior.

## 5. Media performance

- [x] Measure existing image transfer sizes and rendering before making changes.
- [x] Create and verify optimized exterior image derivatives without overwriting originals.
- [x] Check visual quality, local responsive rendering and gallery behavior.
- [x] Add and verify smaller responsive exterior image variants for mobile.
- [x] Verify responsive image loading on a locally served GitHub Pages export.
- [x] After an approved deployment, verify the live GitHub Pages site.

## 6. Video captions

- [ ] Obtain a human-verified transcript or audio description, language, and timings for the original video; no transcript is currently available.
- [ ] Add and verify a local captions track with native controls and the existing audio fallback.
- [ ] Verify captions on mobile and desktop and under the GitHub Pages base path.
