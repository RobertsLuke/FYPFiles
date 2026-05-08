import { shuffle } from "./shuffle";
import type { Lesson } from "../core/models";

export interface DeckVariantRaw {
  type: string;
  concepts: string[];
  question?: string;
  answer?: string;
  sentence?: string;
  options?: { label: string; correct?: boolean }[];
  pairs?: { left: string; right: string }[];
  hint?: string;
}

export interface GranuleRaw {
  id: string;
  concepts: { id: string; detail: string }[];
  teach: string;
  verify_question: string;
  verify_accept: string[];
  deck_variants?: DeckVariantRaw[];
}

export interface DeckCard {
  id: string;
  granuleId: string;
  concepts: string[];
  variant: DeckVariantRaw;
  isSynthesis: boolean;
}

/**
 * Generate a randomised deck from a pre-loaded Lesson object.
 *
 * Strategy:
 * 1. For each concept, find all single-concept variants that test it
 * 2. Pick one variant randomly per concept
 * 3. Collect all synthesis variants (2+ concepts), pick a subset
 * 4. Shuffle everything together
 */
export function generateDeck(lesson: Lesson, shouldShuffle = true): { title: string; cards: DeckCard[] } {
  const allVariants: { granuleId: string; variant: DeckVariantRaw }[] = [];

  for (const node of lesson.nodes) {
    for (const granule of node.granules) {
      // Teaching components that double as deck variants (quiz, fill-blank, etc.)
      // are stored as teachingComponents in the Lesson type but as deckVariants in the DB.
      // The Lesson object from the DB mapper already has the right structure.

      // If the granule has a teachingComponents array with deck-like types, use them
      // (This handles the legacy path where deck variants were in teachingComponents)

      // Add a classic flashcard from verify_question (skip for coding lessons)
      if (lesson.lessonType !== "coding") {
        allVariants.push({
          granuleId: granule.id,
          variant: {
            type: "classic-flashcard",
            concepts: granule.concepts.map((c) => c.id),
            question: granule.verifyQuestion.trim(),
            answer: granule.verifyAccept.join("; "),
          },
        });
      }
    }
  }

  // Separate single-concept vs synthesis
  const singleConceptVariants = allVariants.filter(
    (v) => v.variant.concepts.length === 1,
  );
  const synthesisVariants = allVariants.filter(
    (v) => v.variant.concepts.length >= 2,
  );

  // Group single-concept by concept ID
  const byConcept = new Map<string, typeof singleConceptVariants>();
  for (const entry of singleConceptVariants) {
    const cid = entry.variant.concepts[0];
    if (!byConcept.has(cid)) byConcept.set(cid, []);
    byConcept.get(cid)!.push(entry);
  }

  // Pick one random variant per concept
  const conceptCards: DeckCard[] = [];
  for (const [conceptId, variants] of byConcept) {
    const pick = variants[Math.floor(Math.random() * variants.length)];
    conceptCards.push({
      id: `${pick.granuleId}-${conceptId}`,
      granuleId: pick.granuleId,
      concepts: [conceptId],
      variant: pick.variant,
      isSynthesis: false,
    });
  }

  // Pick a subset of synthesis cards (one per granule that has them)
  const synthByGranule = new Map<string, typeof synthesisVariants>();
  for (const entry of synthesisVariants) {
    if (entry.variant.type === "classic-flashcard") continue;
    if (!synthByGranule.has(entry.granuleId)) synthByGranule.set(entry.granuleId, []);
    synthByGranule.get(entry.granuleId)!.push(entry);
  }

  const synthCards: DeckCard[] = [];
  for (const [granuleId, variants] of synthByGranule) {
    const pick = variants[Math.floor(Math.random() * variants.length)];
    synthCards.push({
      id: `${granuleId}-synth`,
      granuleId: pick.granuleId,
      concepts: pick.variant.concepts,
      variant: pick.variant,
      isSynthesis: true,
    });
  }

  const combined = [...conceptCards, ...synthCards];
  const allCards = shouldShuffle ? shuffle(combined) : combined;

  const coverCard: DeckCard = {
    id: "cover",
    granuleId: "cover",
    concepts: [],
    variant: { type: "cover", concepts: [], question: lesson.title },
    isSynthesis: false,
  };

  return {
    title: lesson.title,
    cards: [coverCard, ...allCards],
  };
}

/**
 * Generate a deck from raw SDK data (used when we have the full lesson query
 * result and want to include deckVariants from the database).
 */
export function generateDeckFromVariants(
  title: string,
  variants: { granuleId: string; variant: DeckVariantRaw }[],
  shouldShuffle = true,
): { title: string; cards: DeckCard[] } {

  // When not shuffling (live sessions), include ALL variants in order
  // When shuffling (solo practice), pick one random per concept
  let allCards: DeckCard[];

  if (!shouldShuffle) {
    // All variants, in the order they appear (matches lesson structure)
    allCards = variants.map((entry, i) => ({
      id: `${entry.granuleId}-${i}`,
      granuleId: entry.granuleId,
      concepts: entry.variant.concepts,
      variant: entry.variant,
      isSynthesis: entry.variant.concepts.length >= 2,
    }));
  } else {
    // Solo mode: one random per concept, shuffled
    const singleConceptVariants = variants.filter((v) => v.variant.concepts.length === 1);
    const synthesisVariants = variants.filter((v) => v.variant.concepts.length >= 2);

    const byConcept = new Map<string, typeof singleConceptVariants>();
    for (const entry of singleConceptVariants) {
      const cid = entry.variant.concepts[0];
      if (!byConcept.has(cid)) byConcept.set(cid, []);
      byConcept.get(cid)!.push(entry);
    }

    const conceptCards: DeckCard[] = [];
    for (const [conceptId, vars] of byConcept) {
      const pick = vars[Math.floor(Math.random() * vars.length)];
      conceptCards.push({
        id: `${pick.granuleId}-${conceptId}`,
        granuleId: pick.granuleId,
        concepts: [conceptId],
        variant: pick.variant,
        isSynthesis: false,
      });
    }

    const synthByGranule = new Map<string, typeof synthesisVariants>();
    for (const entry of synthesisVariants) {
      if (entry.variant.type === "classic-flashcard") continue;
      if (!synthByGranule.has(entry.granuleId)) synthByGranule.set(entry.granuleId, []);
      synthByGranule.get(entry.granuleId)!.push(entry);
    }

    const synthCards: DeckCard[] = [];
    for (const [, vars] of synthByGranule) {
      const pick = vars[Math.floor(Math.random() * vars.length)];
      synthCards.push({
        id: `${pick.granuleId}-synth`,
        granuleId: pick.granuleId,
        concepts: pick.variant.concepts,
        variant: pick.variant,
        isSynthesis: true,
      });
    }

    allCards = shuffle([...conceptCards, ...synthCards]);
  }

  const coverCard: DeckCard = {
    id: "cover",
    granuleId: "cover",
    concepts: [],
    variant: { type: "cover", concepts: [], question: title },
    isSynthesis: false,
  };

  return { title, cards: [coverCard, ...allCards] };
}
