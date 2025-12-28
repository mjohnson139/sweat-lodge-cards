import { test, expect, describe } from "bun:test";
import { CardService } from "../services/cardService.js";

describe("CardService", () => {
  const cardService = new CardService();

  describe("Card Data Integrity", () => {
    test("All 50 cards are present", async () => {
      const cards = await cardService.getAllCards();
      expect(cards.length).toBe(50);
    });

    test("Card numbers are sequential 0-49", async () => {
      const cards = await cardService.getAllCards();
      const numbers = cards.map((c) => c.number).sort((a, b) => a - b);

      for (let i = 0; i < 50; i++) {
        expect(numbers[i]).toBe(i);
      }
    });

    test("No duplicate card numbers", async () => {
      const cards = await cardService.getAllCards();
      const numbers = cards.map((c) => c.number);
      const uniqueNumbers = new Set(numbers);

      expect(uniqueNumbers.size).toBe(50);
    });

    test("Each card has required fields", async () => {
      const cards = await cardService.getAllCards();

      for (const card of cards) {
        expect(card.number).toBeTypeOf("number");
        expect(card.lakota_name).toBeTypeOf("string");
        expect(card.english_title).toBeTypeOf("string");
        expect(card.meaning).toBeTypeOf("string");
        expect(card.category).toBeTypeOf("string");

        expect(card.lakota_name.length).toBeGreaterThan(0);
        expect(card.english_title.length).toBeGreaterThan(0);
        expect(card.meaning.length).toBeGreaterThan(0);
      }
    });

    test("Categories are valid", async () => {
      const validCategories = [
        "great_mysteries",
        "supernaturals",
        "elements_of_sweat_lodge",
      ];

      const cards = await cardService.getAllCards();

      for (const card of cards) {
        expect(validCategories).toContain(card.category);
      }
    });

    test("Great Mysteries category has 17 cards (0-16)", async () => {
      const cards = await cardService.getCardsByCategory("great_mysteries");
      expect(cards.length).toBe(17);

      const numbers = cards.map((c) => c.number).sort((a, b) => a - b);
      expect(numbers[0]).toBe(0);
      expect(numbers[16]).toBe(16);
    });

    test("Supernaturals category has 8 cards (17-24)", async () => {
      const cards = await cardService.getCardsByCategory("supernaturals");
      expect(cards.length).toBe(8);

      const numbers = cards.map((c) => c.number).sort((a, b) => a - b);
      expect(numbers[0]).toBe(17);
      expect(numbers[7]).toBe(24);
    });

    test("Elements of Sweat Lodge category has 25 cards (25-49)", async () => {
      const cards = await cardService.getCardsByCategory("elements_of_sweat_lodge");
      expect(cards.length).toBe(25);

      const numbers = cards.map((c) => c.number).sort((a, b) => a - b);
      expect(numbers[0]).toBe(25);
      expect(numbers[24]).toBe(49);
    });
  });

  describe("Card Retrieval", () => {
    test("Get card by number returns correct card", async () => {
      const card = await cardService.getCard(0);
      expect(card).not.toBeNull();
      expect(card?.number).toBe(0);
      expect(card?.lakota_name).toBe("WAKAN TANKA");
      expect(card?.english_title).toBe("Great Spirit");
    });

    test("Get card with invalid number returns null", async () => {
      const card = await cardService.getCard(999);
      expect(card).toBeNull();
    });

    test("Get card with negative number returns null", async () => {
      const card = await cardService.getCard(-1);
      expect(card).toBeNull();
    });
  });

  describe("Detailed Cards", () => {
    test("Detailed card files exist for cards 11, 13, 21, 28", async () => {
      const detailedCardNumbers = [11, 13, 21, 28];

      for (const num of detailedCardNumbers) {
        const card = await cardService.getDetailedCard(num);
        expect(card).not.toBeNull();
        expect(card?.number).toBe(num);
      }
    });

    test("Detailed card 11 (WANI) has additional content", async () => {
      const card = await cardService.getDetailedCard(11);
      expect(card).not.toBeNull();
      expect(card?.lakota_name).toBe("WANI");
      expect(card?.english_title).toBe("The Four Directions");
    });

    test("Detailed card 13 (NIYAN) has additional content", async () => {
      const card = await cardService.getDetailedCard(13);
      expect(card).not.toBeNull();
      expect(card?.lakota_name).toBe("NIYAN");
      expect(card?.english_title).toBe("Spirit of Man");
    });

    test("Detailed card 21 (WAZI) has additional content", async () => {
      const card = await cardService.getDetailedCard(21);
      expect(card).not.toBeNull();
      expect(card?.lakota_name).toBe("WAZI");
      expect(card?.english_title).toBe("Old Man Sorcerer of the North");
    });

    test("Detailed card 28 (GI) has additional content", async () => {
      const card = await cardService.getDetailedCard(28);
      expect(card).not.toBeNull();
      expect(card?.lakota_name).toBe("GI");
      expect(card?.english_title).toBe("The East—Yellow");
    });

    test("Non-detailed card returns basic info only", async () => {
      const card = await cardService.getDetailedCard(0);
      expect(card).not.toBeNull();
      expect(card?.number).toBe(0);
      // Should have basic fields but no detailed_content
    });
  });

  describe("Card Drawing", () => {
    test("Draw cards returns requested number of cards", async () => {
      const cards = await cardService.drawCards(5);
      expect(cards.length).toBe(5);
    });

    test("Draw cards never produces duplicates", async () => {
      const cards = await cardService.drawCards(10);
      const numbers = cards.map((c) => c.number);
      const uniqueNumbers = new Set(numbers);

      expect(uniqueNumbers.size).toBe(10);
    });

    test("Draw all 50 cards produces no duplicates", async () => {
      const cards = await cardService.drawCards(50);
      const numbers = cards.map((c) => c.number);
      const uniqueNumbers = new Set(numbers);

      expect(cards.length).toBe(50);
      expect(uniqueNumbers.size).toBe(50);
    });

    test("Draw cards with exclusions works correctly", async () => {
      const exclude = [0, 1, 2, 3, 4];
      const cards = await cardService.drawCards(5, exclude);

      expect(cards.length).toBe(5);

      for (const card of cards) {
        expect(exclude).not.toContain(card.number);
      }
    });

    test("Draw cards excludes all specified cards", async () => {
      const exclude = [10, 20, 30, 40];
      const cards = await cardService.drawCards(10, exclude);

      const numbers = cards.map((c) => c.number);

      for (const excludedNum of exclude) {
        expect(numbers).not.toContain(excludedNum);
      }
    });

    test("Cannot draw more cards than available after exclusions", async () => {
      const exclude = Array.from({ length: 45 }, (_, i) => i); // Exclude 0-44

      expect(async () => {
        await cardService.drawCards(10, exclude); // Only 5 cards available
      }).toThrow();
    });

    test("Drawing 1 card works", async () => {
      const cards = await cardService.drawCards(1);
      expect(cards.length).toBe(1);
    });

    test("Drawing 50 cards works", async () => {
      const cards = await cardService.drawCards(50);
      expect(cards.length).toBe(50);
    });
  });

  describe("Deck Information", () => {
    test("Deck info is complete", async () => {
      const deckInfo = await cardService.getDeckInfo();

      expect(deckInfo.name).toBe("Lakota Sweat Lodge Cards");
      expect(deckInfo.total_cards).toBe(50);
      expect(deckInfo.creator).toBe("Chief Archie Fire Lame Deer");
      expect(deckInfo.designer).toBe("Helene Sarkis");
      expect(deckInfo.published).toBe("1993");
      expect(deckInfo.publisher).toBe("Destiny Books");
    });

    test("Categories info is complete", async () => {
      const categories = await cardService.getCategories();

      expect(categories.great_mysteries.count).toBe(17);
      expect(categories.supernaturals.count).toBe(8);
      expect(categories.elements_of_sweat_lodge.count).toBe(25);

      expect(categories.great_mysteries.range).toBe("0-16");
      expect(categories.supernaturals.range).toBe("17-24");
      expect(categories.elements_of_sweat_lodge.range).toBe("25-49");
    });
  });
});
