import { test, expect, describe } from "bun:test";
import { CardService } from "../services/cardService.js";
import { SpreadService } from "../services/spreadService.js";
import { ReadingService } from "../services/readingService.js";

/**
 * Integration tests for MCP server functionality.
 * These tests verify that the services work together correctly
 * to support all MCP tool operations.
 */

describe("MCP Server Integration", () => {
  const cardService = new CardService();
  const spreadService = new SpreadService(cardService);
  const readingService = new ReadingService(cardService);

  describe("list_all_cards functionality", () => {
    test("Can list all 50 cards", async () => {
      const cards = await cardService.getAllCards();
      expect(cards.length).toBe(50);
    });

    test("Can filter cards by category", async () => {
      const greatMysteries = await cardService.getCardsByCategory("great_mysteries");
      const supernaturals = await cardService.getCardsByCategory("supernaturals");
      const elements = await cardService.getCardsByCategory("elements_of_sweat_lodge");

      expect(greatMysteries.length).toBe(17);
      expect(supernaturals.length).toBe(8);
      expect(elements.length).toBe(25);
    });

    test("All cards have complete basic information", async () => {
      const cards = await cardService.getAllCards();

      for (const card of cards) {
        expect(card.number).toBeGreaterThanOrEqual(0);
        expect(card.number).toBeLessThanOrEqual(49);
        expect(card.lakota_name).toBeTruthy();
        expect(card.english_title).toBeTruthy();
        expect(card.meaning).toBeTruthy();
        expect(card.category).toBeTruthy();
      }
    });
  });

  describe("get_card functionality", () => {
    test("Can get basic card info", async () => {
      const card = await cardService.getCard(0);
      expect(card).not.toBeNull();
      expect(card?.number).toBe(0);
      expect(card?.lakota_name).toBe("WAKAN TANKA");
    });

    test("Can get detailed card info", async () => {
      const card = await cardService.getDetailedCard(11);
      expect(card).not.toBeNull();
      expect(card?.number).toBe(11);
      expect(card?.lakota_name).toBe("WANI");
    });

    test("Returns null for invalid card number", async () => {
      const card = await cardService.getCard(999);
      expect(card).toBeNull();
    });
  });

  describe("draw_cards functionality", () => {
    test("Can draw specified number of cards", async () => {
      const cards = await cardService.drawCards(4);
      expect(cards.length).toBe(4);
    });

    test("Drawn cards have no duplicates", async () => {
      for (let i = 0; i < 10; i++) {
        const cards = await cardService.drawCards(10);
        const numbers = cards.map((c) => c.number);
        const uniqueNumbers = new Set(numbers);
        expect(uniqueNumbers.size).toBe(10);
      }
    });

    test("Can exclude specific cards", async () => {
      const exclude = [0, 1, 2, 3, 4];
      const cards = await cardService.drawCards(5, exclude);

      for (const card of cards) {
        expect(exclude).not.toContain(card.number);
      }
    });

    test("Drawing respects exclusions correctly", async () => {
      const exclude = Array.from({ length: 40 }, (_, i) => i); // Exclude 0-39
      const cards = await cardService.drawCards(10, exclude);

      // All cards should be from 40-49
      for (const card of cards) {
        expect(card.number).toBeGreaterThanOrEqual(40);
        expect(card.number).toBeLessThanOrEqual(49);
      }
    });
  });

  describe("list_spreads functionality", () => {
    test("Can list all spreads", async () => {
      const spreads = await spreadService.getAllSpreads();
      expect(spreads.length).toBeGreaterThan(0);
    });

    test("Spreads have required information", async () => {
      const spreads = await spreadService.getAllSpreads();

      for (const spread of spreads) {
        expect(spread.id).toBeTruthy();
        expect(spread.name).toBeTruthy();
        expect(spread.description).toBeTruthy();
        expect(spread.card_count).toBeGreaterThan(0);
        expect(spread.positions.length).toBe(spread.card_count);
      }
    });
  });

  describe("get_spread_info functionality", () => {
    test("Can get spread information", async () => {
      const spread = await spreadService.getSpread("four_directions");
      expect(spread).not.toBeNull();
      expect(spread?.id).toBe("four_directions");
      expect(spread?.card_count).toBe(4);
    });

    test("Can get spread guide", async () => {
      const guide = await spreadService.getSpreadGuide("four_directions");
      expect(guide).not.toBeNull();
      expect(guide).toBeTypeOf("string");
    });

    test("Returns null for invalid spread ID", async () => {
      const spread = await spreadService.getSpread("nonexistent");
      expect(spread).toBeNull();
    });
  });

  describe("perform_reading functionality", () => {
    test("Can perform reading with random cards", async () => {
      const reading = await spreadService.createReading("four_directions");
      const interpretation = await readingService.generateInterpretation(
        reading,
        "short"
      );

      expect(reading.cards.length).toBe(4);
      expect(interpretation).toBeTruthy();
      expect(interpretation.length).toBeGreaterThan(0);
    });

    test("Can perform reading with specific cards", async () => {
      const cardNumbers = [11, 13, 21, 28];
      const reading = await spreadService.createReading(
        "four_directions",
        undefined,
        cardNumbers
      );
      const interpretation = await readingService.generateInterpretation(
        reading,
        "short"
      );

      expect(reading.cards[0].number).toBe(11);
      expect(reading.cards[1].number).toBe(13);
      expect(reading.cards[2].number).toBe(21);
      expect(reading.cards[3].number).toBe(28);
      expect(interpretation).toBeTruthy();
    });

    test("Can perform short reading", async () => {
      const reading = await spreadService.createReading("four_directions");
      const interpretation = await readingService.generateInterpretation(
        reading,
        "short"
      );

      expect(interpretation).toContain("Brief Synthesis");
    });

    test("Can perform in-depth reading", async () => {
      const reading = await spreadService.createReading("four_directions");
      const interpretation = await readingService.generateInterpretation(
        reading,
        "in-depth"
      );

      expect(interpretation).toContain("Circle of Guidance");
      expect(interpretation).toContain("Mitakuye Oyasin");
    });

    test("In-depth reading is more detailed than short", async () => {
      const cardNumbers = [11, 13, 21, 28];
      const reading = await spreadService.createReading(
        "four_directions",
        undefined,
        cardNumbers
      );

      const shortReading = await readingService.generateInterpretation(
        reading,
        "short"
      );
      const inDepthReading = await readingService.generateInterpretation(
        reading,
        "in-depth"
      );

      expect(inDepthReading.length).toBeGreaterThan(shortReading.length);
    });

    test("Reading with question includes question", async () => {
      const question = "What guidance do I need?";
      const reading = await spreadService.createReading("four_directions", question);
      const interpretation = await readingService.generateInterpretation(
        reading,
        "short"
      );

      expect(interpretation).toContain(question);
    });

    test("Can format reading for display", async () => {
      const reading = await spreadService.createReading("four_directions");
      const interpretation = await readingService.generateInterpretation(
        reading,
        "short"
      );
      const formatted = readingService.formatReadingForDisplay(
        reading,
        interpretation
      );

      expect(formatted).toContain("Lakota Sweat Lodge Cards Reading");
      expect(formatted).toContain("Date:");
      expect(formatted).toContain("Spread:");
    });
  });

  describe("Error Handling", () => {
    test("Invalid spread ID throws error", async () => {
      expect(async () => {
        await spreadService.createReading("invalid_spread");
      }).toThrow();
    });

    test("Wrong number of cards throws error", async () => {
      expect(async () => {
        await spreadService.createReading("four_directions", undefined, [1, 2]);
      }).toThrow();
    });

    test("Invalid card numbers throw error", async () => {
      expect(async () => {
        await spreadService.createReading("four_directions", undefined, [
          99, 100, 101, 102,
        ]);
      }).toThrow();
    });

    test("Drawing too many cards throws error", async () => {
      expect(async () => {
        await cardService.drawCards(51);
      }).toThrow();
    });
  });

  describe("Data Consistency", () => {
    test("Multiple calls return consistent data", async () => {
      const cards1 = await cardService.getAllCards();
      const cards2 = await cardService.getAllCards();

      expect(cards1.length).toBe(cards2.length);
      expect(cards1[0].number).toBe(cards2[0].number);
      expect(cards1[0].lakota_name).toBe(cards2[0].lakota_name);
    });

    test("Card data is immutable", async () => {
      const card = await cardService.getCard(0);
      const originalName = card?.lakota_name;

      // Try to modify (should not affect source)
      if (card) {
        (card as any).lakota_name = "MODIFIED";
      }

      const card2 = await cardService.getCard(0);
      expect(card2?.lakota_name).toBe(originalName);
    });
  });

  describe("Complete Workflow", () => {
    test("Full reading workflow from start to finish", async () => {
      // 1. List available spreads
      const spreads = await spreadService.getAllSpreads();
      expect(spreads.length).toBeGreaterThan(0);

      // 2. Get spread info
      const spread = await spreadService.getSpread("four_directions");
      expect(spread).not.toBeNull();

      // 3. Draw cards
      const drawnCards = await cardService.drawCards(4);
      expect(drawnCards.length).toBe(4);

      // 4. Get detailed card info
      const detailedCards = await Promise.all(
        drawnCards.map((c) => cardService.getDetailedCard(c.number))
      );
      expect(detailedCards.length).toBe(4);

      // 5. Create reading with drawn cards
      const reading = await spreadService.createReading(
        "four_directions",
        "What guidance do I need?",
        drawnCards.map((c) => c.number)
      );
      expect(reading.cards.length).toBe(4);

      // 6. Generate interpretation
      const interpretation = await readingService.generateInterpretation(
        reading,
        "in-depth"
      );
      expect(interpretation.length).toBeGreaterThan(100);

      // 7. Format for display
      const formatted = readingService.formatReadingForDisplay(
        reading,
        interpretation
      );
      expect(formatted).toContain("Lakota Sweat Lodge Cards Reading");
    });
  });
});
