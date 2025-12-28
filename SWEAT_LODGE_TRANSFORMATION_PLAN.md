# Sweat Lodge Cards Daemon - Transformation Plan

## Vision Statement

Transform the personal daemon into a **Sweat Lodge Cards Daemon** that provides access to:
- All 50 Lakota Sweat Lodge Cards with their meanings and teachings
- Defined spreads (starting with Four Directions)
- Card reading functionality (in-depth and short)
- Random card drawing with no duplicates
- Spread formation and positioning

This daemon serves as both a beautiful web interface for exploring the cards and an MCP server for programmatic access by AI assistants.

---

## Current State Analysis

### What We Have
1. **Lakota MCP Data** (`lakota-sweat-lodge-mcp/`):
   - Complete 50-card JSON database
   - 4 detailed card markdown files (11_WANI, 13_NIYAN, 21_WAZI, 28_GI)
   - Four Directions spread guide
   - Cultural context documentation
   - Working MCP server implementation (Node.js based)

2. **Daemon Infrastructure**:
   - Astro-based static site
   - MCP integration patterns
   - Dashboard component architecture
   - Cloudflare Pages deployment setup

### What Needs Transformation

#### Data Migration
- Move card data from `lakota-sweat-lodge-mcp/` to daemon structure
- Adapt `daemon.md` format to store card and spread data
- Create proper data loading mechanisms

#### MCP Server Adaptation
- Convert Node.js MCP server to work with daemon architecture
- Implement reading functionality (short vs. in-depth)
- Add card shuffling/drawing logic with duplicate prevention
- Create spread formation logic

#### Frontend Development
- Replace personal info dashboard with card exploration interface
- Build card browser/viewer
- Create reading interface
- Add spread visualization

---

## Detailed Implementation Plan

### Phase 1: Data Structure & Backend Foundation

#### 1.1 Organize Card Data
**Goal**: Properly structure all card data within the daemon project

**Tasks**:
- [ ] Create `/data` directory structure:
  ```
  data/
  ├── cards/
  │   ├── cards.json              # All 50 cards base data
  │   ├── detailed/                # Detailed markdown files
  │   │   ├── 00_WAKAN_TANKA.md
  │   │   ├── 01_WI.md
  │   │   └── ... (all 50)
  │   └── README.md
  ├── spreads/
  │   ├── spreads.json            # Spread definitions
  │   ├── four_directions.md      # Detailed spread guide
  │   └── README.md
  └── docs/
      ├── about_the_deck.md
      └── cultural_respect.md
  ```

- [ ] Copy existing card data:
  - Copy `lakota_sweat_lodge_cards.json` → `data/cards/cards.json`
  - Copy 4 existing detailed cards → `data/cards/detailed/`
  - Copy spread guide → `data/spreads/four_directions.md`
  - Copy documentation → `data/docs/`

- [ ] Create spreads definition file (`data/spreads/spreads.json`):
  ```json
  {
    "spreads": [
      {
        "id": "four_directions",
        "name": "Four Directions Spread",
        "description": "Sacred circle providing balanced perspective",
        "card_count": 4,
        "positions": [
          {
            "index": 0,
            "name": "West - Meditation",
            "theme": "What needs quiet contemplation"
          },
          {
            "index": 1,
            "name": "North - Renewal",
            "theme": "Path for revitalization through wisdom"
          },
          {
            "index": 2,
            "name": "East - Clarity",
            "theme": "New vision and understanding dawning"
          },
          {
            "index": 3,
            "name": "South - Growth",
            "theme": "Fertile ground for new perspective"
          }
        ]
      }
    ]
  }
  ```

**Deliverable**: Organized data structure with all card and spread information

---

#### 1.2 Build Card Service Module
**Goal**: Create TypeScript service for card operations

