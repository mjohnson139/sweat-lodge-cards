# Lakota Sweat Lodge Cards MCP Server - Project Summary

## What We've Built

A complete Model Context Protocol (MCP) server for performing Lakota Sweat Lodge Cards divination readings. This project packages everything we've learned and captured about the cards into a reusable, accessible format.

## Project Structure

```
lakota-sweat-lodge-mcp/
├── cards/
│   ├── lakota_sweat_lodge_cards.json    # Complete 50-card database
│   ├── 11_WANI.md                        # Four Directions (detailed)
│   ├── 13_NIYAN.md                       # Spirit of Man (detailed)
│   ├── 21_WAZI.md                        # Old Man Sorcerer (detailed)
│   └── 28_GI.md                          # The East—Yellow (detailed)
├── spreads/
│   └── four_directions_spread_guide.md   # Complete Four Directions guide
├── docs/
│   ├── about_the_deck.md                 # Historical & cultural context
│   └── cultural_respect.md               # Respectful use guidelines
├── examples/
│   └── example_reading.md                # Your actual reading documented
├── src/
│   └── index.ts                          # MCP server implementation
├── package.json
├── tsconfig.json
└── README.md                             # Complete project documentation
```

## What's Included

### 1. Complete Card Database (JSON)
- All 50 cards with:
  - Card number (0-49)
  - Lakota name
  - English title
  - Meaning/keyword
  - Category (Great Mysteries, Supernaturals, Elements)
  - Planet (for Supernaturals)
  - Direction, color, element (where applicable)

### 2. Detailed Card Files (Markdown)
Created for the four cards in your reading:
- **WANI (11)** - Complete with spirit voice, tradition, interpretation
- **NIYAN (13)** - Full teaching on Higher Self and eternal Spirit
- **WAZI (21)** - Resolution, Mars energy, Northern wisdom
- **GI (28)** - Clarity and Eastern dawn energy

**Format for each card:**
- Spirit Voice (first-person testimony)
- Tradition (Lakota teaching)
- The Card (interpretation guidance)
- Meditation (affirmation/practice)
- Keywords
- Interpretation guidelines
- Cultural context
- Related cards
- Special notes

### 3. Four Directions Spread Guide
Complete documentation including:
- Spread overview and purpose
- Visual layout
- Detailed meaning for each position (West, North, East, South)
- How to conduct a reading
- Tips for deeper readings
- When to use this spread
- Example reading format

### 4. Documentation

**about_the_deck.md:**
- Origins and creation
- Chief Archie Fire Lame Deer's biography
- The Inipi ceremony explanation
- Deck structure (all three categories explained)
- How it differs from tarot
- Card components
- Wheel of the Lodge
- Cultural context and controversy
- Physical details
- References for further learning

**cultural_respect.md:**
- Guidelines for respectful use
- Understanding appropriation vs. appreciation
- The controversy around commercialization
- Specific practices for honoring the sacred
- Red flags to avoid
- Resources for supporting Indigenous communities
- Reflection questions

### 5. Example Reading
Your actual Four Directions reading fully documented:
- Context and question
- Cards drawn with positions
- Complete interpretation for each position
- How the cards connect (circle message)
- Practical guidance
- Deep wisdom extracted
- Reflection on the reading's power

### 6. MCP Server Implementation

**Features:**
- `draw_cards` - Draw random cards (with optional spread specification)
- `get_card_details` - Get full information for specific cards
- `get_spread_info` - Load spread documentation
- `perform_reading` - Complete reading with interpretation

**Capabilities:**
- Draws random cards or uses provided card numbers
- Formats Four Directions spread layout
- Loads detailed card files when available
- Generates complete reading structure
- Handles errors gracefully

## What's Still Needed

### 1. Remaining Card Detail Files (46 cards)
You have 4 detailed card files. To complete the project, you'll need to create similar markdown files for the other 46 cards using the book.

**Template to follow:** See the existing files (11_WANI.md, etc.)

