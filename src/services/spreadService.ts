import { readFile } from "fs/promises";
import { join } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import { Card, CardService } from "./cardService.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export interface SpreadPosition {
  index: number;
  name: string;
  theme: string;
  card?: Card;
}

export interface Spread {
  id: string;
  name: string;
  description: string;
  card_count: number;
  positions: SpreadPosition[];
}

export interface Reading {
  spread: Spread;
  question?: string;
  cards: Card[];
  timestamp: number;
}

interface SpreadsData {
  spreads: Spread[];
}

export class SpreadService {
  private spreadsData: SpreadsData | null = null;
  private dataPath: string;
  private cardService: CardService;

  constructor(cardService: CardService, dataPath?: string) {
    this.cardService = cardService;
    this.dataPath =
      dataPath || join(__dirname, "../../data/spreads/spreads.json");
  }

  private async loadSpreadsData(): Promise<SpreadsData> {
    if (!this.spreadsData) {
      const data = await readFile(this.dataPath, "utf-8");
      this.spreadsData = JSON.parse(data);
    }
    return this.spreadsData;
  }

  async getSpread(id: string): Promise<Spread | null> {
    const data = await this.loadSpreadsData();
    return data.spreads.find((spread) => spread.id === id) || null;
  }

  async getAllSpreads(): Promise<Spread[]> {
    const data = await this.loadSpreadsData();
    return data.spreads;
  }

  async getSpreadGuide(id: string): Promise<string | null> {
    try {
      const guidePath = join(
        __dirname,
        "../../data/spreads",
        `${id}_spread_guide.md`
      );
      return await readFile(guidePath, "utf-8");
    } catch (error) {
      // Try alternative naming
      try {
        const altGuidePath = join(__dirname, "../../data/spreads", `${id}.md`);
        return await readFile(altGuidePath, "utf-8");
      } catch {
        return null;
      }
    }
  }

  async createReading(
    spreadId: string,
    question?: string,
    cardNumbers?: number[]
  ): Promise<Reading> {
    const spread = await this.getSpread(spreadId);
    if (!spread) {
      throw new Error(`Spread not found: ${spreadId}`);
    }

    let cards: Card[];

    if (cardNumbers) {
      if (cardNumbers.length !== spread.card_count) {
        throw new Error(
          `Spread requires ${spread.card_count} cards, but ${cardNumbers.length} were provided`
        );
      }

      cards = await Promise.all(
        cardNumbers.map(async (num) => {
          const card = await this.cardService.getCard(num);
          if (!card) {
            throw new Error(`Card not found: ${num}`);
          }
          return card;
        })
      );
    } else {
      cards = await this.cardService.drawCards(spread.card_count);
    }

    // Assign cards to positions
    const spreadWithCards = { ...spread };
    spreadWithCards.positions = spread.positions.map((pos, index) => ({
      ...pos,
      card: cards[index],
    }));

    return {
      spread: spreadWithCards,
      question,
      cards,
      timestamp: Date.now(),
    };
  }

  formatSpreadLayout(reading: Reading): string {
    const { spread, cards } = reading;

    if (spread.id === "four_directions") {
      return this.formatFourDirectionsLayout(cards);
    }

    // Default layout: simple list
    return spread.positions
      .map((pos, i) => `${pos.name}: Card ${cards[i].number}`)
      .join("\n");
  }

  private formatFourDirectionsLayout(cards: Card[]): string {
    return `
           NORTH
           ${cards[1].number}

WEST                      EAST
${cards[0].number}                        ${cards[2].number}

           SOUTH
           ${cards[3].number}
    `.trim();
  }
}
