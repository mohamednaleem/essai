# ESSAI website improvement plan

## Goal and constraints

Make it easier for visitors to understand ESSAI and enquire about a viewing while preserving its existing luxury identity, static GitHub Pages deployment, original media, and verified project information. These are proposed phases, not authorization to implement everything at once.

## Current starting point

- The site already has a hero slider, promotional video, residence descriptions, filterable gallery, location section, contact form, FAQ assistant, and WhatsApp enquiry links.
- Project facts and the WhatsApp helper live in `src/data/project.ts`. The location section currently links to a map search using the supplied address.
- GitHub Pages serves a static export under `/essai`; images are not server-optimized there. The original video and a compatible audio fallback are in `public/videos/`.

## Priorities

### 1. Viewing enquiry

- Add a prominent, accessible "Book a viewing" action that opens WhatsApp through the existing helper with a prepared viewing enquiry.
- Present this as a request to the sales team, not a confirmed reservation. Keep the existing contact and WhatsApp flows working.
- Verify the destination, message, keyboard access, and mobile/desktop placement without introducing a booking backend.

#### தேர்ந்தெடுத்த பணி: செயல்படுத்தும் திட்டம்

- இரண்டு hero slides-லயும் தெளிவாகத் தெரியும் "Book a viewing" இணைப்பைச் சேர்க்கவும். ஏற்கனவே உள்ள residence, enquiry, video இணைப்புகள் தொடர்ந்து வேலை செய்ய வேண்டும்.
- `src/data/project.ts`-ல் இருக்கும் `whatsappHref` மற்றும் தொடர்பு எண்ணைப் பயன்படுத்தி, வீடு பார்க்க நேரம் கேட்கும் செய்தியை WhatsApp-ல் திறக்கவும். முன்பதிவு உறுதியாகிவிட்டதாகக் காட்டவோ கூடுதல் விவரங்களைச் சேகரிக்கவோ கூடாது.
- Keyboard, சிறிய mobile, tablet, desktop ஆகியவற்றில் பொத்தான், slide controls, floating controls ஒன்றையொன்று மறைக்காமல் இருப்பதைச் சோதிக்கவும். WhatsApp எண்ணும் செய்தியும் சரியா என்பதைப் பார்க்கவும்.
- `npm run typecheck` மற்றும் தொடர்புடைய browser சோதனைகளை மட்டும் இயக்கவும். முடிவுகளையும் மீதமுள்ளவற்றையும் கீழே பதிவு செய்து, சரிபார்த்த டூடூ உருப்படிகளை மட்டும் முடிந்ததாகக் குறிக்கவும்.

### 2. Residence comparison

- Present the existing two- and three-bedroom types side by side on larger screens and in a readable stacked layout on small screens.
- Reuse `residences` and its approximate sizes and details. Do not imply availability or add prices. Add floor plans only after approved assets and their mappings are supplied.
- Verify content against project data, including approximate units, and check narrow-screen layout.

#### தேர்ந்தெடுத்த பணி: செயல்படுத்தும் திட்டம்

- ஏற்கனவே இருக்கும் residence பட்டியலையே comparison cards-ஆக மாற்றவும்; புதிதாக இன்னொரு section அல்லது duplicate தகவல்கள் சேர்க்க வேண்டாம்.
- Desktop மற்றும் tablet-ல் இரண்டு cards பக்கத்துப் பக்கமாகவும், சிறிய mobile-ல் ஒன்றன்பின் ஒன்றாகவும் காட்டவும். Existing enquiry links-ஐப் பாதுகாக்கவும்.
- `src/data/project.ts`-ல் உள்ள approximate sizes மற்றும் விவரங்களை அப்படியே பயன்படுத்தவும். Floor plans, விலை, availability போன்ற புதிய தகவல்களைச் சேர்க்க வேண்டாம்.
- `src/app/globals.css`-ல் தேவையான layout மாற்றங்களைச் செய்து, `npm run typecheck` மற்றும் focused browser checks மூலம் content, enquiry links, keyboard access, responsive layout மற்றும் overflow-ஐச் சரிபார்க்கவும்.

### 3. Location

- Improve the clarity of the existing address and map-search link, subject to a suitable privacy-conscious design.
- Add coordinates, landmarks, distances, or travel times only after they are confirmed. Do not infer a precise map pin from an unverified address.
- Verify the map destination, accessible link text, and mobile layout.

#### தேர்ந்தெடுத்த பணி: செயல்படுத்தும் திட்டம்

- ஏற்கனவே உள்ள location section-ல address மற்றும் road proximity-ஐத் தனித்தனியாக, தெளிவாகக் காட்டவும். இரண்டுக்கும் `src/data/project.ts`-ல் இருக்கும் தகவல்களையே பயன்படுத்தவும்.
- தற்போதைய Google Maps address-search link-ஐப் பாதுகாக்கவும். அது exact verified pin அல்ல என்பதைத் தெளிவாகக் குறிப்பிடவும்; decorative location illustration-ஐ உண்மையான map போலக் காட்ட வேண்டாம்.
- புதிய coordinates, landmarks, travel times அல்லது external map embed சேர்க்க வேண்டாம். Exact location உறுதிப்படுத்தப்பட்ட பிறகு மட்டுமே அவற்றைச் சேர்க்கலாம்.
- `src/app/page.tsx`, `src/app/globals.css`-ல் தேவையான மாற்றங்களைச் செய்து, `npm run typecheck`, map URL, keyboard focus, mobile/desktop layout மற்றும் overflow ஆகியவற்றைச் சரிபார்க்கவும்.

#### பயனர் தந்த தற்காலிக map link

