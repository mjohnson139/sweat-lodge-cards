import { CardService, DetailedCard } from "./cardService.js";
import { Reading, Spread } from "./spreadService.js";

export type ReadingType = "short" | "in-depth";

export class ReadingService {
  private cardService: CardService;

  constructor(cardService: CardService) {
    this.cardService = cardService;
  }

  async generateInterpretation(
    reading: Reading,
    type: ReadingType = "short"
  ): Promise<string> {
    if (type === "short") {
      return this.generateShortReading(reading);
    } else {
      return this.generateInDepthReading(reading);
    }
  }

  private async generateShortReading(reading: Reading): Promise<string> {
    const { spread, cards, question } = reading;

    let interpretation = "";

    if (question) {
      interpretation += `**Question:** ${question}\n\n`;
    }

    interpretation += `# ${spread.name}\n\n`;
    interpretation += `${spread.description}\n\n`;
    interpretation += `## Cards Drawn\n\n`;

    for (let i = 0; i < cards.length; i++) {
      const position = spread.positions[i];
      const card = cards[i];

      interpretation += `### ${position.name}\n`;
      interpretation += `**${card.lakota_name}** (${card.english_title}) - Card ${card.number}\n\n`;
      interpretation += `**Meaning:** ${card.meaning}\n\n`;
      interpretation += `**Message:** ${position.theme}\n\n`;
    }

    interpretation += `## Brief Synthesis\n\n`;
    interpretation += this.generateBriefSynthesis(cards, spread);

    return interpretation;
  }

  private async generateInDepthReading(reading: Reading): Promise<string> {
    const { spread, cards, question } = reading;

    let interpretation = "";

    interpretation += `# ${spread.name}\n\n`;

    if (question) {
      interpretation += `**Your Question:** ${question}\n\n`;
    }

    interpretation += `${spread.description}\n\n`;

    // Load detailed cards
    const detailedCards = await Promise.all(
      cards.map((c) => this.cardService.getDetailedCard(c.number))
    );

    interpretation += `## The Reading\n\n`;

    for (let i = 0; i < detailedCards.length; i++) {
      const position = spread.positions[i];
      const card = detailedCards[i];

      if (!card) continue;

      interpretation += `### ${position.name}\n\n`;
      interpretation += `**${card.lakota_name}** - ${card.english_title} (Card ${card.number})\n\n`;
      interpretation += `**Position Theme:** ${position.theme}\n\n`;

      if (card.spirit_voice) {
        interpretation += `#### Spirit Voice\n\n${card.spirit_voice}\n\n`;
      }

      if (card.tradition) {
        interpretation += `#### Tradition\n\n${card.tradition}\n\n`;
      }

      if (card.interpretation) {
        interpretation += `#### Interpretation\n\n${card.interpretation}\n\n`;
      }

      interpretation += `#### Message for This Position\n\n`;
      interpretation += this.synthesizePosition(card, position);
      interpretation += `\n\n`;

      if (card.meditation) {
        interpretation += `#### Meditation\n\n${card.meditation}\n\n`;
      }

      interpretation += `---\n\n`;
    }

    interpretation += `## The Circle of Guidance\n\n`;
    interpretation += this.generateDeepSynthesis(detailedCards, spread, question);

    return interpretation;
  }

  private generateBriefSynthesis(cards: any[], spread: Spread): string {
    let synthesis = "";

    synthesis += `The ${spread.name} reveals a balanced perspective on your situation:\n\n`;

    // Create a simple narrative connecting the cards
    const meanings = cards.map((c) => c.meaning.toLowerCase());

    synthesis += `Looking at ${meanings[0]} in the ${spread.positions[0].name.split(" - ")[0]}, `;
    synthesis += `through ${meanings[1]} in the ${spread.positions[1].name.split(" - ")[0]}, `;
    synthesis += `toward ${meanings[2]} in the ${spread.positions[2].name.split(" - ")[0]}, `;
    synthesis += `and ${meanings[3]} in the ${spread.positions[3].name.split(" - ")[0]}, `;
    synthesis += `a complete circle of wisdom emerges.\n\n`;

    synthesis += `Take time to meditate on how these teachings connect and inform each other.\n`;

    return synthesis;
  }

  private synthesizePosition(card: DetailedCard, position: any): string {
    let synthesis = "";

    synthesis += `In the position of "${position.name}" (${position.theme}), `;
    synthesis += `the card ${card.lakota_name} brings the teaching of ${card.meaning}.\n\n`;

    if (card.interpretation) {
      synthesis += `Consider how this wisdom applies to ${position.theme.toLowerCase()}. `;
    } else {
      synthesis += `Reflect on how ${card.meaning.toLowerCase()} addresses ${position.theme.toLowerCase()}. `;
    }

    synthesis += `This position asks you to honor this teaching in the context of your question.\n`;

    return synthesis;
  }

  private generateDeepSynthesis(
    cards: (DetailedCard | null)[],
    spread: Spread,
    question?: string
  ): string {
    let synthesis = "";

    synthesis += `The sacred circle is complete. `;

    if (spread.id === "four_directions") {
      synthesis += `The Four Directions have spoken, each offering their unique wisdom:\n\n`;

      const validCards = cards.filter((c): c is DetailedCard => c !== null);

      synthesis += `- **West** shows what needs quiet contemplation: ${validCards[0]?.meaning}\n`;
      synthesis += `- **North** offers the path for renewal through wisdom: ${validCards[1]?.meaning}\n`;
      synthesis += `- **East** brings clarity and new vision: ${validCards[2]?.meaning}\n`;
      synthesis += `- **South** reveals fertile ground for growth: ${validCards[3]?.meaning}\n\n`;

      synthesis += `Remember that all life is a circle. These teachings are not separate but flow into one another, `;
      synthesis += `creating a unified message of guidance. `;

      if (question) {
        synthesis += `\n\nAs you contemplate your question, allow these four perspectives to blend together. `;
        synthesis += `Each direction enriches the others, creating a complete understanding that transcends any single view.\n\n`;
      }

      synthesis += `\n**Mitakuye Oyasin** - All My Relations. May this guidance serve you well.\n`;
    } else {
      synthesis += `These cards together form a complete teaching. Meditate on how each position's wisdom `;
      synthesis += `flows into and supports the others.\n`;
    }

    return synthesis;
  }

  formatReadingForDisplay(reading: Reading, interpretation: string): string {
    const date = new Date(reading.timestamp).toLocaleString();

    let output = `# Lakota Sweat Lodge Cards Reading\n\n`;
    output += `**Date:** ${date}\n`;
    output += `**Spread:** ${reading.spread.name}\n`;

    if (reading.question) {
      output += `**Question:** ${reading.question}\n`;
    }

    output += `\n---\n\n`;
    output += interpretation;

    return output;
  }
}