**Process:**
1. Photograph the book pages for each card
2. Extract the four components: Spirit Voice, Tradition, The Card, Meditation
3. Create markdown file using the established format
4. Add interpretation guidance, keywords, related cards

### 2. Additional Spreads
The deck book includes other spreads:
- Elemental Spread (Fire, Water, Air, Earth)
- Inipi Spread (Fire Pit, Unci, Lodge)
- Grandfather's Breath Spread
- Grandmother's Path Spread
- Tree of Life Spread
- Morning Star Spread

Each would need:
- Complete documentation like the Four Directions guide
- Position meanings
- Usage guidance
- Implementation in the MCP server

### 3. Testing and Refinement
- Test the MCP server with actual MCP clients
- Verify all tools work as expected
- Refine error handling
- Add more sophisticated interpretation generation
- Consider AI-assisted reading interpretation

### 4. Enhanced Features (Optional)
- Card image integration (if you have permission)
- Reading journal/history
- Multiple spread support
- Guided meditation texts
- Audio pronunciations of Lakota names
- Connection to more extensive Lakota teachings

## How to Use This Project

### Installation

```bash
# Extract the tarball
tar -xzf lakota-sweat-lodge-mcp.tar.gz
cd lakota-sweat-lodge-mcp

# Install dependencies
npm install

# Build the TypeScript
npm run build
```

### Configure in Claude Desktop

Add to your Claude Desktop config:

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

### Use the Tools

Once configured, you can:

1. **Draw cards:**
   ```
   Use the draw_cards tool to draw 4 cards for a Four Directions reading
   ```

2. **Get card details:**
   ```
   Use get_card_details to see full information for cards 11, 13, 21, 28
   ```

3. **Perform a reading:**
   ```
   Use perform_reading with spread_type "four_directions" and question 
   "What guidance do I need for this life transition?"
   ```

4. **Learn about spreads:**
   ```
   Use get_spread_info for "four_directions" to see how to do the spread
   ```

## Next Steps

### Immediate
1. Test the MCP server in your environment
2. Verify it loads and functions correctly
3. Try performing a reading through the MCP interface

### Short Term
1. Continue documenting cards as you work with them
2. Add more card detail files when you reference the book
3. Consider which additional spreads you want to implement

### Long Term
1. Complete all 50 card detail files
2. Implement all spreads from the book
3. Share on GitHub for others to use (with proper cultural context)
4. Consider contributing to MCP ecosystem

## Files Provided

### In the Tarball
Complete project structure with all files listed above.

### Separately Available
- `lakota_sweat_lodge_cards.json` - Standalone card database
- `four_directions_spread_guide.md` - Standalone spread guide
- `four_directions_reading_for_family.md` - Your personal reading document

## Technical Notes

### Dependencies
- `@modelcontextprotocol/sdk` - MCP protocol implementation
- TypeScript for type safety
- Node.js 18+ required

### Data Format
- JSON for structured card data
- Markdown for human-readable documentation
- TypeScript for server implementation

### Extensibility
The structure is designed to be easily extended:
- Add new cards by creating markdown files
- Add new spreads by creating guide files and implementing logic
- Add new tools by following the existing pattern

## Acknowledgments

All card information, teachings, and wisdom come from:
- **"The Lakota Sweat Lodge Cards: Spiritual Teachings of the Sioux"** by Chief Archie Fire Lame Deer with Helene Sarkis (1993)
- Destiny Books / Inner Traditions

This project is created with deep respect for the sacred origins of these teachings.

## License

MIT License for the code implementation. 

The card content, teachings, and text are derived from the copyrighted book and are included here for educational and spiritual practice purposes. This is a non-commercial, respectful implementation meant to honor and preserve these teachings.

---

**Remember:** These cards are sacred teaching tools rooted in Lakota spirituality. Approach them with reverence, use them for genuine spiritual growth, and always honor their cultural origins.

**Mitakuye Oyasin** - All My Relations