- பயனர் தந்த Google Maps link-ஐ `src/data/project.ts`-ல் வைத்துப் பயன்படுத்தவும்; Google Maps-ல் அது Welisara Watta 1st Lane road-ஐக் காட்டுகிறது, உறுதிப்படுத்தப்பட்ட building pin அல்ல.
- `src/app/page.tsx`-ல் link label மற்றும் அருகிலுள்ள விளக்கத்தை road link-க்கு ஏற்றவாறு மாற்றவும். Exact building location-ஐ developer-உடன் உறுதிப்படுத்த வேண்டும் என்ற குறிப்பைப் பாதுகாக்கவும்.
- URL, Maps destination, keyboard focus, responsive layout மற்றும் typecheck-ஐச் சரிபார்க்கவும். புதிய landmarks அல்லது embed சேர்க்க வேண்டாம்.

#### தேர்ந்தெடுத்த பணி: பயனர் உறுதிப்படுத்திய map pin

- பயனர் வழங்கிய Essai Apartment Google Maps place link-ஐ location button மற்றும் footer address-ல் பயன்படுத்தவும். Road-only மற்றும் pin உறுதிப்படுத்தப்படவில்லை என்ற பழைய குறிப்புகளை அகற்றவும்; புதிய landmarks, travel times அல்லது map embed சேர்க்க வேண்டாம்.
- `src/data/project.ts`, `src/app/page.tsx`, project notes மாற்றவும். URL, accessible labels மற்றும் responsive layout-ஐச் சரிபார்க்கவும்.

#### Map pin முடிவு

- பயனர் exact location என்று உறுதிப்படுத்திய Essai Apartment Google Maps place link, location button மற்றும் footer address-ல் சேர்க்கப்பட்டது. பழைய road-only விளக்கம் நீக்கப்பட்டது; address மற்றும் contact விவரங்கள் மாற்றப்படவில்லை.
- Local browser-ல் இரண்டு links-லும் பயனர் வழங்கிய URL மற்றும் accessible labels சரிபார்க்கப்பட்டன. 320, 375, 768, 1440px அகலங்களில் map button மற்றும் horizontal overflow சோதிக்கப்பட்டது. Google Maps destination-ஐ இந்த முறை தனியாகத் திறந்து சோதிக்கவில்லை.

### 4. Gallery and branding

- Incorporate the official logo and new photographs when supplied and approved. Retain the current gallery filters and accessible lightbox behavior.
- Categorize and caption images only when the depicted rooms or facilities are known; do not present unverified facilities as completed.
- Verify responsive images, alternative text, filters, keyboard navigation, and lightbox behavior.

#### தேர்ந்தெடுத்த பணி: புதிய images மற்றும் logo

- பயனர் கொடுத்த 21 property images-ஐ gallery-யில் பயன்படுத்தவும்; தேர்ந்த transparent glossy logo-ஐ header மற்றும் footer-ல் காட்டவும். ஐந்து hero slides மட்டும் இருக்க வேண்டும். பழைய photos website-ல் காட்டப்படாது; அவற்றின் original மற்றும் optimized files பாதுகாக்கப்படும்.
- சில images digitally enhanced அல்லது staged என பயனர் தெரிவித்ததால், உறுதி செய்யப்படாத தனித்தனி images-க்கு actual status ஊகிக்காமல், hero மற்றும் gallery-ல் images illustrative என்றும் details மாறலாம் என்றும் தெளிவாகக் காட்டவும். Rooftop facility completion/operation பற்றி புதிய claim வேண்டாம்.
- புதிய PNG originals-ஐ மாற்றாமல், source resolution-ஐ விடப் பெரிதாக்காத responsive WebP copies உருவாக்கவும். Video poster-ஐ புதிய image-க்கு மாற்றலாம்; original video, user-initiated playback மற்றும் audio fallback மாறக்கூடாது.
- `src/data/project.ts`, header, hero, gallery, video poster மற்றும் தொடர்புடைய styles-ஐ மாற்றி, mobile/desktop layout, 5 slide controls, gallery/filter/lightbox, logo, performance, typecheck மற்றும் GitHub Pages base paths சரிபார்க்கவும். Full build/deploy அனுமதி இல்லாமல் செய்ய வேண்டாம்.

#### செய்த வேலை மற்றும் சோதனை

- தேர்ந்த logo header/footer-ல் சேர்க்கப்பட்டது; 5 hero slides மற்றும் 21 gallery images பயன்படுத்தப்பட்டன. Hero, gallery, lightbox மற்றும் video preview-ல் illustrative குறிப்பு உள்ளது. பழைய repository media files மற்றும் original video மாற்றப்படவில்லை.
- `src/data/project.ts`, `src/components/site-header.tsx`, `src/components/hero-slider.tsx`, `src/components/project-gallery.tsx`, `src/components/experience-video.tsx`, `src/app/page.tsx`, `src/app/globals.css` மற்றும் `public/images/approved-2026/` மாற்றப்பட்டன. Documentation இங்கும் `todo.md`-லும் புதுப்பிக்கப்பட்டது.
- 21 PNG source images மொத்தம் 30,624,562 bytes; source width-ஐ விடப் பெரிதாக்காத 42 WebP responsive copies மொத்தம் 2,006,766 bytes. Transparent logo-க்கு தனி lossless WebP (251,224 bytes). Source images 768–1,053 pixels அகலம்; பெரிய desktop-ல் clarity-ஐ user review செய்ய வேண்டும்.
- `npm run typecheck`, `git diff --check`, 42 image width descriptors மற்றும் local/`/essai` URL-to-file checks pass ஆனது. Production Pages export இந்த மாற்றத்துக்காக இயக்கப்படவில்லை.
- Local browser-ல் 320, 375, 768, 1440px அகலங்களில் ஐந்து slide controls, content overlap மற்றும் horizontal overflow சோதிக்கப்பட்டன. Gallery category counts, lightbox keyboard navigation/Escape, logo loading, reduced-motion slide selection மற்றும் video user-initiated playback/native controls சோதிக்கப்பட்டன. Video unmuted நிலையில் play ஆனது; உண்மையான audible sound மற்றும் fullscreen தனியாகச் சோதிக்கப்படவில்லை.
- Original attachments மற்றும் பழைய repository images பாதுகாக்கப்பட்டுள்ளன. அந்த நேரத்தில் user device visual review, exact map pin, verified captions மற்றும் real-device WhatsApp check தேவைப்பட்டன. Commit/push/deploy செய்யப்படவில்லை.

