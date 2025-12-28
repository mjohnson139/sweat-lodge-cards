# Lakota Sweat Lodge Cards - MCP Server

A Model Context Protocol (MCP) server for performing divination readings with the Lakota Sweat Lodge Cards, a sacred oracle deck created by Chief Archie Fire Lame Deer.

## About the Deck

The Lakota Sweat Lodge Cards are a 50-card oracle deck rooted in the sacred Inipi (sweat lodge) purification ceremony of the Lakota people. Created by Chief Archie Fire Lame Deer (Tȟáȟča Hušté), a legitimate Lakota medicine man, in collaboration with designer Helene Sarkis and published in October 1993.

### Key Differences from Tarot

- **Purpose:** Spiritual teaching and self-discovery, not fortune-telling
- **Structure:** 50 cards with no suits or court cards
- **Reading:** Cards are read only upright (no reversals)
- **Focus:** Healing, growth, and understanding life's sacred cycles

### Deck Structure

The 50 cards are organized into three categories:

1. **The Sixteen Great Mysteries (Cards 0-16):** Aspects of Wakan Tanka (the Great Spirit)
2. **The Eight Supernaturals (Cards 17-24):** Spirit beings associated with planetary energies
3. **Elements of the Sweat Lodge (Cards 25-49):** Ceremonial elements and directional energies

## Features

This MCP server provides:

- **Complete card database** - All 50 cards with meanings, spirit voices, and interpretations
- **Four Directions Spread** - The primary spread for cyclical issues and balanced perspective
- **Reading generation** - AI-powered interpretations combining card meanings with spread positions
- **Cultural context** - Authentic Lakota teachings and ceremonial background
- **Example readings** - Real readings demonstrating the cards' wisdom

## Installation

```bash
npm install lakota-sweat-lodge-mcp
```

Or clone and build from source:

```bash
git clone https://github.com/yourusername/lakota-sweat-lodge-mcp.git
cd lakota-sweat-lodge-mcp
npm install
npm run build
```

## Usage

### As an MCP Server

Configure in your MCP client (Claude Desktop, etc.):

```json
{
  "mcpServers": {
    "lakota-sweat-lodge": {
      "command": "node",
      "args": ["/path/to/lakota-sweat-lodge-mcp/build/index.js"]
    }
  }
}
```

### Available Tools

#### `draw_cards`
Draw random cards from the deck.

```javascript
{
  "count": 4,  // Number of cards to draw (1-50)
  "spread": "four_directions"  // Optional: specify spread type
}
```

#### `get_card_details`
Get detailed information about specific cards.

```javascript
{
  "card_numbers": [11, 13, 21, 28]  // Array of card numbers
}
```

#### `perform_reading`
Perform a complete reading with interpretation.

```javascript
{
  "spread_type": "four_directions",
  "question": "What guidance do I need for this transition?",
  "cards": [11, 28, 13, 21]  // Pre-drawn cards, or omit to draw randomly
}
```

#### `get_spread_info`
Get information about available spreads.

```javascript
{
  "spread_name": "four_directions"
}
```

## Spreads

### Four Directions Spread

The primary spread, especially suitable for:
- Cyclical life patterns
- Seasonal transitions
- Relationship dynamics
- Health journeys
- Major life decisions
- Seeking wholeness and balance

**Positions:**
1. **West (Meditation):** What needs quiet contemplation
2. **North (Renewal):** Path for revitalization through wisdom
3. **East (Clarity):** New vision and understanding dawning
4. **South (Growth):** Fertile ground for new perspective

## Project Structure

```
lakota-sweat-lodge-mcp/
├── cards/
│   ├── lakota_sweat_lodge_cards.json    # Complete card database
│   ├── 11_WANI.md                        # Detailed card files
│   ├── 13_NIYAN.md
│   ├── 21_WAZI.md
│   ├── 28_GI.md
│   └── ...                               # (remaining 46 cards)
├── spreads/
│   └── four_directions_spread_guide.md   # Complete spread documentation
├── docs/
│   ├── about_the_deck.md                 # Historical and cultural context
│   ├── card_categories.md                # Explanation of the three categories
│   ├── how_to_read.md                    # Reading guidance
│   └── cultural_respect.md               # Guidelines for respectful use
├── examples/
│   └── example_reading.md                # Real reading example
├── images/
│   └── (card images if available)
├── src/
│   ├── index.ts                          # MCP server implementation
│   ├── cards.ts                          # Card data and utilities
│   ├── spreads.ts                        # Spread logic
│   └── readings.ts                       # Reading generation
├── package.json
├── tsconfig.json
└── README.md
```

## Development

```bash
# Install dependencies
npm install

# Build
npm run build

# Run tests
npm test

# Development mode with auto-reload
npm run dev
```

## Cultural Respect

These cards are rooted in sacred Lakota spiritual practices. Please approach them with respect:

- Use the cards for genuine spiritual reflection, not casual entertainment
- Honor the teachings and don't commercialize sacred practices inappropriately
- Remember the controversy around commercialization of Indigenous spirituality
- Acknowledge that Chief Archie Fire Lame Deer created these to share teachings
- Recognize the ongoing debate within Indigenous communities about this sharing

See [docs/cultural_respect.md](docs/cultural_respect.md) for more guidance.

## Contributing

Contributions welcome! Please:

1. Respect the sacred nature of these teachings
2. Maintain accuracy to the original deck and book
3. Follow the existing documentation style
4. Test thoroughly before submitting PRs

## License

MIT License - See LICENSE file for details

## Acknowledgments

- **Chief Archie Fire Lame Deer (Tȟáȟča Hušté)** - Creator and spiritual source
- **Helene Sarkis** - Designer
- **Ann Louise Goulene** - Spirit voices and traditional meanings
- **Wendy Meg Siegel** - Interpretive texts and spread concepts
- **Destiny Books / Inner Traditions** - Original publisher (1993)

## References

- Original deck and book: "The Lakota Sweat Lodge Cards: Spiritual Teachings of the Sioux" (1993)
- ISBN: 978-0892814565
- Publisher: Destiny Books (Inner Traditions)

## Disclaimer

This is an independent implementation for educational and spiritual practice purposes. It is not affiliated with or endorsed by the original publishers or creators. All teachings are attributed to their proper sources.

The cards and their interpretations come from the original 1993 publication. This MCP server simply makes these teachings accessible through modern technology while maintaining respect for their sacred origins.
