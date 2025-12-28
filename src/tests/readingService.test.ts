import { test, expect, describe } from "bun:test";
import { CardService } from "../services/cardService.js";
import { SpreadService } from "../services/spreadService.js";
import { ReadingService } from "../services/readingService.js";

describe("ReadingService", () => {
  const cardService = new CardService();
  const spreadService = new SpreadService(cardService);
  const readingService = new ReadingService(cardService);

  describe("Short Reading Generation", () => {
    test("Generate short reading", async () => {
      const reading = await spreadService.createReading("four_directions");
      const interpretation = await readingService.generateInterpretation(
        reading,
        "short"
      );

      expect(interpretation).toBeTypeOf("string");
      expect(interpretation.length).toBeGreaterThan(0);
    });

    test("Short reading includes spread name", async () => {
      const reading = await spreadService.createReading("four_directions");
      const interpretation = await readingService.generateInterpretation(
        reading,
        "short"
      );

      expect(interpretation).toContain("Four Directions");
    });

    test("Short reading includes question if provided", async () => {
      const question = "What guidance do I need?";
      const reading = await spreadService.createReading("four_directions", question);
      const interpretation = await readingService.generateInterpretation(
        reading,
        "short"
      );

      expect(interpretation).toContain(question);
    });

    test("Short reading includes all card meanings", async () => {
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

      expect(interpretation).toContain("WANI");
      expect(interpretation).toContain("NIYAN");
      expect(interpretation).toContain("WAZI");
      expect(interpretation).toContain("GI");
    });

    test("Short reading includes position names", async () => {
      const reading = await spreadService.createReading("four_directions");
      const interpretation = await readingService.generateInterpretation(
        reading,
        "short"
      );

      expect(interpretation).toContain("West");
      expect(interpretation).toContain("North");
      expect(interpretation).toContain("East");
      expect(interpretation).toContain("South");
    });

    test("Short reading includes synthesis", async () => {
      const reading = await spreadService.createReading("four_directions");
      const interpretation = await readingService.generateInterpretation(
        reading,
        "short"
      );

      expect(interpretation).toContain("Synthesis");
    });
  });

  describe("In-Depth Reading Generation", () => {
    test("Generate in-depth reading", async () => {
      const reading = await spreadService.createReading("four_directions");
      const interpretation = await readingService.generateInterpretation(
        reading,
        "in-depth"
      );

      expect(interpretation).toBeTypeOf("string");
      expect(interpretation.length).toBeGreaterThan(0);
    });

    test("In-depth reading includes spread name", async () => {
      const reading = await spreadService.createReading("four_directions");
      const interpretation = await readingService.generateInterpretation(
        reading,
        "in-depth"
      );

      expect(interpretation).toContain("Four Directions");
    });

    test("In-depth reading includes question if provided", async () => {
      const question = "What guidance do I need?";
      const reading = await spreadService.createReading("four_directions", question);
      const interpretation = await readingService.generateInterpretation(
        reading,
        "in-depth"
      );

      expect(interpretation).toContain(question);
    });

    test("In-depth reading for cards with detailed content includes extra sections", async () => {
      const cardNumbers = [11, 13, 21, 28]; // All have detailed content
      const reading = await spreadService.createReading(
        "four_directions",
        undefined,
        cardNumbers
      );
      const interpretation = await readingService.generateInterpretation(
        reading,
        "in-depth"
      );

      // Should include detailed sections
      expect(interpretation.length).toBeGreaterThan(1000); // Detailed readings are longer
    });

    test("In-depth reading includes Circle of Guidance", async () => {
      const reading = await spreadService.createReading("four_directions");
      const interpretation = await readingService.generateInterpretation(
        reading,
        "in-depth"
      );

      expect(interpretation).toContain("Circle of Guidance");
    });

    test("In-depth reading includes Mitakuye Oyasin", async () => {
      const reading = await spreadService.createReading("four_directions");
      const interpretation = await readingService.generateInterpretation(
        reading,
        "in-depth"
      );

      expect(interpretation).toContain("Mitakuye Oyasin");
    });

    test("In-depth reading is longer than short reading", async () => {
      const cardNumbers = [11, 13, 21, 28];
      const reading = await spreadService.createReading(
        "four_directions",
        undefined,
        cardNumbers
      );

      const shortInterpretation = await readingService.generateInterpretation(
        reading,
        "short"
      );
      const inDepthInterpretation = await readingService.generateInterpretation(
        reading,
        "in-depth"
      );

      expect(inDepthInterpretation.length).toBeGreaterThan(
        shortInterpretation.length
      );
    });
  });

  describe("Reading Formatting", () => {
    test("Format reading for display includes timestamp", async () => {
      const reading = await spreadService.createReading("four_directions");
      const interpretation = await readingService.generateInterpretation(
        reading,
        "short"
      );
      const formatted = readingService.formatReadingForDisplay(
        reading,
        interpretation
      );

      expect(formatted).toContain("Date:");
      expect(formatted).toContain("Spread:");
      expect(formatted).toContain("Four Directions");
    });

    test("Format reading includes question if provided", async () => {
      const question = "What guidance do I need?";
      const reading = await spreadService.createReading("four_directions", question);
      const interpretation = await readingService.generateInterpretation(
        reading,
        "short"
      );
      const formatted = readingService.formatReadingForDisplay(
        reading,
        interpretation
      );

      expect(formatted).toContain("Question:");
      expect(formatted).toContain(question);
    });

    test("Format reading includes interpretation", async () => {
      const reading = await spreadService.createReading("four_directions");
      const interpretation = await readingService.generateInterpretation(
        reading,
        "short"
      );
      const formatted = readingService.formatReadingForDisplay(
        reading,
        interpretation
      );

      expect(formatted).toContain(interpretation);
    });
  });

  describe("Default Reading Type", () => {
    test("Default reading type is short", async () => {
      const reading = await spreadService.createReading("four_directions");
      const interpretation = await readingService.generateInterpretation(reading);

      // Should generate a short reading by default
      expect(interpretation).toBeTypeOf("string");
      expect(interpretation).toContain("Brief Synthesis");
    });
  });
});