#### தேர்ந்தெடுத்த பணி: warm ivory header

- Header-ஐ page top-ல் சற்று transparent warm ivory-ஆகவும், scroll செய்யும்போது solid ivory-ஆகவும் மாற்றவும். Header logo-வின் white box-ஐ நீக்கவும்; dark footer-ல் logo visibility பாதிக்காமல் பாதுகாக்கவும்.
- Desktop links, enquiry action மற்றும் mobile menu button-க்கு light background-ல் தெரியும் dark colors பயன்படுத்தவும். Mobile menu panel, navigation behavior, fixed header மற்றும் scroll progress மாறக்கூடாது.
- `src/components/site-header.tsx`, `src/app/globals.css` மற்றும் இந்த documentation மட்டும் மாற்றவும். Mobile/desktop, top/scrolled states, logo/menu contrast, keyboard focus, reduced motion மற்றும் horizontal overflow-ஐச் சோதிக்கவும்; typecheck இயக்கவும்.

#### Header மாற்றத்தின் முடிவு

- Header logo-வின் white box நீக்கப்பட்டது. Page top-ல் 96% opacity warm ivory header; scroll செய்ததும் solid ivory. Dark footer-ல் logo visibility-க்காக white background தக்கவைக்கப்பட்டது.
- Desktop links மற்றும் mobile menu button dark color-க்கு மாற்றப்பட்டன; mobile panel dark background-ல் light text-ஐத் தக்கவைக்கிறது. Logo asset, fixed positioning, navigation links மற்றும் progress bar மாற்றப்படவில்லை.
- `npm run typecheck`, `git diff --check` pass. Local browser-ல் 320, 375, 768, 1440px அகலங்களில் top/scrolled header, logo loading மற்றும் horizontal overflow சோதிக்கப்பட்டன. Mobile menu keyboard open/Escape, focus indicator, reduced-motion மற்றும் mobile/desktop தோற்றமும் சோதிக்கப்பட்டது.
- User device-ல் header மற்றும் logo presentation பற்றிய feedback தேவை. Build, commit, push அல்லது deployment செய்யப்படவில்லை.

#### தேர்ந்தெடுத்த பணி: gallery image zoom

- ஏற்கனவே உள்ள gallery lightbox-ல் image zoom in, zoom out, reset controls சேர்க்கவும். பெரிதாக்கிய image-ன் வெவ்வேறு பகுதிகளை touch, mouse மற்றும் keyboard மூலம் பார்க்க முடியும்; slide மாறும்போது zoom reset ஆக வேண்டும்.
- Existing gallery filters, previous/next, Escape, captions மற்றும் responsive images-ஐப் பாதுகாக்கவும். Image originals, dependencies அல்லது business content மாற்ற வேண்டாம்; source resolution-ஐ விட புதிய detail உருவாகாது.
- `src/components/project-gallery.tsx`, `src/app/globals.css` மற்றும் project notes-ல் மட்டும் தேவையான மாற்றங்கள் செய்யவும். Mobile/desktop layout, keyboard, touch emulation, zoom reset, gallery navigation, overflow மற்றும் typecheck சரிபார்க்கவும்.

#### Gallery zoom முடிவு

- Lightbox-ல் 100%, 150%, 200% zoom in/out மற்றும் reset buttons சேர்க்கப்பட்டன. Zoom செய்த image-ஐ scroll, touch drag மற்றும் image-க்கு keyboard focus கொடுத்து arrow keys மூலம் நகர்த்தலாம். Slide மாற்றினால் zoom reset ஆகும்; zoom நேரத்தில் swipe/arrow slide navigation தற்காலிகமாக நிறுத்தப்பட்டு, reset செய்ததும் திரும்பும்.
- `src/components/project-gallery.tsx`, `src/app/globals.css`, `plan.md`, `todo.md` மாற்றப்பட்டன. புதிய package சேர்க்கப்படவில்லை; images அல்லது originals மாற்றப்படவில்லை.
- Local browser-ல் controls, keyboard movement, filtered gallery, next image, Escape, reopen, mouse wheel, reduced motion மற்றும் horizontal/vertical touch emulation சோதிக்கப்பட்டன. 320×568, 375×800, 768×900, 1440×800 அளவுகளில் controls/caption overlap மற்றும் horizontal overflow இல்லை.
- `npm run typecheck` மற்றும் `git diff --check` pass ஆனது.
- Physical mobile touch test இன்னும் செய்யப்படவில்லை; pinch-to-zoom சேர்க்கப்படவில்லை. அதிக zoom-ல் clarity source image resolution-ஐப் பொறுத்தது. Build/deploy செய்யப்படவில்லை.

#### தேர்ந்தெடுத்த பணி: gallery pinch zoom

