# BURN THE SQUARE

**Music that plays back. Adaptive audio for games.**

> "Before there were words, there was rhythm. Games built a $280 billion kingdom and forgot to learn the songs. We're here to burn the square."

---

## The Problem

### Gaming Audio is Broken

| Reality | Impact |
|---------|--------|
| **90% of gamers mute game audio** | They use Spotify/YouTube instead. Game audio is irrelevant. |
| **Game music = static 8-bar loops** | No adaptation. No emotion. Just repetition. |
| **0.001% of gaming revenue flows to music** | $280B industry, virtually nothing to artists. |
| **Adaptive music increases engagement 42%** | Proven by research. Ignored by industry. |
| **Virtual concerts generate $20M+ per event** | Travis Scott/Fortnite: 27M viewers. The appetite exists. |

### The Square We're Burning

The "square" represents:
- The static loop that never changes
- The 8-bar prison of repetitive audio
- The conformity of "good enough" game soundtracks
- The disconnect between $280B gaming and $28B music industries

---

## The Solution

BURN THE SQUARE is **infrastructure that makes music adapt in real-time to gameplay**. Think "Stripe for game audio."

### Three Layers

```
┌─────────────────────────────────────────────┐
│  LAYER 3: GENERATION                        │
│  AI procedural music. Fills gaps. Never ends│
├─────────────────────────────────────────────┤
│  LAYER 2: LICENSING                         │
│  Attribution. Royalties. Rights management. │
├─────────────────────────────────────────────┤
│  LAYER 1: ADAPTATION ENGINE                 │
│  Restructures music note-by-note            │
│  Responds to gameplay state in real-time    │
└─────────────────────────────────────────────┘
```

### What Developers Get
- **One SDK** - Drop-in integration for Unity, Unreal, web
- **Millions of licensed tracks** - No label negotiations
- **Adaptive algorithms** - Music responds to combat, exploration, stealth, etc.
- **Automatic royalty distribution** - We handle the complexity

### What Artists Get
- **Upload once, earn everywhere** - Your music in thousands of games
- **Real-time royalties** - See earnings as they happen
- **New audience** - Reach 3B+ gamers globally
- **AI-assisted stem separation** - We handle the technical work

---

## Guiding Policy & Strategy

### Strategic Kernel

**"Own the layer between music rights and gameplay experience."**

We don't compete with:
- Game engines (Unity, Unreal)
- Streaming platforms (Spotify, Apple Music)
- Distributors (DistroKid, TuneCore)

We become the **essential infrastructure** connecting them.

### Strategy 1: "Stripe for Game Audio"

Abstract all licensing and adaptation complexity behind one SDK.

```javascript
import { BurnTheSquare } from '@burnthesquare/sdk';

const audio = new BurnTheSquare({
  apiKey: 'bts_your_api_key',
  project: 'your-project-id'
});

await audio.load();
audio.play();
audio.setState('combat'); // Music intensifies
```

### Strategy 2: "Music-as-DLC"

Enable players to:
- Purchase soundtrack packs
- Unlock artist collaborations
- Trade limited-edition audio
- Carry sound identity across games

### Why Now

- **UMG-Roblox deal (Dec 2025)** - Labels view gaming as primary distribution
- **DistroKid-Roblox integration** - Democratized access, NOT integration
- **AI gaming investment: $1.8B in 2024** - 22% of all gaming VC
- **Only ONE serious competitor** - Reactional Music (Stockholm), undercapitalized

---

## Tech Stack

- **Frontend:** Next.js 14 (App Router), Tailwind CSS, Framer Motion
- **Backend:** Supabase (PostgreSQL, Auth, Storage)
- **Audio Engine:** Tone.js + Web Audio API
- **Visualization:** Custom waveform components

---

## Current State (MVP)

### Built ✓
- [x] Landing page with animated hero and interactive demo preview
- [x] Interactive demo page with state controls (EXPLORE/COMBAT/STEALTH/VICTORY)
- [x] Tone.js audio engine with state machine
- [x] Auth system (signup/login for developers and artists)
- [x] Dashboard with sidebar navigation
- [x] Projects management with API key generation
- [x] Game states CRUD
- [x] Adaptation rules matrix (states × stems = volume controls)
- [x] Tracks management page for artists
- [x] Database schema with RLS policies

### Project Structure
```
burn-the-square/
├── app/
│   ├── (auth)/login & signup
│   ├── (dashboard)/projects & tracks
│   ├── demo/
│   └── page.tsx (landing)
├── components/
│   ├── ui/ (Button, Card, Input, Modal)
│   ├── audio/ (Waveform, StemMeter, StateController)
│   ├── landing/ (Hero, Problem, HowItWorks, etc.)
│   └── dashboard/ (Sidebar, ProjectCard, StateMatrix)
├── lib/
│   ├── audio/ (Tone.js engine, state machine)
│   └── db/ (Supabase client)
└── supabase/schema.sql
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- Supabase account

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Supabase credentials

# Run the database schema in Supabase SQL Editor
# (copy contents of supabase/schema.sql)

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Next Steps

### When you reload Claude Code, continue with:

#### Phase 1: Audio Integration (Priority: HIGH)
- [ ] Add real audio files to `/public/audio/` (demo stems: drums, bass, melody, atmosphere)
- [ ] Connect Tone.js engine to actual audio playback in demo page
- [ ] Implement wavesurfer.js for real waveform visualization
- [ ] Add audio upload to Supabase Storage for tracks

#### Phase 2: Supabase Setup (Priority: HIGH)
- [ ] Configure Supabase project with provided credentials
- [ ] Run `supabase/schema.sql` in SQL Editor
- [ ] Test auth flow end-to-end
- [ ] Verify RLS policies work correctly

#### Phase 3: Core Features (Priority: MEDIUM)
- [ ] Implement stem separation (integrate Demucs or similar)
- [ ] Build SDK config export as downloadable JSON
- [ ] Add track assignment to projects
- [ ] Implement real adaptation rule persistence

#### Phase 4: Polish & Launch (Priority: MEDIUM)
- [ ] Add analytics dashboard
- [ ] Implement API endpoints for SDK
- [ ] Create JavaScript SDK package
- [ ] Write documentation site
- [ ] Deploy to Vercel

#### Phase 5: Growth (Priority: LOW)
- [ ] Unity plugin
- [ ] Unreal plugin
- [ ] Artist onboarding flow improvements
- [ ] Marketplace for tracks

### Quick Commands
```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run start    # Start production server
```

---

## Brand Guidelines

### Colors
```css
--black: #0A0A0A;
--white: #FAFAFA;
--fire: #FF4500;
--ember: #DC143C;
--charcoal: #1A1A1A;
--smoke: #2D2D2D;
--ash: #4A4A4A;
--pulse: #00FF88;
```

### Voice
- Headlines are rally cries: "BURN THE LOOP" not "Adaptive audio solutions"
- CTAs are commands: "JOIN THE FIRE" not "Sign up today"
- Keep it raw, confident, never corporate

---

## License

MIT

---

**Sound Forged.**
