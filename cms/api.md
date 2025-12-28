# Lakota Sweat Lodge Cards - API Documentation

## Overview

The Sweat Lodge Cards MCP Server provides programmatic access to the 50 Lakota Sweat Lodge Cards oracle deck.

## Protocol

This is an MCP (Model Context Protocol) server that communicates via stdio using JSON-RPC 2.0.

## Starting the Server

```bash
bun run src/mcp/server.ts
```

## Available Tools

### list_all_cards

List all 50 cards with optional category filter.

**Parameters:**
- `category` (optional): Filter by category
  - `great_mysteries` (cards 0-16)
  - `supernaturals` (cards 17-24)
  - `elements_of_sweat_lodge` (cards 25-49)

### get_card

Get detailed information about a specific card.

**Parameters:**
- `card_number` (required): Card number (0-49)
- `detailed` (optional): Include full markdown content if available

### draw_cards

Draw random cards from the deck with no duplicates.

**Parameters:**
- `count` (required): Number of cards to draw (1-50)
- `exclude` (optional): Array of card numbers to exclude

### list_spreads

List all available spreads with descriptions.

### get_spread_info

Get detailed information about a specific spread.

**Parameters:**
- `spread_id` (required): ID of the spread (e.g., "four_directions")

### perform_reading

Perform a complete reading with interpretation.

**Parameters:**
- `spread_id` (required): ID of the spread to use
- `question` (optional): The question for the reading
- `card_numbers` (optional): Pre-drawn card numbers (draws random if not provided)
- `reading_type` (optional): "short" or "in-depth" (default: "short")

## Example Usage

### List All Cards

```json
{
  "jsonrpc": "2.0",
  "method": "tools/call",
  "params": {
    "name": "list_all_cards",
    "arguments": {}
  },
  "id": 1
}
```

### Perform a Reading

```json
{
  "jsonrpc": "2.0",
  "method": "tools/call",
  "params": {
    "name": "perform_reading",
    "arguments": {
      "spread_id": "four_directions",
      "question": "What guidance do I need today?",
      "reading_type": "in-depth"
    }
  },
  "id": 2
}
```

## MCP Client Configuration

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

## Cultural Note

This deck was created by Chief Archie Fire Lame Deer. We maintain deep respect for Lakota traditions.

**Mitakuye Oyasin** - All My Relations 🙏