- Gallery lightbox image-ல் இரண்டு விரல்களால் pinch in/out செய்ய அனுமதிக்கவும்; zoom limits மற்றும் ஏற்கனவே உள்ள zoom buttons, touch pan, slide swipe, keyboard navigation, Escape ஆகியவற்றைப் பாதுகாக்கவும்.
- `src/components/project-gallery.tsx`, தேவையான styles மற்றும் project notes-ல் மட்டும் மாற்றவும். Realistic two-touch emulation, single-touch pan/swipe, zoom controls, slide reset, mobile/desktop layout, typecheck ஆகியவற்றைச் சோதிக்கவும். Actual device இல்லாவிட்டால் அதைப் பதிவு செய்யவும்.

#### Pinch zoom முடிவு

- Gallery image-ல் இரண்டு விரல்களால் 100–200% pinch in/out சேர்க்கப்பட்டது; இரண்டு விரல்களின் நடுப்பகுதியை மையமாக வைத்துப் படத்தை நகர்த்துகிறது. Existing zoom buttons, touch pan, single-finger slide swipe மற்றும் keyboard controls தக்கவைக்கப்பட்டன.
- `src/components/project-gallery.tsx`, `src/data/project.ts`, `src/app/page.tsx`, `plan.md`, `todo.md` மாற்றப்பட்டன. Browser touch emulation-ல் pinch in/out, image pan, slide swipe, button/reset, keyboard movement, Escape மற்றும் page zoom மாறாதது சோதிக்கப்பட்டன. `npm run typecheck`, `git diff --check` pass ஆனது.
- Physical Android/iOS device-ல் pinch மற்றும் pan இன்னும் சோதிக்கப்படவில்லை; user device check தேவை. Build, commit, push அல்லது deployment செய்யப்படவில்லை.

#### தேர்ந்தெடுத்த பணி: gallery scrollbar

- Gallery lightbox திறந்திருக்கும் போது பின்னால் உள்ள page scrollbar-ஐ மறைத்து, zoom செய்யப்பட்ட image-ன் scrollbars-ஐயும் மறைக்கவும். Lightbox மூடும்போது page scroll இயல்பாகத் திரும்ப வேண்டும்.
- Scrollbar இல்லாதபோதும் touch pan/pinch, mouse drag/wheel, keyboard movement, zoom controls மற்றும் slide navigation வேலை செய்ய வேண்டும். `src/components/project-gallery.tsx`, `src/app/globals.css` மற்றும் project notes-ல் மட்டும் மாற்றவும்.
- Mobile/desktop viewport-களில் scrollbar appearance, zoom movement, close/reopen, page scroll restoration, touch emulation, keyboard மற்றும் typecheck சோதிக்கவும். Actual device test செய்யப்படாவிட்டால் அதைப் பதிவு செய்யவும்.

#### Gallery scrollbar முடிவு

- Lightbox திறந்திருக்கும்போது page scroll lock செய்யப்படுகிறது; zoomed image scrollbars மறைக்கப்பட்டன. Image pan-க்கு mouse drag சேர்க்கப்பட்டது; touch pan/pinch, mouse wheel மற்றும் keyboard arrows தொடர்கின்றன. Lightbox மூடும்போது page scroll திரும்புகிறது.
- `src/components/project-gallery.tsx`, `src/app/globals.css`, `plan.md`, `todo.md` மாற்றப்பட்டன. Local browser-ல் 320×568, 375×800, 768×900, 1440×800 அளவுகளில் scrollbars, controls மற்றும் overflow சோதிக்கப்பட்டன; mouse drag, keyboard, touch-emulated pinch/pan/swipe, Escape மற்றும் background scroll restoration சரிபார்க்கப்பட்டன.
- Physical mobile device மற்றும் பிற browser engines-ல் சோதிக்கப்படவில்லை. Build, commit, push அல்லது deployment செய்யப்படவில்லை.

### 5. Media performance

- Measure a baseline before changing media; prioritize large existing photographs. Generate appropriately sized derivatives while preserving the original files and acceptable visual quality.
- Keep GitHub Pages static-export and base-path behavior in mind; do not assume the Next.js image optimization server is available there.
- Compare transferred image sizes, dimensions, visual quality, and layout stability before and after. Keep video loading user-initiated and avoid changing the original.

#### தேர்ந்தெடுத்த பணி: செயல்படுத்தும் திட்டம்

- ஐந்து பெரிய exterior photos-ன் file size, dimensions மற்றும் தற்போதைய loading-ஐ முதலில் அளவிடவும். GitHub Pages-ல் Next image optimizer இயங்காது என்பதால் original files-ஐ நேரடியாகப் பயன்படுத்தும் செலவையும் கணக்கிடவும்.
- Originals-ஐ மாற்றாமல், அதிகபட்சம் 2048 pixels அகலத்தில் quality 85 WebP derivatives-ஐ தனி directory-ல் உருவாக்கவும். Hero, gallery மற்றும் video poster-ல் அந்த copies-ஐ மட்டும் பயன்படுத்தவும்; video அல்லது பிற photos-ஐ மாற்ற வேண்டாம்.
- Existing base path, gallery controls, video playback, layout மற்றும் image descriptions-ஐப் பாதுகாக்கவும். Mobile-க்கு தனி image variants இந்த கட்டத்தில் சேர்க்கப்படவில்லை; Pages-ல் ஒவ்வொரு படத்துக்கும் ஒரே optimized copy பயன்படுத்தப்படும்.
- Original/optimized sizes, visual quality, mobile/desktop rendering, gallery interactions, Pages path மற்றும் `npm run typecheck`-ஐச் சரிபார்த்து, உண்மையில் செய்த சோதனைகளைப் பதிவு செய்யவும்.

#### தேர்ந்தெடுத்த பணி: responsive image variants

