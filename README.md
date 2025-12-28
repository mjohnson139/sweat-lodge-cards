<p align="center">
  <img src="public/favicon.png" alt="Sweat Lodge Cards" width="120">
</p>

<h1 align="center">Lakota Sweat Lodge Cards</h1>

<p align="center">
  <b>MCP Server for Sacred Oracle Card Readings</b>
  <br />
  <i>Access 50 cards, perform readings, and explore Lakota teachings through the Model Context Protocol</i>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/MCP-Server-blue" alt="MCP Server">
  <img src="https://img.shields.io/badge/Cards-50-green" alt="50 Cards">
  <img src="https://img.shields.io/badge/Bun-Runtime-orange" alt="Bun">
</p>

---

## What is This?

This is an MCP (Model Context Protocol) server that provides programmatic access to the Lakota Sweat Lodge Cards, a sacred oracle deck created by **Chief Archie Fire Lame Deer**.

The deck contains 50 cards organized into three categories:
- **Great Mysteries (0-16)**: Aspects of Wakan Tanka (the Great Spirit)
- **Supernaturals (17-24)**: Beings corresponding to planetary energies
- **Elements of Sweat Lodge (25-49)**: Ceremonial elements and directional energies

## Features

- 🎴 **All 50 Cards** - Complete card database with Lakota names, meanings, and attributes
- 🔮 **Perform Readings** - Short or in-depth interpretations
- 🧭 **Four Directions Spread** - Sacred circle drawing wisdom from the cardinal directions
- 🎲 **Random Drawing** - Draw cards with no duplicates
- 📚 **Detailed Content** - Spirit voice, tradition, and meditation for select cards

## Quick Start

```bash
# Clone the repository
git clone https://github.com/your-username/sweat-lodge-cards.git
cd sweat-lodge-cards

# Install dependencies
bun install

# Run the MCP server
bun run mcp

# Run tests
bun test
```

## MCP Tools

| Tool | Description |
|------|-------------|
| `list_all_cards` | List all 50 cards with optional category filter |
| `get_card` | Get basic or detailed card information |
| `draw_cards` | Draw random cards with no duplicates |
| `list_spreads` | List available spreads |
| `get_spread_info` | Get spread details and guide |
| `perform_reading` | Complete reading with interpretation |

## MCP Integration

Add to your MCP client configuration:

```json
{
  "mcpServers": {
    "sweat-lodge-cards": {
      "command": "bun",
      "args": ["run", "/path/to/sweat-lodge-cards/src/mcp/server.ts"]
    }
  }
}
```

## Data Structure

```
data/
├── cards/
│   ├── cards.json              # All 50 cards
│   └── detailed/               # Detailed card content
│       ├── 11_WANI.md
│       ├── 13_NIYAN.md
│       ├── 21_WAZI.md
│       └── 28_GI.md
└── spreads/
    ├── spreads.json            # Spread definitions
    └── four_directions_spread_guide.md
```

## The Four Directions Spread

A sacred circle providing balanced perspective:

| Position | Direction | Theme |
|----------|-----------|-------|
| 1 | West (Black) | Meditation - What needs quiet contemplation |
| 2 | North (Red) | Renewal - Path for revitalization through wisdom |
| 3 | East (Yellow) | Clarity - New vision and understanding dawning |
| 4 | South (White) | Growth - Fertile ground for new perspective |

## Reading Types

### Short Reading
Uses card meanings only for quick guidance:
- Card name and meaning
- Position interpretation
- Brief synthesis

### In-Depth Reading
Includes full card details for comprehensive guidance:
- Spirit Voice (card's message)
- Tradition (Lakota teaching)
- The Card (interpretation guidance)
- Meditation (affirmation)
- Circle of Guidance synthesis

## Testing

```bash
# Run all tests
bun test

# Run with watch mode
bun test --watch

# Run with coverage
bun test --coverage
```

## Cultural Respect

These teachings come from the Lakota tradition. This project approaches them with deep respect and gratitude for Chief Archie Fire Lame Deer's gift of sharing this wisdom.

**This is not entertainment, but spiritual practice.**

## Credits

- **Deck Creator**: Chief Archie Fire Lame Deer
- **Artwork**: Helene Sarkis
- **Published**: 1993 by Destiny Books

---

<p align="center">
  <b>Mitakuye Oyasin</b> - All My Relations 🙏
</p>
