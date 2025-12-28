import { test, expect, describe } from "bun:test";
import { CardService } from "../services/cardService.js";
import { SpreadService } from "../services/spreadService.js";

describe("SpreadService", () => {
  const cardService = new CardService();
  const spreadService = new SpreadService(cardService);

  describe("Spread Definitions", () => {
    test("Spreads are loaded correctly", async () => {
      const spreads = await spreadService.getAllSpreads();
      expect(spreads.length).toBeGreaterThan(0);
    });

    test("Four Directions spread exists", async () => {
      const spread = await spreadService.getSpread("four_directions");
      expect(spread).not.toBeNull();
      expect(spread?.id).toBe("four_directions");
      expect(spread?.name).toBe("Four Directions Spread");
    });

    test("Four Directions spread has correct card count", async () => {
      const spread = await spreadService.getSpread("four_directions");
      expect(spread?.card_count).toBe(4);
    });

    test("Four Directions spread has 4 positions", async () => {
      const spread = await spreadService.getSpread("four_directions");
      expect(spread?.positions.length).toBe(4);
    });

    test("Four Directions positions are correctly defined", async () => {
      const spread = await spreadService.getSpread("four_directions");
      const positions = spread?.positions || [];

      expect(positions[0].name).toBe("West - Meditation");
      expect(positions[1].name).toBe("North - Renewal");
      expect(positions[2].name).toBe("East - Clarity");
      expect(positions[3].name).toBe("South - Growth");

      expect(positions[0].theme).toBe("What needs quiet contemplation");
      expect(positions[1].theme).toBe("Path for revitalization through wisdom");
      expect(positions[2].theme).toBe("New vision and understanding dawning");
      expect(positions[3].theme).toBe("Fertile ground for new perspective");
    });

    test("Invalid spread ID returns null", async () => {
      const spread = await spreadService.getSpread("nonexistent");
      expect(spread).toBeNull();
    });
  });

  describe("Reading Creation", () => {
    test("Create reading with Four Directions spread", async () => {
      const reading = await spreadService.createReading("four_directions");

      expect(reading).not.toBeNull();
      expect(reading.spread.id).toBe("four_directions");
      expect(reading.cards.length).toBe(4);
    });

    test("Create reading with question", async () => {
      const question = "What guidance do I need?";
      const reading = await spreadService.createReading("four_directions", question);

      expect(reading.question).toBe(question);
    });

    test("Create reading with specific card numbers", async () => {
      const cardNumbers = [11, 13, 21, 28];
      const reading = await spreadService.createReading(
        "four_directions",
        undefined,
        cardNumbers
      );

      expect(reading.cards.length).toBe(4);
      expect(reading.cards[0].number).toBe(11);
      expect(reading.cards[1].number).toBe(13);
      expect(reading.cards[2].number).toBe(21);
      expect(reading.cards[3].number).toBe(28);
    });

    test("Reading has timestamp", async () => {
      const reading = await spreadService.createReading("four_directions");
      expect(reading.timestamp).toBeTypeOf("number");
      expect(reading.timestamp).toBeGreaterThan(0);
    });

    test("Cards are assigned to positions", async () => {
      const reading = await spreadService.createReading("four_directions");

      for (let i = 0; i < 4; i++) {
        expect(reading.spread.positions[i].card).toBeDefined();
        expect(reading.spread.positions[i].card?.number).toBe(reading.cards[i].number);
      }
    });

    test("Cannot create reading with wrong number of cards", async () => {
      const cardNumbers = [11, 13, 21]; // Only 3 cards, need 4

      expect(async () => {
        await spreadService.createReading("four_directions", undefined, cardNumbers);
      }).toThrow();
    });

    test("Cannot create reading with invalid spread ID", async () => {
      expect(async () => {
        await spreadService.createReading("nonexistent");
      }).toThrow();
    });

    test("Cannot create reading with invalid card numbers", async () => {
      const cardNumbers = [99, 100, 101, 102]; // Invalid card numbers

      expect(async () => {
        await spreadService.createReading("four_directions", undefined, cardNumbers);
      }).toThrow();
    });
  });

  describe("Spread Layout Formatting", () => {
    test("Format Four Directions layout", async () => {
      const cardNumbers = [11, 13, 21, 28];
      const reading = await spreadService.createReading(
        "four_directions",
        undefined,
        cardNumbers
      );

      const layout = spreadService.formatSpreadLayout(reading);

      expect(layout).toContain("NORTH");
      expect(layout).toContain("SOUTH");
      expect(layout).toContain("EAST");
      expect(layout).toContain("WEST");
      expect(layout).toContain("13"); // North position
      expect(layout).toContain("11"); // West position
      expect(layout).toContain("21"); // East position
      expect(layout).toContain("28"); // South position
    });
  });

  describe("Spread Guides", () => {
    test("Four Directions spread guide exists", async () => {
      const guide = await spreadService.getSpreadGuide("four_directions");
      expect(guide).not.toBeNull();
      expect(guide).toBeTypeOf("string");
      if (guide) {
        expect(guide.length).toBeGreaterThan(0);
      }
    });
  });
});
