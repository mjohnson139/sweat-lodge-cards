#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { readFile } from "fs/promises";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load card data
const cardsDataPath = join(__dirname, "../cards/lakota_sweat_lodge_cards.json");
let cardsData: any;

try {
  const data = await readFile(cardsDataPath, "utf-8");
  cardsData = JSON.parse(data);
} catch (error) {
  console.error("Failed to load cards data:", error);
  process.exit(1);
}

// Helper functions
function getCardByNumber(cardNumber: number) {
  return cardsData.cards.find((card: any) => card.number === cardNumber);
}

function drawRandomCards(count: number): number[] {
  const availableNumbers = Array.from({ length: 50 }, (_, i) => i);
  const drawn: number[] = [];
  
  for (let i = 0; i < count && availableNumbers.length > 0; i++) {
    const randomIndex = Math.floor(Math.random() * availableNumbers.length);
    drawn.push(availableNumbers[randomIndex]);
    availableNumbers.splice(randomIndex, 1);
  }
  
  return drawn.sort((a, b) => a - b);
}

function formatCardForDisplay(card: any): string {
  let output = `# ${card.lakota_name} - ${card.english_title}\n\n`;
  output += `**Card Number:** ${card.number}\n`;
  output += `**Category:** ${card.category}\n`;
  output += `**Meaning:** ${card.meaning}\n`;
  
  if (card.planet) {
    output += `**Planet:** ${card.planet}\n`;
  }
  if (card.direction) {
    output += `**Direction:** ${card.direction}\n`;
  }
  if (card.color) {
    output += `**Color:** ${card.color}\n`;
  }
  if (card.element) {
    output += `**Element:** ${card.element}\n`;
  }
  
  return output;
}

async function loadCardDetails(cardNumber: number): Promise<string> {
  const cardFilePath = join(__dirname, `../cards/${cardNumber}_*.md`);
  
  try {
    // Try to load the detailed markdown file
    const { glob } = await import('glob');
    const files = await glob(cardFilePath.replace(/\\/g, '/'));
    
    if (files.length > 0) {
      return await readFile(files[0], 'utf-8');
    }
  } catch (error) {
    // Fall back to basic card info if detailed file doesn't exist
  }
  
  const card = getCardByNumber(cardNumber);
  return card ? formatCardForDisplay(card) : `Card ${cardNumber} not found.`;
}