**Tasks**:
- [ ] Create `/src/services/cardService.ts`:
  ```typescript
  interface Card {
    number: number;
    category: string;
    lakota_name: string;
    english_title: string;
    meaning: string;
    planet?: string;
    direction?: string;
    color?: string;
    element?: string;
  }

  interface DetailedCard extends Card {
    spirit_voice?: string;
    tradition?: string;
    interpretation?: string;
    meditation?: string;
    keywords?: string[];
  }

  class CardService {
    // Load all cards from JSON
    async getAllCards(): Promise<Card[]>

    // Get card by number
    async getCard(number: number): Promise<Card | null>

    // Get detailed card (with markdown content)
    async getDetailedCard(number: number): Promise<DetailedCard | null>

    // Draw random cards (no duplicates)
    async drawCards(count: number, exclude?: number[]): Promise<Card[]>

    // Get cards by category
    async getCardsByCategory(category: string): Promise<Card[]>
  }
  ```

- [ ] Create `/src/services/spreadService.ts`:
  ```typescript
  interface SpreadPosition {
    index: number;
    name: string;
    theme: string;
    card?: Card;
  }

  interface Spread {
    id: string;
    name: string;
    description: string;
    card_count: number;
    positions: SpreadPosition[];
  }

  interface Reading {
    spread: Spread;
    question?: string;
    cards: Card[];
    interpretation?: string;
  }

  class SpreadService {
    // Get spread definition
    async getSpread(id: string): Promise<Spread | null>

    // Get all available spreads
    async getAllSpreads(): Promise<Spread[]>

    // Create a reading
    async createReading(
      spreadId: string,
      question?: string,
      cardNumbers?: number[]
    ): Promise<Reading>
  }
  ```

- [ ] Create `/src/services/readingService.ts`:
  ```typescript
  type ReadingType = 'short' | 'in-depth';

  class ReadingService {
    // Generate reading interpretation
    async generateInterpretation(
      reading: Reading,
      type: ReadingType
    ): Promise<string>

    // Short reading: uses card.meaning only
    private async generateShortReading(reading: Reading): Promise<string>

    // In-depth reading: uses full card details
    private async generateInDepthReading(reading: Reading): Promise<string>
  }
  ```

**Deliverable**: Complete TypeScript service layer for card operations

---

### Phase 2: MCP Server Integration

#### 2.1 Adapt MCP Server
**Goal**: Convert lakota-sweat-lodge MCP to work with daemon infrastructure

**Tasks**:
- [ ] Create `/src/mcp/` directory
- [ ] Port and adapt MCP server from `lakota-sweat-lodge-mcp/src/index.ts`
- [ ] Update to use new service layer
- [ ] Add reading type support (short vs. in-depth)

**MCP Tools to Implement**:

1. **`list_all_cards`**
   - Lists all 50 cards with basic info
   - Optional filter by category

2. **`get_card`**
   - Get single card details
   - Parameters: `card_number`, `detailed: boolean`

3. **`draw_cards`**
   - Draw random cards
   - Parameters: `count`, `exclude?`
   - Returns array of card numbers (no duplicates)

4. **`list_spreads`**
   - List all available spreads
   - Returns spread names and descriptions

5. **`get_spread_info`**
   - Get detailed spread information
   - Parameters: `spread_id`

6. **`perform_reading`**
   - Complete reading with interpretation
   - Parameters:
     - `spread_id`: string
     - `question?`: string
     - `card_numbers?`: number[] (optional, draws if not provided)
     - `reading_type`: 'short' | 'in-depth'

**Deliverable**: Working MCP server with reading functionality

---

### Phase 3: Frontend Development

#### 3.1 Update Landing Page
**Goal**: Transform hero and main page to focus on Sweat Lodge Cards

**Tasks**:
- [ ] Update `src/pages/index.astro`:
  - Change title to "Lakota Sweat Lodge Cards"
  - Update hero description
  - Add cultural respect notice
  - Link to about page

- [ ] Update `src/components/Hero.tsx`:
  ```tsx
  <Hero
    title="Lakota Sweat Lodge Cards"
    subtitle="Sacred Oracle Deck MCP Server"
    description="Access all 50 cards, perform readings, and explore sacred teachings through Model Context Protocol"
    badge="SPIRITUAL ORACLE"
  />
  ```

