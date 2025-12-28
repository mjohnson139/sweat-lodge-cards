#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { CardService } from "../services/cardService.js";
import { SpreadService } from "../services/spreadService.js";
import { ReadingService, ReadingType } from "../services/readingService.js";

// Initialize services
const cardService = new CardService();
const spreadService = new SpreadService(cardService);
const readingService = new ReadingService(cardService);

// Create server
const server = new Server(
  {
    name: "sweat-lodge-cards",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Tool handlers
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "list_all_cards",
        description:
          "List all 50 cards from the Lakota Sweat Lodge deck with basic information. Optional category filter.",
        inputSchema: {
          type: "object",
          properties: {
            category: {
              type: "string",
              description:
                "Optional: filter by category (great_mysteries, supernaturals, elements_of_sweat_lodge)",
              enum: [
                "great_mysteries",
                "supernaturals",
                "elements_of_sweat_lodge",
              ],
            },
          },
        },
      },
      {
        name: "get_card",
        description:
          "Get detailed information about a specific card by number. Can retrieve full detailed content if available.",
        inputSchema: {
          type: "object",
          properties: {
            card_number: {
              type: "number",
              description: "Card number (0-49)",
              minimum: 0,
              maximum: 49,
            },
            detailed: {
              type: "boolean",
              description:
                "If true, includes full markdown content with spirit voice, tradition, etc. (if available)",
              default: false,
            },
          },
          required: ["card_number"],
        },
      },
      {
        name: "draw_cards",
        description:
          "Draw random cards from the deck with no duplicates. Can exclude specific cards.",
        inputSchema: {
          type: "object",
          properties: {
            count: {
              type: "number",
              description: "Number of cards to draw (1-50)",
              minimum: 1,
              maximum: 50,
            },
            exclude: {
              type: "array",
              items: {
                type: "number",
                minimum: 0,
                maximum: 49,
              },
              description: "Optional: array of card numbers to exclude from drawing",
            },
          },
          required: ["count"],
        },
      },
      {
        name: "list_spreads",
        description:
          "List all available spreads with their descriptions and card counts.",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },
      {
        name: "get_spread_info",
        description:
          "Get detailed information about a specific spread, including position meanings and usage guide.",
        inputSchema: {
          type: "object",
          properties: {
            spread_id: {
              type: "string",
              description: "ID of the spread (e.g., 'four_directions')",
            },
          },
          required: ["spread_id"],
        },
      },
      {
        name: "perform_reading",
        description:
          "Perform a complete reading with interpretation. Can use pre-drawn cards or draw new ones. Supports short or in-depth reading types.",
        inputSchema: {
          type: "object",
          properties: {
            spread_id: {
              type: "string",
              description: "ID of the spread to use (e.g., 'four_directions')",
            },
            question: {
              type: "string",
              description: "Optional: the question or situation for the reading",
            },
            card_numbers: {
              type: "array",
              items: {
                type: "number",
                minimum: 0,
                maximum: 49,
              },
              description:
                "Optional: pre-drawn card numbers. If not provided, cards will be drawn randomly.",
            },
            reading_type: {
              type: "string",
              description:
                "Type of reading: 'short' (quick meanings) or 'in-depth' (full details with spirit voice, tradition, etc.)",
              enum: ["short", "in-depth"],
              default: "short",
            },
          },
          required: ["spread_id"],
        },
      },
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    if (name === "list_all_cards") {
      const category = args.category as string | undefined;

      let cards;
      if (category) {
        cards = await cardService.getCardsByCategory(category);
      } else {
        cards = await cardService.getAllCards();
      }

      let output = `# Lakota Sweat Lodge Cards\n\n`;
      output += `**Total Cards:** ${cards.length}\n\n`;

      if (category) {
        output += `**Category:** ${category}\n\n`;
      }

      output += `## Cards\n\n`;

      for (const card of cards) {
        output += `**${card.number}. ${card.lakota_name}** - ${card.english_title}\n`;
        output += `  - Meaning: ${card.meaning}\n`;
        output += `  - Category: ${card.category}\n`;
        if (card.planet) output += `  - Planet: ${card.planet}\n`;
        if (card.direction) output += `  - Direction: ${card.direction}\n`;
        if (card.color) output += `  - Color: ${card.color}\n`;
        if (card.element) output += `  - Element: ${card.element}\n`;
        output += `\n`;
      }

      return {
        content: [{ type: "text", text: output }],
      };
    }

    if (name === "get_card") {
      const cardNumber = args.card_number as number;
      const detailed = args.detailed as boolean | undefined;

      if (cardNumber < 0 || cardNumber > 49) {
        throw new Error("Card number must be between 0 and 49");
      }

      let output = "";

      if (detailed) {
        const card = await cardService.getDetailedCard(cardNumber);
        if (!card) {
          throw new Error(`Card ${cardNumber} not found`);
        }

        output += `# ${card.lakota_name} - ${card.english_title}\n\n`;
        output += `**Card Number:** ${card.number}\n`;
        output += `**Category:** ${card.category}\n`;
        output += `**Meaning:** ${card.meaning}\n`;

        if (card.planet) output += `**Planet:** ${card.planet}\n`;
        if (card.direction) output += `**Direction:** ${card.direction}\n`;
        if (card.color) output += `**Color:** ${card.color}\n`;
        if (card.element) output += `**Element:** ${card.element}\n`;

        output += `\n`;

        if (card.detailed_content) {
          output += card.detailed_content;
        } else {
          output += `\n*Note: Detailed content not available for this card. Only basic information shown.*\n`;
        }
      } else {
        const card = await cardService.getCard(cardNumber);
        if (!card) {
          throw new Error(`Card ${cardNumber} not found`);
        }

        output += `# ${card.lakota_name} - ${card.english_title}\n\n`;
        output += `**Card Number:** ${card.number}\n`;
        output += `**Category:** ${card.category}\n`;
        output += `**Meaning:** ${card.meaning}\n`;

        if (card.planet) output += `**Planet:** ${card.planet}\n`;
        if (card.direction) output += `**Direction:** ${card.direction}\n`;
        if (card.color) output += `**Color:** ${card.color}\n`;
        if (card.element) output += `**Element:** ${card.element}\n`;
      }

      return {
        content: [{ type: "text", text: output }],
      };
    }

    if (name === "draw_cards") {
      const count = args.count as number;
      const exclude = args.exclude as number[] | undefined;

      if (count < 1 || count > 50) {
        throw new Error("Count must be between 1 and 50");
      }

      const drawnCards = await cardService.drawCards(count, exclude);

      let output = `# Cards Drawn\n\n`;
      output += `**Count:** ${drawnCards.length}\n\n`;

      if (exclude && exclude.length > 0) {
        output += `**Excluded:** ${exclude.join(", ")}\n\n`;
      }

      output += `## Drawn Cards\n\n`;

      for (const card of drawnCards) {
        output += `**${card.number}. ${card.lakota_name}** (${card.english_title}) - ${card.meaning}\n`;
      }

      output += `\n**Card Numbers:** ${drawnCards.map((c) => c.number).join(", ")}\n`;

      return {
        content: [{ type: "text", text: output }],
      };
    }

    if (name === "list_spreads") {
      const spreads = await spreadService.getAllSpreads();

      let output = `# Available Spreads\n\n`;

      for (const spread of spreads) {
        output += `## ${spread.name}\n\n`;
        output += `**ID:** ${spread.id}\n`;
        output += `**Card Count:** ${spread.card_count}\n`;
        output += `**Description:** ${spread.description}\n\n`;
        output += `**Positions:**\n`;
        for (const pos of spread.positions) {
          output += `- ${pos.name}: ${pos.theme}\n`;
        }
        output += `\n`;
      }

      return {
        content: [{ type: "text", text: output }],
      };
    }

    if (name === "get_spread_info") {
      const spreadId = args.spread_id as string;

      const spread = await spreadService.getSpread(spreadId);
      if (!spread) {
        throw new Error(`Spread not found: ${spreadId}`);
      }

      let output = `# ${spread.name}\n\n`;
      output += `**ID:** ${spread.id}\n`;
      output += `**Card Count:** ${spread.card_count}\n`;
      output += `**Description:** ${spread.description}\n\n`;

      output += `## Positions\n\n`;
      for (const pos of spread.positions) {
        output += `### ${pos.name}\n`;
        output += `${pos.theme}\n\n`;
      }

      const guide = await spreadService.getSpreadGuide(spreadId);
      if (guide) {
        output += `\n## Spread Guide\n\n`;
        output += guide;
      }

      return {
        content: [{ type: "text", text: output }],
      };
    }

    if (name === "perform_reading") {
      const spreadId = args.spread_id as string;
      const question = args.question as string | undefined;
      const cardNumbers = args.card_numbers as number[] | undefined;
      const readingType = (args.reading_type as ReadingType) || "short";

      // Create the reading
      const reading = await spreadService.createReading(
        spreadId,
        question,
        cardNumbers
      );

      // Generate interpretation
      const interpretation = await readingService.generateInterpretation(
        reading,
        readingType
      );

      // Format for display
      const output = readingService.formatReadingForDisplay(
        reading,
        interpretation
      );

      return {
        content: [{ type: "text", text: output }],
      };
    }

    throw new Error(`Unknown tool: ${name}`);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    return {
      content: [{ type: "text", text: `Error: ${errorMessage}` }],
      isError: true,
    };
  }
});

// Start server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Sweat Lodge Cards MCP server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