- ஏற்கனவே optimize செய்த ஐந்து exterior photos-க்கு original files-லிருந்து 768 மற்றும் 1280 pixel அகல WebP copies உருவாக்கவும்; இருக்கும் 2048 pixel copies மற்றும் originals அப்படியே இருக்க வேண்டும்.
- Hero மற்றும் exterior gallery/lightbox-ல் browser screen size மற்றும் pixel density அடிப்படையில் 768, 1280 அல்லது 2048 pixel copy தேர்வாக native `srcset` பயன்படுத்தவும். Interior images மற்றும் gallery behavior மாறக்கூடாது.
- Video poster-க்கு சிறிய 768 pixel copy பயன்படுத்தவும்; video, native controls மற்றும் audio fallback மாறக்கூடாது. அனைத்து asset URLs-லும் `NEXT_PUBLIC_BASE_PATH` பாதுகாக்கப்பட வேண்டும்.
- Mobile/desktop மற்றும் high-density viewport-களில் தேர்வாகும் files, transfer size, visual quality, gallery/video behavior, overflow, keyboard, typecheck மற்றும் static path-ஐ சரிபார்க்கவும். Actual Pages export/build தனி ஒப்புதல் இல்லாமல் இயக்க வேண்டாம்.

#### தேர்ந்தெடுத்த பணி: GitHub Pages export verification

- பயனர் அனுமதித்த `GITHUB_PAGES=true` production build-ஐ, workspace-ல் ஏற்கனவே உள்ள `out` directory overwrite ஆகாமல் தனி session copy-ல் இயக்கவும். தற்போதைய source, public assets, project config மற்றும் installed dependencies-ஐப் பயன்படுத்தவும்.
- Export-ஐ local static server-ல் `/essai` கீழ் திறந்து, mobile மற்றும் desktop-ல் responsive images, gallery, video poster/playback, base-path asset requests, keyboard மற்றும் overflow-ஐச் சரிபார்க்கவும்.
- Build output, உண்மையில் செய்த checks மற்றும் blockers-ஐப் பதிவு செய்யவும். Commit, push அல்லது deploy செய்ய வேண்டாம்.

#### தேர்ந்தெடுத்த பணி: GitHub Pages deployment

- பயனர் அனுமதித்தபடி இதுவரை செய்த website changes, தேவையான media மற்றும் project documentation-ஐ commit செய்து `main`-க்கு push செய்யவும். Push ஆனதும் தற்போதைய GitHub Pages workflow தானாக இயங்கும்.
- Workflow முடிவையும் live site-ல் responsive images, gallery, video மற்றும் `/essai` asset paths-ஐயும் சரிபார்க்கவும். Exact map pin, captions போன்ற இன்னும் உறுதிப்படுத்தப்படாதவற்றை முடிந்ததாகக் குறிக்க வேண்டாம்.
- Deployment மற்றும் checks-ன் உண்மையான முடிவுகளை இங்கேயும் `todo.md`-லும் பதிவு செய்யவும்; live verification முடிந்த பிறகே அந்த item-ஐ complete செய்யவும்.

### 6. Video captions

- Obtain an accurate transcript and timing from the supplied video or an approved transcript, with human verification before publishing.
- Add a correctly timed captions track in the confirmed language, using a base-path-aware local URL. Do not invent speech or sound descriptions.
- Verify captions with native controls, keyboard access, mobile playback, audio fallback, and GitHub Pages paths.

#### தேர்ந்தெடுத்த பணி: செயல்படுத்தும் திட்டம்

- Original video மற்றும் ஏற்கனவே உள்ள audio fallback-ஐ மாற்றாமல், video-வில் உள்ள speech மற்றும் முக்கிய sounds-க்கு சரிபார்க்கப்பட்ட captions தயாரிக்கவும். Language, transcript மற்றும் timings உறுதிப்படுத்தப்படாமல் caption text-ஐ உருவாக்கவோ publish செய்யவோ வேண்டாம்.
- Verified தகவல் கிடைத்ததும், தனியான local WebVTT file மற்றும் `src/components/experience-video.tsx`-ல் base-path-aware native captions track சேர்க்கவும். Existing playback, controls மற்றும் audio synchronization-ஐப் பாதுகாக்கவும்.
- Mobile/desktop-ல் captions on/off, timing, seek, keyboard, video மற்றும் audio fallback-ஐச் சரிபார்க்கவும். GitHub Pages asset path-ஐச் சரிபார்த்து, actual export இயக்கப்பட்டதா என்பதைத் தெளிவாகப் பதிவு செய்யவும்.
- தற்போதைய repository-ல் transcript அல்லது caption file கிடைக்கவில்லை. Video audio-வை நம்பகமாகக் கேட்டு transcription செய்ய இங்கு கருவி இல்லை; பயனரிடமிருந்து verified transcript அல்லது audio விவரங்கள் தேவை.

## Pending inputs

- Verified floor plans and their residence-type mappings, if available.
- Approved landmark distances or travel times, if desired.
- Verified caption transcript, language, and timing or approval of a transcription from the original video.

## Working and verification approach

Implement only the phase or subset requested. Reuse existing components and data, keep the application backend-free unless explicitly approved, run `npm run typecheck` for code changes, and perform focused browser checks. Run a full build only when requested or approved. Update `todo.md` as work is actually completed or blocked.

## Client handover review