**Deliverable**: Updated landing page with sweat lodge theme

---

#### 3.2 Build Card Dashboard
**Goal**: Replace DaemonDashboard with CardDashboard

**Tasks**:
- [ ] Create `/src/components/CardDashboard.tsx`
- [ ] Implement card browsing interface
- [ ] Add category filtering
- [ ] Show card previews in grid layout
- [ ] Click card to view details

**Layout**:
```
┌────────────────────────────────────────────────────────┐
│  [Filter: All | Great Mysteries | Supernaturals | ... ]│
├────────────────────────────────────────────────────────┤
│  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐                      │
│  │ 0   │ │ 1   │ │ 2   │ │ 3   │   ...                │
│  │WAKAN│ │ WI  │ │SKAN │ │MAKA │                      │
│  │TANKA│ │     │ │     │ │     │                      │
│  └─────┘ └─────┘ └─────┘ └─────┘                      │
│  [50 card grid continues...]                           │
└────────────────────────────────────────────────────────┘
```

**Deliverable**: Interactive card browsing interface

---

#### 3.3 Build Card Detail View
**Goal**: Show full card information

**Tasks**:
- [ ] Create `/src/components/CardDetail.tsx`
- [ ] Display all card properties
- [ ] Show detailed markdown if available
- [ ] Include spirit voice, tradition, interpretation, meditation

**Layout**:
```
┌────────────────────────────────────────────────────────┐
│  # WANI - The Four Directions                          │
│  Card 11 | Great Mysteries                             │
│  Meaning: Lessons                                      │
├────────────────────────────────────────────────────────┤
│  ## Spirit Voice                                       │
│  [Full spirit voice text...]                           │
│                                                        │
│  ## Tradition                                          │
│  [Lakota teaching...]                                  │
│                                                        │
│  ## The Card                                           │
│  [Interpretation guidance...]                          │
│                                                        │
│  ## Meditation                                         │
│  [Affirmation...]                                      │
└────────────────────────────────────────────────────────┘
```

**Deliverable**: Full card detail component

---

#### 3.4 Build Reading Interface
**Goal**: Interactive reading creation and display

**Tasks**:
- [ ] Create `/src/pages/reading.astro`
- [ ] Create `/src/components/ReadingInterface.tsx`
- [ ] Add spread selection
- [ ] Add question input
- [ ] Add "Draw Cards" button
- [ ] Display spread formation
- [ ] Show reading type toggle (short/in-depth)
- [ ] Generate and display interpretation

**Flow**:
1. User selects spread (Four Directions)
2. User enters optional question
3. User clicks "Draw Cards"
4. Cards are drawn and positioned
5. User selects reading type
6. Interpretation is generated
7. Full reading displayed with card details

**Layout**:
```
┌────────────────────────────────────────────────────────┐
│  Perform a Reading                                     │
│                                                        │
│  Spread: [Four Directions ▼]                          │
│  Question: [________________________]                  │
│                                                        │
│  [Draw Cards]                                          │
├────────────────────────────────────────────────────────┤
│           NORTH                                        │
│           [Card]                                       │
│                                                        │
│  WEST              EAST                               │
│  [Card]            [Card]                             │
│                                                        │
│           SOUTH                                        │
│           [Card]                                       │
├────────────────────────────────────────────────────────┤
│  Reading Type: ○ Short  ● In-depth                    │
│                                                        │
│  [Full interpretation appears here...]                 │
└────────────────────────────────────────────────────────┘
```

**Deliverable**: Complete reading interface

---

#### 3.5 Build Spread Visualization
**Goal**: Beautiful visual spread layouts

**Tasks**:
- [ ] Create `/src/components/SpreadLayout.tsx`
- [ ] Implement Four Directions circular layout
- [ ] Add card positioning logic
- [ ] Make cards clickable for details
- [ ] Add animations for card drawing

