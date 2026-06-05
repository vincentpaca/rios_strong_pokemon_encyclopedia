# Rio's Strong Pokemon Encyclopedia Design

## Goal

Build a mobile-first Pokemon encyclopedia website for Rio. The site should feel exciting, graphical, and kid-friendly while still being easy for a young reader to use. The primary audience is Rio on a phone, with desktop treated as a larger responsive version rather than the main design target.

## Approved Direction

- Use a static website with generated Pokemon data.
- Generate a local data file from Pokemon API data and stable sprite URLs.
- Show Legendary Pokemon, Mythical Pokemon, and major forms as separate cards on the home page.
- Use a Pokemon-style title font with yellow fill and blue outline.
- Use a red, black, and pink palette with enough contrast for readability.
- Make the home grid highly graphical: large Pokemon art, name, rarity/form indicators, and type icon orbs.
- Move most reading text to the Pokemon detail page.
- Use actual sprite/image assets for Pokemon art and type icons instead of handmade symbols.

## Product Experience

The first screen should feel like a strong Pokemon battle reveal, not a directory. The home page opens with a mobile hero, large Pokemon artwork, a short kid-readable hook, and a clear call to start exploring.

Below the hero, the user gets sticky search and filter controls. Filters should include at least All, Legendary, Mythical, Mega, Primal, Crowned, Origin, and Shiny where supported by the data.

The home grid is a visual selector. Cards should show:

- Large Pokemon sprite or official artwork.
- Pokemon name.
- Form ribbon when applicable, such as Mega, Primal, Origin, Crowned, or Ultra.
- Legendary or Mythical mark.
- Type icon orbs using image assets.

Cards should avoid paragraph text on the home page. The card should look more like a game tile or collectible card than an information box.

## Pokemon Detail View

Opening a Pokemon should show a dedicated detail view with:

- Pokemon name and category.
- Normal and shiny art side by side.
- Types with icon badges and readable labels.
- Simple facts written for a young child.
- Related forms, such as Mewtwo, Mega Mewtwo X, and Mega Mewtwo Y.
- Basic physical info in kid-friendly wording, such as "taller than a grown-up" instead of only raw meters.
- A small "strong facts" section with short sentences.

Detail text should be consumable by a 7-year-old. Use short sentences, familiar words, and one idea per line where possible.

## Mobile-First Layout

The mobile layout is the canonical layout.

- Top bar: compact title and two icon buttons.
- Hero: Pokemon-style title, short hook, big featured Pokemon art, and one primary button.
- Sticky controls: search input and horizontal filter chips.
- Strong Picks: horizontal swipe rail with snap points.
- All Strong Cards: two-column card grid on most phones.
- Bottom navigation: fixed thumb-friendly nav for Home, Types, Shiny, and Forms.

Desktop should expand this same experience into more columns and larger panels without changing the core interaction model.

## Motion Design

Desktop hover effects should not be copied directly to mobile. The mobile equivalent is touch-native motion:

- Tap card pop: the card compresses slightly, then pops forward.
- Sprite jump: the Pokemon art lifts and scales when selected.
- Ring burst: the card energy ring expands briefly on tap.
- Battle reveal: the detail page or panel slides up after selection.
- Staggered art reveal: normal and shiny art slide in with a short delay.
- Swipe rail: featured cards snap into place during horizontal swipes.
- Scroll energy: background speed lines and soft energy motion stay behind graphics, not behind reading text.

Motion should be exciting but controlled. Text should not move while the child is reading. Support reduced-motion preferences by disabling or shortening nonessential animation.

## Visual System

Palette:

- Ink black for backgrounds and nav surfaces.
- Hot red and bright pink for energy, hero surfaces, ribbons, and accents.
- Yellow and blue for the Pokemon-style title treatment.
- White and light pink for readable text.

Card system:

- Rounded game-tile card with inner border.
- Circular energy ring behind Pokemon art.
- Large sprite or official artwork.
- Dark name plate at the bottom.
- Form ribbon in the top corner when applicable.
- Type icon orbs near the name plate.

Avoid text-heavy cards, homemade fake type symbols, and desktop-first layouts squeezed onto mobile.

## Data And Assets

Use generated local data for speed, reliability, and static deployment. The generation script should fetch or derive:

- Pokemon id and slug.
- Display name.
- Legendary or Mythical category.
- Form category when applicable.
- Generation.
- Types.
- Sprite URLs.
- Normal official artwork URL.
- Shiny official artwork URL when available.
- Short kid-readable facts.
- Related form ids or slugs.

Preferred asset sources:

- PokeAPI sprites repository for Pokemon sprites and official artwork URLs.
- A complete Pokemon type icon asset set for type symbols, stored locally or referenced through stable URLs.

The site should tolerate missing shiny art by showing a graceful fallback or hiding that panel for that Pokemon.

## Static Deployment

The finished website must be deployable as a plain static site. After build, the output directory should contain HTML, CSS, JavaScript, and asset files that can be uploaded to any static host.

Deployment constraints:

- No Node, Python, server process, database, or serverless function should be required at runtime.
- The browser app should not need live PokeAPI calls to render the encyclopedia.
- Pokemon data should be generated before build and bundled with the static assets.
- Type icon assets should be bundled locally when practical, or referenced through stable static URLs.
- Pokemon sprite and artwork URLs can reference stable static image URLs, but the UI must handle image failures gracefully.
- The app should use client-side routing or hash routing in a way that works on static hosts without custom rewrite rules.
- The build should produce a deployable `dist/` directory.

Suitable hosts include GitHub Pages, Netlify static deploys, Vercel static output, Cloudflare Pages, S3 static hosting, or any basic web server that serves files.

## Architecture

Use a small static frontend app:

- `scripts/generate-pokemon-data.*`: creates a local data file.
- `src/data/pokemon.*`: generated encyclopedia data.
- `src/components`: reusable UI pieces like Hero, FilterBar, PokemonCard, TypeOrb, DetailView, and BottomNav.
- `src/styles`: global design tokens and component styles.
- `src/App.*`: routing and state for selected Pokemon, filters, and search.

Client-side behavior:

- Search filters local generated data.
- Filter chips update local state.
- Card taps navigate or switch to the selected Pokemon detail view.
- Related-form links navigate between detail views.

## Error Handling

- Missing images should not break layout.
- Image loading failures should fall back to a simple visual fallback with the Pokemon name.
- Empty search results should show a friendly message and a clear reset action.
- If generated data is incomplete for a form, show available fields and avoid blank labels.

## Testing And Verification

Implementation should be verified with:

- Build command for the selected frontend stack.
- Data generation command.
- Browser check at mobile viewport around 390px wide.
- Browser check at desktop viewport.
- Image-load check for visible Pokemon art and type icons.
- Horizontal overflow check on mobile.
- Basic interaction check: search, filter chip, card tap, detail view, related form.
- Reduced-motion smoke check if feasible.

Screenshots should be captured for mobile home, mobile detail, and desktop home before final delivery.