- Review the complete application, configuration, media references and current uncommitted changes. Fix confirmed defects and remove only demonstrably unused code without changing verified business content or intended functionality.
- The user explicitly approved removing the 10 unused older original JPGs and their 15 unused WebP derivatives. Preserve all currently referenced assets, the original promotional video and its audio fallback.
- Verify navigation, keyboard focus, enquiry validation and WhatsApp links, assistant, gallery zoom and touch, video, responsive layout, asset paths and errors with focused browser checks and typecheck. The user approved an isolated GitHub Pages production export; do not overwrite the workspace build or deploy.
- Record actual changes, checks, unresolved client decisions and any blockers here and in `todo.md`. Do not commit, push or deploy.

### Results

- Fixed FAQ matching for location, contact and facilities questions containing generic apartment terms in `src/components/faq-assistant.tsx`. Preserved the unverified-information fallback.
- In `src/components/enquiry-form.tsx`, reject whitespace-only required fields with an accessible error and focus the first invalid field. In `src/app/globals.css`, restore visible form keyboard focus, improve desktop navigation focus contrast and remove duplicated or overridden CSS rules.
- Removed 10 explicitly approved old JPGs and their 15 unused WebP derivatives (30,777,721 bytes). Kept all 43 current image files and both original video and audio-fallback files.
- `npm run typecheck` and `git diff --check` passed. Chromium checks covered FAQ topics and fallback, whitespace validation for all fields, a stubbed valid WhatsApp handoff, focus, mobile navigation, gallery zoom and navigation, video playback and audio synchronization, scroll progress and top control, no horizontal overflow at 320, 375, 768 and 1440 pixels, and floating-control separation.
- With user approval, a GitHub Pages export was built in an isolated session directory. The locally served `/essai/` export returned 200, loaded 28 page images without failures, used the `/essai` image and video paths, contained the video and audio files, and displayed the supplied Maps place URL. No page errors or failed HTTP responses were observed during this check. The workspace's existing export was not overwritten.
- Physical mobile gallery gestures, WhatsApp handoff and visual review remain unverified. A verified video transcript/captions and clarification of the Maps listing's differing phone number remain outstanding. The page currently links to the confirmed Maps place but does not embed an interactive map; a third-party embed requires explicit approval. Current changes have not been committed or deployed.
- The user subsequently approved committing and deploying these changes. Verify the GitHub Pages workflow and live site after pushing; keep the outstanding handover checks open.

## Hero slide image quality

- The user reported soft slides and supplied access to the original images. The uploaded previews used previously are 768–1,053 pixels wide, while the actual original files on disk are 1,086–1,468 pixels wide. Use the actual originals for the same five slides; do not replace or alter them.
- Create separate full-original-resolution WebP derivatives at quality 88, without upscaling or cropping. Add them as larger responsive candidates for the hero only, retaining the existing smaller candidates, slide content and gallery behavior. Keep the GitHub Pages base path.
- Check derivative dimensions, size and image quality against the originals and prior variants. Verify actual responsive selection and layout on mobile and desktop, existing gallery behavior, typecheck, and static asset paths. Do not run a full build, commit or deploy without separate approval.

### Results

- The earlier 768–1,053px measurements were of resized attachment snapshots, not the original PNG files in the supplied Downloads folder. The five original files are 1,086–1,468px wide. Five new full-resolution WebP files in `public/images/approved-2026/` total 923,150 bytes (123,464–242,362 bytes each); the PNG originals were not changed.
- `src/data/project.ts` adds the larger candidates to the existing five hero slides only. Compared with prior variants upscaled to the original dimensions, full-resolution quality-88 WebP variants achieved higher measured PSNR on all five images. Results do not imply details beyond the originals can be recovered.
- `npm run typecheck` and `git diff --check` passed. A script checked all hero candidate files, actual widths and descriptors for local and `/essai` base paths. Chromium selected the existing smaller variants at 375px/DPR 1 and the new originals-sized variants at 375px/DPR 2 and 1440px/DPR 1; all five loaded without horizontal overflow. Gallery zoom and close were checked.
- No production build or deployment was performed for this change. The originals are still below 1,920px wide; very large or high-density screens can still look softer than with higher-resolution sources. User-device visual review remains open.

## Developer section logo

- The user chose to replace the `PC` placeholder with the existing ESSAI logo exactly as supplied, rather than a new Peacock Constructions logo. Reuse the current asset without modifying it; do not imply it is a separate official developer logo.
- Update the developer section and its existing responsive styling, using a light background for the dark lettering and meaningful alternative text. Preserve the surrounding content, layout and pending hero image work.
- Verify the logo loads and remains visible on mobile and desktop, check the Pages base path and run typecheck and diff checks. No build, commit or deployment without separate approval.

### Results

- Replaced the developer-section `PC` placeholder with the existing ESSAI logo and a warm ivory circular background in `src/app/page.tsx` and `src/app/globals.css`. The logo asset and other sections were not changed.
- `npm run typecheck` and `git diff --check` passed. Chromium checks at 320, 375, 768 and 1440 pixels confirmed the logo loaded within its container, its alternative text and no horizontal overflow. A path check confirmed the existing local and `/essai` logo URLs; no production build or deployment was performed.
- The user subsequently approved committing and deploying the logo and hero image changes; verify the Pages workflow and live site after pushing.

## தற்போதைய நிலை மற்றும் பணி குறிப்புகள்