**Deliverable**: Visual spread component

---

### Phase 4: Reading Generation Logic

#### 4.1 Implement Short Reading
**Goal**: Quick readings using card meanings only

**Logic**:
```typescript
async generateShortReading(reading: Reading): Promise<string> {
  const { spread, cards, question } = reading;

  let interpretation = '';

  if (question) {
    interpretation += `Question: ${question}\n\n`;
  }

  interpretation += `${spread.name} Reading:\n\n`;

  for (let i = 0; i < cards.length; i++) {
    const position = spread.positions[i];
    const card = cards[i];

    interpretation += `**${position.name}**: ${card.lakota_name} - ${card.english_title}\n`;
    interpretation += `Meaning: ${card.meaning}\n`;
    interpretation += `Message: ${position.theme}\n\n`;
  }

  // Generate brief synthesis
  interpretation += this.generateBriefSynthesis(cards, spread);

  return interpretation;
}
```

**Deliverable**: Working short reading generator

---

#### 4.2 Implement In-Depth Reading
**Goal**: Comprehensive readings using all card details

**Logic**:
```typescript
async generateInDepthReading(reading: Reading): Promise<string> {
  const { spread, cards, question } = reading;

  let interpretation = '';

  // Full header with context
  interpretation += `# ${spread.name}\n\n`;

  if (question) {
    interpretation += `**Your Question**: ${question}\n\n`;
  }

  interpretation += `${spread.description}\n\n`;

  // Load detailed cards
  const detailedCards = await Promise.all(
    cards.map(c => this.cardService.getDetailedCard(c.number))
  );

  // Full position interpretations
  for (let i = 0; i < detailedCards.length; i++) {
    const position = spread.positions[i];
    const card = detailedCards[i];

    interpretation += `## ${position.name}\n\n`;
    interpretation += `**${card.lakota_name}** - ${card.english_title}\n\n`;

    if (card.spirit_voice) {
      interpretation += `### Spirit Voice\n${card.spirit_voice}\n\n`;
    }

    if (card.tradition) {
      interpretation += `### Tradition\n${card.tradition}\n\n`;
    }

    interpretation += `### Interpretation for This Position\n`;
    interpretation += this.synthesizePosition(card, position);
    interpretation += `\n\n`;
  }

  // Deep synthesis
  interpretation += `## The Circle of Guidance\n\n`;
  interpretation += this.generateDeepSynthesis(detailedCards, spread, question);

  return interpretation;
}
```

**Deliverable**: Working in-depth reading generator

---

### Phase 5: Documentation & Polish

#### 5.1 Create Documentation Pages
**Goal**: Educate users about the deck and usage

**Tasks**:
- [ ] Create `/src/pages/about.astro` - About the deck
- [ ] Create `/src/pages/spreads.astro` - Spread guide
- [ ] Create `/src/pages/respect.astro` - Cultural respect
- [ ] Create `/src/pages/api.astro` - MCP API docs

**Deliverable**: Complete documentation site

---

#### 5.2 Navigation & UX
**Goal**: Smooth user experience

**Tasks**:
- [ ] Update `src/components/Nav.tsx` with new links:
  - Home
  - Browse Cards
  - Perform Reading
  - Spreads
  - About
  - Cultural Respect
  - API Docs

- [ ] Add breadcrumbs for navigation
- [ ] Add "Mitakuye Oyasin" footer
- [ ] Implement card search
- [ ] Add keyboard navigation

**Deliverable**: Polished navigation and UX

---

### Phase 6: Advanced Features (Future)

#### 6.1 Reading History
- Save readings to local storage
- Browse past readings
- Export readings as markdown

#### 6.2 Additional Spreads
- Implement remaining spreads from the book:
  - Elemental Spread (4 cards)
  - Inipi Spread (3 cards)
  - Grandfather's Breath Spread
  - Morning Star Spread
  - etc.

#### 6.3 Card Images
- Add card artwork (if permissions obtained)
- Visual card flip animations

#### 6.4 Audio Integration
- Lakota name pronunciations
- Guided meditation audio

---

## Technical Architecture

### Data Flow

```
User Interface (Astro/React)
         ↓
