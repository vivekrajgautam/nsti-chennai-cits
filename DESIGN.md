# NSTI Chennai CITS — Design Brief

**Purpose**: Government of India instructor training institute portal — authoritative, accessible, information-rich.

**Tone**: Institutional credibility grounded in modern clarity. Respect for the institution without dated aesthetics. Inspiring educators.

**Color Palette**:

| Token | OKLCH | Purpose |
|-------|-------|---------|
| primary | `0.32 0.09 265` | Deep navy — GoI authority, institutional identity |
| secondary | `0.6 0.18 48` | Saffron/orange — Indian flag, warm accent, energy |
| accent | `0.6 0.18 48` | Saffron — CTAs, highlights, interactive elements |
| background | `0.99 0.01 265` | Off-white with blue undertone — clean, official |
| card | `1.0 0 0` | Pure white — information containers |
| muted | `0.92 0.01 265` | Light blue-grey — section dividers, secondary backgrounds |
| foreground | `0.15 0.02 265` | Dark navy — body text, form inputs |
| border | `0.88 0.02 265` | Subtle blue-grey — UI divisions |
| destructive | `0.55 0.22 25` | Red — warnings, errors |

**Typography**:

| Layer | Font | Scale | Usage |
|-------|------|-------|-------|
| Display | General Sans (700) | 36–48px | Section headings, hero title |
| Body | Figtree (400–600) | 14–18px | Body copy, labels, descriptions |
| Mono | System mono | 12–14px | Code, technical specs |

**Elevation & Depth**:
- **Header**: Navy bg with saffron accent bar (top border or underline)
- **Cards**: White bg, subtle shadow (`shadow-card`), light border
- **Sections**: Alternating white + muted/30 backgrounds
- **Footer**: Navy matching header, saffron accent line

**Structural Zones**:

| Zone | Background | Border | Shadow | Purpose |
|------|------------|--------|--------|---------|
| Header/Nav | primary | none | none | Navigation, institution branding |
| Hero | muted/40 + overlay | none | none | Title, tagline, CTA |
| Courses section | background | none | none | Table of available trades |
| Fees section | muted/30 | none | none | Two-column fee comparison |
| Facilities | background | none | none | Grid of facility cards |
| Footer | primary | accent-top | none | Links, contact info |

**Shape Language**: 8px border-radius (rounded-md), minimal ornamentation, clean geometry.

**Component Patterns**:
- **Buttons**: Navy bg + white text (primary), saffron bg + navy text (secondary)
- **Cards**: White bg, light shadow, subtle border, 8px radius
- **Tables**: Clean rows with alternating row shading, navy headers
- **Icons**: Saffron fill for interactive elements
- **Badges**: Seat fill indicators use chart colors (saffron for full, blue-grey for partial)

**Motion**:
- **Hover**: Opacity shift (opacity-90) for buttons, card lift (shadow-elevated) on hover
- **Transition**: Smooth cubic-bezier for all interactive elements (0.3s)

**Constraints**:
- No gradients on text — use solid saffron only
- No neon or glow effects — maintain institutional gravitas
- Max 3 accent colors (navy, saffron, red for destructive)
- Cards never blend into background — always have contrast via shadow + border

**Signature Detail**: Saffron accent line below header + at start of each section divider. Echoes Indian flag and signals GoI identity without cartoon aesthetics.

**Dark Mode**: Optional. Navy deepens to near-black, backgrounds darken to charcoal, saffron lightens to burnt orange for contrast on dark surfaces.

**Responsive**: Mobile-first. Hero scales, cards stack, navigation collapses into drawer on sm breakpoints.