- 2026-12-11: `todo.md` மற்றும் தற்போதைய செயலியைப் படித்துச் சரிபார்த்தபோது பொதுவான WhatsApp தொடர்பு, இரண்டு வீட்டு வகைகளின் விவரங்கள், முகவரி மற்றும் map-search இணைப்பு இருந்தன. அப்போது தனியான viewing பொத்தானும் திட்டமிட்ட ஒப்பீடு மற்றும் இட மேம்பாடுகளும் முடிந்திருக்கவில்லை.
- தற்போதைய வீடியோ, அதற்கான ஒலி மாற்று வசதி, gallery மற்றும் assistant ஆகியவற்றை மீண்டும் உருவாக்க வேண்டாம். அடுத்த வேலையைத் தேர்ந்தெடுத்த பிறகு, அதன் திட்டத்தையும் மாற்றங்களையும் இங்கே பதிவு செய்யவும்.
- இந்தக் குறிப்புக்காக source code மட்டும் படிக்கப்பட்டது; செயலியை மீண்டும் சோதிக்கவில்லை.
- 2026-12-11: இரண்டு hero slides-லயும் WhatsApp-க்கான "Book a viewing" கோரிக்கை சேர்க்கப்பட்டது. மாற்றிய கோப்புகள்: `src/components/hero-slider.tsx`, `src/app/globals.css`, `src/components/faq-assistant.tsx`. சிறிய திரையில் assistant பொத்தான் மற்ற இணைப்புகளை மறைக்காமல் இடம் மாற்றப்பட்டது.
- சோதனைகள்: `npm run typecheck`; இரண்டு slides-லயும் WhatsApp எண் மற்றும் தயாரான செய்தி; keyboard activation; 320, 375, 650, 768, 1440 pixel அகலங்களில் இடவமைப்பு மற்றும் overflow; சிறிய திரையில் assistant திறப்பு மற்றும் மூடுதல். Browser கருவியில் புதிய வெளிப்புற tab திறப்பதை உறுதிப்படுத்த முடியவில்லை; உண்மையான சாதனத்தில் WhatsApp திறப்பதைச் சரிபார்ப்பது மீதமுள்ளது.
- 2026-12-11: ஏற்கனவே இருந்த residence பட்டியலை இரண்டு comparison cards-ஆக மாற்றினோம்; புதிய section அல்லது business தகவல் சேர்க்கவில்லை. மாற்றிய application கோப்பு: `src/app/globals.css`. Existing data மற்றும் enquiry links அப்படியே உள்ளன.
- சோதனைகள்: `npm run typecheck`; இரண்டு வீட்டு வகைகளின் approximate sizes, விவரங்கள் மற்றும் shared features-ஐ `src/data/project.ts`-உடன் ஒப்பிட்டோம்; keyboard focus மற்றும் contact link; 320, 375, 620, 768, 1024, 1440 pixel அகலங்களில் layout மற்றும் overflow. Approved floor plans இன்னும் கிடைக்காததால் சேர்க்கவில்லை; முழு build இயக்கவில்லை.
- 2026-12-11: Location பகுதியில் ஏற்கனவே உள்ள address மற்றும் road proximity-ஐ தனித்தனியாகக் காட்டி, Google Maps address-search பொத்தானைத் தெளிவாக்கினோம். Decorative படம் உண்மையான map அல்ல என்று குறிப்பிட்டோம். Application மாற்றங்கள்: `src/app/page.tsx`, `src/app/globals.css`; திட்டம் மற்றும் நிலை: `plan.md`, `todo.md`. புதிய location தகவல்களோ embed-ஓ சேர்க்கவில்லை.
- சோதனைகள்: `npm run typecheck`, `git diff --check`; browser-ல் 320, 375, 620, 768, 1024, 1440 pixel அகலங்களில் தகவல், search URL, floating controls மற்றும் horizontal overflow; 320, 768, 1440 அகலங்களில் keyboard focus மற்றும் illustration label. URL-ல் supplied address இருப்பதைச் சரிபார்த்தோம்; Google Maps-ல் கிடைக்கும் exact இடம் உறுதிப்படுத்தப்படவில்லை. Coordinates, landmarks மற்றும் travel times உறுதிப்படுத்தப்பட்ட பிறகே சேர்க்க வேண்டும். முழு build இயக்கவில்லை.
- 2026-12-11: Google Maps address search `Partial match` என்று காட்டி Welisara Watta 1st Lane result-ஐத் தந்தது; அது ESSAI building-ன் உறுதிப்படுத்தப்பட்ட pin அல்ல. சரியான pin அல்லது location link கிடைத்த பிறகே மாற்ற வேண்டும்.
- 2026-12-11: ஐந்து பெரிய exterior photos-க்கு original files-ஐப் பாதுகாத்து 2048-pixel அகல WebP copies உருவாக்கினோம். Application மாற்றங்கள்: `src/data/project.ts`, `src/components/experience-video.tsx`; புதிய copies: `public/images/optimized/exterior/IMG20260501102453.webp`, `IMG20260501102805.webp`, `IMG20260501102809.webp`, `IMG20260501102933.webp`, `IMG20260501103054.webp`. திட்டம் மற்றும் நிலை: `plan.md`, `todo.md`.
- அளவீடு: அந்த ஐந்து originals மொத்தம் 25,800,607 bytes; copies 2,683,130 bytes (89.6% குறைவு). Local browser video poster 4,920,027-ல் இருந்து 658,314 bytes ஆனது. இவை அந்த files-க்கான அளவீடுகள்; முழு page transfer அல்லது load-time அளவீடு அல்ல.
- சோதனைகள்: `npm run typecheck`, `git diff --check`; ஐந்து original/copy ஜோடிகளின் visual comparison; browser-ல் 320, 375, 768, 1440 pixels-ல் hero, முதல் gallery படம், frame dimensions மற்றும் overflow; mobile-ல் இரண்டு hero slides, architecture filter, lightbox next மற்றும் Escape; desktop-ல் video user-initiated play, controls மற்றும் pause. Local, `/essai` base-path URL generation மற்றும் asset existence-ஐ code அளவில் சரிபார்த்தோம்; உண்மையான GitHub Pages export/build இயக்கவில்லை. Pages-ல் mobile-specific variants இன்னும் இல்லை; ஒவ்வொரு படத்துக்கும் ஒரே optimized copy தான்.
- 2026-12-11: பயனர் கொடுத்த Google Maps link-ஐ location button மற்றும் footer address-ல் பயன்படுத்தினோம் (`src/data/project.ts`, `src/app/page.tsx`). Google Maps அந்த link-ஐ Welisara Watta 1st Lane road-ஆகக் காட்டுகிறது; exact building pin அல்ல என்று website-ல் தெளிவாகக் குறிப்பிட்டோம்.
- சோதனைகள்: பயனர் கொடுத்த link Google Maps-ல் road page திறப்பதைப் பார்த்தோம்; website-ன் இரண்டு links-லும் அதே URL இருப்பதையும், 320, 375, 768, 1440 pixels-ல் keyboard focus, overlap மற்றும் overflow-ஐயும் சரிபார்த்தோம். `npm run typecheck`, `git diff --check` முடிந்தது. சரியான building pin இன்னும் உறுதிப்படுத்தப்படவில்லை.
- 2026-12-11: Video captions பணி தேர்ந்தெடுக்கப்பட்டது. `public/videos/`-ல் original video மற்றும் audio fallback இருக்கின்றன; repository-ல் transcript அல்லது WebVTT/SRT caption file கிடைக்கவில்லை. Video audio உள்ளடக்கத்தை உறுதிப்படுத்தும் வசதி இல்லாததால் verified transcript அல்லது விவரங்கள் கிடைக்கும் வரை captions சேர்க்கப்படவில்லை. Application code மாற்றப்படவில்லை.
- பயனர் video-வில் Sinhala voice இருப்பதாகவும் transcript இல்லை என்றும் தெரிவித்தார். கிடைக்கும் local tools மூலம் audio-வைக் கேட்டு அல்லது நம்பகமாக transcribe செய்து சரிபார்க்க முடியவில்லை; தவறான speech அல்லது timings உருவாக்காமல், கேட்டுச் சரிபார்க்கப்பட்ட Sinhala transcript / caption file கிடைப்பது மீதமுள்ளது.
- 2026-12-11: ஐந்து exterior originals-லிருந்து 768 மற்றும் 1280 pixel WebP variants உருவாக்கி, இருக்கும் 2048 pixel variants உடன் responsive தேர்வில் சேர்த்தோம். Originals மற்றும் முந்தைய derivatives அப்படியே உள்ளன. Application files: `src/data/project.ts`, `src/components/responsive-image.tsx`, `src/components/hero-slider.tsx`, `src/components/project-gallery.tsx`, `src/components/experience-video.tsx`, `src/app/globals.css`; புதிய copies `public/images/optimized/exterior/`-ல் உள்ளன.
- 375px viewport-ல் DPR 1-க்கு hero 768px variant (121,342 bytes), DPR 2-க்கு portrait cover quality-க்காக 1280px variant (318,804 bytes) தேர்வானது; முந்தைய ஒரே variant 658,314 bytes. இவை தனி image file sizes; முழு page transfer அளவு அல்ல. Video poster இப்போது 768px variant-ஐப் பயன்படுத்துகிறது.
- சோதனைகள்: `npm run typecheck`, `git diff --check`; ஐந்து original/768px image visual comparisons; mobile, tablet, desktop மற்றும் DPR 1/2/3 image selection, overflow; hero slide, gallery filter, lightbox next/Escape, video play/pause மற்றும் native controls. Next image optimizer requests-ஐ தற்காலிகமாகத் தடுத்து exterior images load ஆவதைச் சரிபார்த்தோம். Local மற்றும் `/essai` URL generation, 15 assets இருப்பது code அளவில் சரிபார்க்கப்பட்டது; actual Pages export/build இயக்கவில்லை. Captions மற்றும் exact map pin இன்னும் pending.
- 2026-12-11: பயனர் அனுமதியுடன் `GITHUB_PAGES=true npm run build`-ஐ source மற்றும் installed dependencies-ன் தனி copy-ல் இயக்கினோம்; workspace-ல் ஏற்கனவே இருந்த `out` directory மாற்றப்படவில்லை. முதல் isolated முயற்சியில் dependency junction-ஐ Turbopack resolve செய்யவில்லை; dependencies-ஐ copy செய்து மீண்டும் இயக்கிய build வெற்றியடைந்தது.
- Export-ஐ local static server-ல் `/essai/` கீழ் சோதித்தோம்: 320, 375, 390, 768, 1440 pixel viewports மற்றும் DPR 1/2/3-ல் responsive hero images, asset paths, HTTP status மற்றும் overflow; mobile-ல் இரண்டு hero slides, architecture gallery, lightbox next/Escape மற்றும் video playback; desktop-ல் keyboard gallery, video seek மற்றும் audio fallback synchronization. Export-ல் 15 exterior variants மற்றும் video/audio assets இருந்தன. Live GitHub Pages-ல் சோதிக்கவில்லை; deploy செய்யவில்லை.
- 2026-12-11: பயனர் அனுமதியுடன் `d8d4fe2` commit-ஐ `main`-க்கு push செய்தோம்; GitHub Pages build மற்றும் deployment வெற்றியடைந்தன. Live site-ல் 375px/DPR 2 மற்றும் 1440px/DPR 1-ல் responsive hero/gallery images, `/essai` paths, gallery next/Escape மற்றும் horizontal overflow சரிபார்க்கப்பட்டது. Video user-initiated playback, native controls, pause மற்றும் audio fallback URL சரிபார்க்கப்பட்டது. Exact building pin, Sinhala captions மற்றும் உண்மையான சாதனத்தில் WhatsApp handoff இன்னும் pending.