Service Layer (TypeScript)
    ├── CardService
    ├── SpreadService
    └── ReadingService
         ↓
Data Layer (JSON + Markdown)
    ├── cards.json
    ├── detailed/*.md
    └── spreads.json
```

### MCP Integration

```
AI Assistant (Claude/etc)
         ↓
MCP Protocol (JSON-RPC)
         ↓
MCP Server (Cloudflare Worker)
         ↓
Service Layer
         ↓
Data Layer
```

---

## File Structure (Final)

```
sweat-lodge-cards/
├── data/
│   ├── cards/
│   │   ├── cards.json
│   │   └── detailed/
│   │       ├── 00_WAKAN_TANKA.md
│   │       └── ... (all 50)
│   ├── spreads/
│   │   ├── spreads.json
│   │   └── four_directions.md
│   └── docs/
│       ├── about_the_deck.md
│       └── cultural_respect.md
├── src/
│   ├── components/
│   │   ├── Hero.tsx
│   │   ├── Nav.tsx
│   │   ├── CardDashboard.tsx
│   │   ├── CardDetail.tsx
│   │   ├── CardGrid.tsx
│   │   ├── ReadingInterface.tsx
│   │   ├── SpreadLayout.tsx
│   │   └── Background.tsx
│   ├── services/
│   │   ├── cardService.ts
│   │   ├── spreadService.ts
│   │   └── readingService.ts
│   ├── mcp/
│   │   └── server.ts
│   ├── pages/
│   │   ├── index.astro
│   │   ├── cards.astro
│   │   ├── reading.astro
│   │   ├── spreads.astro
│   │   ├── about.astro
│   │   ├── respect.astro
│   │   └── api.astro
│   └── layouts/
│       └── Layout.astro
├── public/
│   └── ... (static assets)
├── package.json
├── astro.config.mjs
└── README.md
```

---

## Deployment

### Cloudflare Pages
- Static site deployed to Cloudflare Pages
- MCP server as Cloudflare Worker
- Data stored in KV (optional, for caching)

### Configuration
- Update `wrangler.toml` for worker deployment
- Set up proper routes
- Configure environment variables

---

## Success Criteria

### Must Have (MVP)
- ✅ All 50 cards accessible
- ✅ Four Directions spread functional
- ✅ Random card drawing (no duplicates)
- ✅ Short and in-depth readings
- ✅ MCP server working
- ✅ Beautiful web interface
- ✅ Cultural respect documentation

### Should Have
- Card search/filter
- Reading history
- Multiple spreads
- Detailed cards for all 50 (gradually)

### Could Have
- Card images
- Audio pronunciations
- Guided meditations
- Social sharing

---

## Implementation Timeline

### Week 1: Foundation
- Phase 1.1: Data structure
- Phase 1.2: Service layer
- Phase 2.1: MCP server

### Week 2: Frontend
- Phase 3.1: Landing page
- Phase 3.2: Card dashboard
- Phase 3.3: Card detail

### Week 3: Reading
- Phase 3.4: Reading interface
- Phase 3.5: Spread visualization
- Phase 4.1-4.2: Reading logic

### Week 4: Polish
- Phase 5.1: Documentation
- Phase 5.2: Navigation/UX
- Testing and refinement

---

## Next Steps

1. ✅ Review this plan
2. Get user approval
3. Begin Phase 1.1: Data structure organization
4. Build iteratively, testing each phase

---

## Notes

- **Cultural Sensitivity**: Always maintain respect for Lakota traditions
- **Gradual Enhancement**: Start with 4 detailed cards, add more over time
- **User Feedback**: Iterate based on usage patterns
- **Open Source**: Consider making this available for others to use respectfully

---

**Mitakuye Oyasin** - All My Relations
