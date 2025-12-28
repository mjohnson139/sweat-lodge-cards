import { readFile } from "fs/promises";
import { join } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export interface Card {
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

export interface DetailedCard extends Card {
  spirit_voice?: string;
  tradition?: string;
  interpretation?: string;
  meditation?: string;
  keywords?: string[];
  detailed_content?: string;
}

export interface CardsData {
  deck_info: {
    name: string;
    total_cards: number;
    creator: string;
    designer: string;
    published: string;
    publisher: string;
  };
  card_categories: {
    great_mysteries: { range: string; count: number; description: string };
    supernaturals: { range: string; count: number; description: string };
    elements_of_sweat_lodge: { range: string; count: number; description: string };
  };
  cards: Card[];
}

export class CardService {
  private cardsData: CardsData | null = null;
  private dataPath: string;

  constructor(dataPath?: string) {
    this.dataPath = dataPath || join(__dirname, "../../data/cards/cards.json");
  }

  private async loadCardsData(): Promise<CardsData> {
    if (!this.cardsData) {
      const data = await readFile(this.dataPath, "utf-8");
      this.cardsData = JSON.parse(data);
    }
    return this.cardsData;
  }

  async getAllCards(): Promise<Card[]> {
    const data = await this.loadCardsData();
    // Return cloned cards to ensure immutability
    return data.cards.map(card => ({ ...card }));
  }

  async getCard(number: number): Promise<Card | null> {
    const data = await this.loadCardsData();
    const card = data.cards.find((card) => card.number === number);
    // Return cloned card to ensure immutability
    return card ? { ...card } : null;
  }

  async getDetailedCard(number: number): Promise<DetailedCard | null> {
    const card = await this.getCard(number);
    if (!card) return null;

    const detailedCard: DetailedCard = { ...card };

    try {
      const detailedPath = join(
        __dirname,
        "../../data/cards/detailed",
        `${number}_${card.lakota_name}.md`
      );
      const content = await readFile(detailedPath, "utf-8");
      detailedCard.detailed_content = content;

      // Parse markdown sections
      const sections = this.parseMarkdownSections(content);
      detailedCard.spirit_voice = sections.spirit_voice;
      detailedCard.tradition = sections.tradition;
      detailedCard.interpretation = sections.the_card;
      detailedCard.meditation = sections.meditation;
    } catch (error) {
      // Detailed file doesn't exist, return basic card
    }

    return detailedCard;
  }

  private parseMarkdownSections(content: string): {
    spirit_voice?: string;
    tradition?: string;
    the_card?: string;
    meditation?: string;
  } {
    const sections: any = {};

    const spiritVoiceMatch = content.match(
      /##\s*Spirit Voice\s*\n([\s\S]*?)(?=\n##|$)/i
    );
    if (spiritVoiceMatch) {
      sections.spirit_voice = spiritVoiceMatch[1].trim();
    }

    const traditionMatch = content.match(
      /##\s*Tradition\s*\n([\s\S]*?)(?=\n##|$)/i
    );
    if (traditionMatch) {
      sections.tradition = traditionMatch[1].trim();
    }

    const cardMatch = content.match(/##\s*The Card\s*\n([\s\S]*?)(?=\n##|$)/i);
    if (cardMatch) {
      sections.the_card = cardMatch[1].trim();
    }

    const meditationMatch = content.match(
      /##\s*Meditation\s*\n([\s\S]*?)(?=\n##|$)/i
    );
    if (meditationMatch) {
      sections.meditation = meditationMatch[1].trim();
    }

    return sections;
  }

  async drawCards(count: number, exclude?: number[]): Promise<Card[]> {
    const allCards = await this.getAllCards();
    const excludeSet = new Set(exclude || []);

    const availableNumbers = allCards
      .map((card) => card.number)
      .filter((num) => !excludeSet.has(num));

    if (count > availableNumbers.length) {
      throw new Error(
        `Cannot draw ${count} cards. Only ${availableNumbers.length} available after exclusions.`
      );
    }

    const drawn: number[] = [];
    const available = [...availableNumbers];

    for (let i = 0; i < count; i++) {
      const randomIndex = Math.floor(Math.random() * available.length);
      drawn.push(available[randomIndex]);
      available.splice(randomIndex, 1);
    }

    const drawnCards = await Promise.all(
      drawn.map((num) => this.getCard(num))
    );
    return drawnCards.filter((card): card is Card => card !== null);
  }

  async getCardsByCategory(category: string): Promise<Card[]> {
    const allCards = await this.getAllCards();
    return allCards.filter((card) => card.category === category);
  }

  async getDeckInfo(): Promise<CardsData["deck_info"]> {
    const data = await this.loadCardsData();
    return data.deck_info;
  }

  async getCategories(): Promise<CardsData["card_categories"]> {
    const data = await this.loadCardsData();
    return data.card_categories;
  }
}
