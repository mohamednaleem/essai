# ESSAI improvement todo

These items are planned, not implemented by creating this checklist. See [plan.md](plan.md) for scope and acceptance criteria.

## தற்போதைய நிலை

பொதுவான WhatsApp தொடர்பு, வீட்டு வகைகளின் பட்டியல், முகவரி மற்றும் உறுதிப்படுத்தப்பட்ட Google Maps place இணைப்பு ஏற்கனவே உள்ளன. கீழேயுள்ள பட்டியலில் முடிந்த மற்றும் மீதமுள்ள வேலைகள் உள்ளன. அடுத்த வேலையைத் தேர்ந்தெடுத்த பிறகு அதன் திட்டத்தையும் முடிவுகளையும் [plan.md](plan.md)-ல் பதிவு செய்யவும்.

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
- [x] Use the exact Google Maps place link confirmed by the user for ESSAI Apartments.
- [ ] Confirm whether the user wants a third-party interactive map embed; the current page shows an illustration and links to Google Maps.
- [ ] Confirm the contact number shown on the Google Maps listing against the website numbers before changing either.
- [ ] Add landmarks, coordinates, distances, or travel times only after confirmation.

## 4. Gallery and branding

- [x] Obtain the user-selected logo and supplied images; identify enhanced or staged imagery as illustrative.
- [x] Incorporate the supplied assets while preserving gallery filters and keyboard-accessible lightbox behavior.
- [x] Try a warm ivory header with the transparent logo, and verify navigation on mobile and desktop.
- [x] Add and verify gallery lightbox zoom controls, keyboard movement, and touch-emulated image panning.
- [x] Add pinch zoom and verify two-finger gestures with browser touch emulation.
- [x] Hide lightbox scrollbars while preserving image panning and background scroll restoration.
- [x] Use larger responsive hero variants generated from the supplied original files.
- [x] Replace the developer-section placeholder with the existing ESSAI logo as requested.
- [ ] Confirm hero visual quality and image choices with the user on their devices; hero originals are 1,086–1,468 pixels wide.
- [ ] Check gallery pinch zoom and touch panning on physical mobile devices.
- [ ] Get user feedback on the warm ivory header and logo presentation.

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

## 7. Client handover review

- [x] Fix reproduced FAQ intent, enquiry whitespace validation and keyboard-focus issues; remove redundant CSS rules.
- [x] Remove the 25 unused old original and optimized images approved by the user; preserve the current image set and video.
- [x] Run typecheck, focused browser checks and an approved isolated GitHub Pages export for the current changes.
- [ ] Verify gallery gestures, WhatsApp handoff and presentation on physical devices; obtain video captions and resolve the location/contact questions above.
- [ ] Verify the approved deployment on the live GitHub Pages site.