// Create server
const server = new Server(
  {
    name: "lakota-sweat-lodge",
    version: "0.1.0",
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
        name: "draw_cards",
        description: "Draw random cards from the Lakota Sweat Lodge deck. Returns card numbers that can be used with get_card_details.",
        inputSchema: {
          type: "object",
          properties: {
            count: {
              type: "number",
              description: "Number of cards to draw (1-50)",
              minimum: 1,
              maximum: 50,
            },
            spread: {
              type: "string",
              description: "Optional: specify spread type (e.g., 'four_directions')",
              enum: ["four_directions"],
            },
          },
          required: ["count"],
        },
      },
      {
        name: "get_card_details",
        description: "Get detailed information about specific cards by their numbers. Returns full card meanings, spirit voices, and interpretations.",
        inputSchema: {
          type: "object",
          properties: {
            card_numbers: {
              type: "array",
              items: {
                type: "number",
                minimum: 0,
                maximum: 49,
              },
              description: "Array of card numbers (0-49) to retrieve",
            },
          },
          required: ["card_numbers"],
        },
      },
      {
        name: "get_spread_info",
        description: "Get information about available spreads and how to use them",
        inputSchema: {
          type: "object",
          properties: {
            spread_name: {
              type: "string",
              description: "Name of the spread to get info about",
              enum: ["four_directions"],
            },
          },
        },
      },
      {
        name: "perform_reading",
        description: "Perform a complete reading with interpretation. Can use pre-drawn cards or draw new ones.",
        inputSchema: {
          type: "object",
          properties: {
            spread_type: {
              type: "string",
              description: "Type of spread to use",
              enum: ["four_directions"],
            },
            question: {
              type: "string",
              description: "The question or situation for the reading",
            },
            cards: {
              type: "array",
              items: {
                type: "number",
                minimum: 0,
                maximum: 49,
              },
              description: "Optional: pre-drawn card numbers. If not provided, cards will be drawn randomly.",
            },
          },
          required: ["spread_type"],
        },
      },
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    if (name === "draw_cards") {
      const count = args.count as number;
      const spread = args.spread as string | undefined;
      
      if (count < 1 || count > 50) {
        throw new Error("Count must be between 1 and 50");
      }
      
      const drawnCards = drawRandomCards(count);
      const cardInfo = drawnCards.map(num => {
        const card = getCardByNumber(num);
        return `${num}: ${card.lakota_name} (${card.english_title}) - ${card.meaning}`;
      }).join("\n");
      
      let response = `# Cards Drawn\n\n${cardInfo}\n\n`;
      
      if (spread === "four_directions" && count === 4) {
        response += `## Four Directions Spread Layout\n\n`;
        response += `           NORTH\n`;
        response += `           ${drawnCards[1]}\n\n`;
        response += `WEST                      EAST\n`;
        response += `${drawnCards[0]}                        ${drawnCards[2]}\n\n`;
        response += `           SOUTH\n`;
        response += `           ${drawnCards[3]}\n\n`;
        response += `Use get_card_details with these numbers to see full meanings.\n`;
      }
      
      return {
        content: [{ type: "text", text: response }],
      };
    }

    if (name === "get_card_details") {
      const cardNumbers = args.card_numbers as number[];
      
      const details = await Promise.all(
        cardNumbers.map(async (num) => {
          const details = await loadCardDetails(num);
          return `\n---\n\n${details}`;
        })
      );
      
      return {
        content: [{ type: "text", text: details.join("\n") }],
      };
    }

    if (name === "get_spread_info") {
      const spreadName = args.spread_name as string | undefined;
      
      if (!spreadName || spreadName === "four_directions") {
        const spreadPath = join(__dirname, "../spreads/four_directions_spread_guide.md");
        const spreadInfo = await readFile(spreadPath, "utf-8");
        
        return {
          content: [{ type: "text", text: spreadInfo }],
        };
      }
      
      throw new Error(`Unknown spread: ${spreadName}`);
    }

    if (name === "perform_reading") {
      const spreadType = args.spread_type as string;
      const question = args.question as string | undefined;
      let cards = args.cards as number[] | undefined;
      
      // Draw cards if not provided
      if (!cards) {
        if (spreadType === "four_directions") {
          cards = drawRandomCards(4);
        } else {
          throw new Error(`Unknown spread type: ${spreadType}`);
        }
      }
      
      // Validate card count for spread
      if (spreadType === "four_directions" && cards.length !== 4) {
        throw new Error("Four Directions spread requires exactly 4 cards");
      }
      
      // Get card details
      const cardDetails = await Promise.all(
        cards.map(num => loadCardDetails(num))
      );
      
      // Build reading
      let reading = `# Lakota Sweat Lodge Cards Reading\n\n`;
      
      if (question) {
        reading += `**Question/Situation:** ${question}\n\n`;
      }
      
      reading += `**Spread:** Four Directions\n\n`;
      reading += `## Cards Drawn\n\n`;
      
      if (spreadType === "four_directions") {
        const positions = ["West (Meditation)", "North (Renewal)", "East (Clarity)", "South (Growth)"];
        
        reading += "```\n";
        reading += `           NORTH\n`;
        reading += `           Card ${cards[1]}\n\n`;
        reading += `WEST                      EAST\n`;
        reading += `Card ${cards[0]}                   Card ${cards[2]}\n\n`;
        reading += `           SOUTH\n`;
        reading += `           Card ${cards[3]}\n`;
        reading += "```\n\n";
        
        reading += `## Position Meanings\n\n`;
        for (let i = 0; i < 4; i++) {
          const card = getCardByNumber(cards[i]);
          reading += `### ${positions[i]}: ${card.lakota_name} (${card.english_title})\n`;
          reading += `**Meaning:** ${card.meaning}\n\n`;
        }
        
        reading += `\n## Detailed Card Interpretations\n\n`;
        reading += cardDetails.join("\n---\n\n");
        
        reading += `\n\n## Guidance for Interpretation\n\n`;
        reading += `Remember that all life is a circle. Allow the messages from each direction to blend into a unified teaching:\n\n`;
        reading += `- **West** shows what needs quiet contemplation\n`;
        reading += `- **North** offers the path for renewal through wisdom\n`;
        reading += `- **East** brings clarity and new vision\n`;
        reading += `- **South** reveals fertile ground for growth\n\n`;
        reading += `Take time to meditate on each position, then see how they connect to form the complete circle of guidance.\n`;
      }
      
      return {
        content: [{ type: "text", text: reading }],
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
  console.error("Lakota Sweat Lodge Cards MCP server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
