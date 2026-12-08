import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  beamLineCount,
  computeDeck,
  joistCount,
  postsPerBeamCount,
  roundUpUnits,
  type DeckInput,
} from "./deck.ts";
import { EXAMPLES } from "../data/examples.ts";
import { TOOLS, keywordAlreadyPublished } from "./tools.ts";
import { toolTitle } from "./seo.ts";

const base: DeckInput = {
  mode: "size",
  deckLength: "16",
  deckWidth: "12",
  deckArea: "",
  joistSpacing: "16",
  boardWidth: "5.5",
  boardGap: "0.25",
  boardLength: "12",
  beamSpacing: "6",
  postSpacing: "8",
  attached: false,
  wastePercent: "0",
};

const areaCase: DeckInput = {
  ...base,
  mode: "area",
  deckArea: "300",
  boardGap: "0.125",
  boardLength: "16",
  wastePercent: "10",
};

const attachedCase: DeckInput = {
  ...base,
  deckLength: "20",
  deckWidth: "10",
  joistSpacing: "12",
  boardLength: "16",
  beamSpacing: "10",
  attached: true,
  wastePercent: "5",
};

describe("deck formulas", () => {
  it("rounds up with float tolerance", () => {
    assert.equal(roundUpUnits(12.5), 13);
    assert.equal(roundUpUnits(12), 12);
    assert.equal(roundUpUnits(0), 0);
  });
  it("joists are ceil(length in inches ÷ spacing) + 1", () => {
    assert.equal(joistCount(16, 16), 13);
    assert.equal(joistCount(20, 12), 21);
    assert.equal(joistCount(10, 16), 9);
    assert.equal(joistCount(0, 16), 0);
  });
  it("beam lines are ceil(width ÷ spacing) + 1, one fewer when attached", () => {
    assert.equal(beamLineCount(12, 6, false), 3);
    assert.equal(beamLineCount(10, 10, true), 1);
    assert.equal(beamLineCount(10, 4, false), 4);
    assert.equal(beamLineCount(0, 6, false), 0);
  });
  it("posts per beam are ceil(length ÷ post spacing) + 1", () => {
    assert.equal(postsPerBeamCount(16, 8), 3);
    assert.equal(postsPerBeamCount(20, 8), 4);
    assert.equal(postsPerBeamCount(0, 8), 0);
  });
});

describe("computeDeck", () => {
  it("16 × 12 ft deck: 192 sq ft, 400.7 ft of board, 34 boards, 13 joists, 9 posts", () => {
    const r = computeDeck(base);
    assert.ok(r.valid);
    if (r.valid) {
      assert.equal(r.area, 192);
      assert.ok(Math.abs(r.linearFeet - 400.6956521739) < 1e-6);
      assert.equal(r.boards, 34);
      assert.equal(r.boardsWithWaste, 34);
      assert.equal(r.joists, 13);
      assert.equal(r.joistLinearFeet, 156);
      assert.equal(r.beamLines, 3);
      assert.equal(r.postsPerBeam, 3);
      assert.equal(r.posts, 9);
    }
  });
  it("300 sq ft by area: 640 ft of board, 40 boards, 44 with 10% waste, no joists", () => {
    const r = computeDeck(areaCase);
    assert.ok(r.valid);
    if (r.valid) {
      assert.equal(r.area, 300);
      assert.equal(r.linearFeet, 640);
      assert.equal(r.linearFeetWithWaste, 704);
      assert.equal(r.boards, 40);
      assert.equal(r.boardsWithWaste, 44);
      assert.equal(r.joists, null);
      assert.equal(r.beamLines, null);
      assert.equal(r.posts, null);
    }
  });
  it("20 × 10 ft attached deck: 21 joists, 1 beam line, 4 posts, 28 boards with 5% waste", () => {
    const r = computeDeck(attachedCase);
    assert.ok(r.valid);
    if (r.valid) {
      assert.equal(r.area, 200);
      assert.equal(r.boards, 27);
      assert.equal(r.boardsWithWaste, 28);
      assert.equal(r.joists, 21);
      assert.equal(r.joistLinearFeet, 210);
      assert.equal(r.beamLines, 1);
      assert.equal(r.posts, 4);
    }
  });
  it("blank joist, beam, and post spacing skip those outputs", () => {
    const r = computeDeck({ ...base, joistSpacing: "", beamSpacing: "", postSpacing: "" });
    assert.ok(r.valid);
    if (r.valid) {
      assert.equal(r.joists, null);
      assert.equal(r.beamLines, null);
      assert.equal(r.posts, null);
    }
    const noPosts = computeDeck({ ...base, postSpacing: "" });
    assert.ok(noPosts.valid);
    if (noPosts.valid) {
      assert.equal(noPosts.beamLines, 3);
      assert.equal(noPosts.posts, null);
    }
  });
  it("a zero gap still works and an exact fit does not add a board", () => {
    const r = computeDeck({ ...base, deckLength: "12", deckWidth: "8", boardWidth: "6", boardGap: "0", boardLength: "12" });
    assert.ok(r.valid);
    if (r.valid) {
      assert.equal(r.linearFeet, 192);
      assert.equal(r.boards, 16);
    }
  });
  it("rejects bad input", () => {
    assert.equal(computeDeck({ ...base, deckLength: "" }).valid, false);
    assert.equal(computeDeck({ ...base, deckLength: "abc" }).valid, false);
    assert.equal(computeDeck({ ...base, boardWidth: "0" }).valid, false);
    assert.equal(computeDeck({ ...base, boardLength: "0" }).valid, false);
    assert.equal(computeDeck({ ...base, wastePercent: "150" }).valid, false);
    assert.equal(computeDeck({ ...base, boardGap: "-1" }).valid, false);
    assert.equal(computeDeck({ ...areaCase, deckArea: "" }).valid, false);
  });
});

describe("deck worked examples and registry", () => {
  it("examples match the formulas", () => {
    const ex = EXAMPLES["deck-calculator"];
    assert.ok(ex.length >= 3);
    const a = computeDeck(base);
    const b = computeDeck(areaCase);
    const c = computeDeck(attachedCase);
    assert.ok(a.valid && b.valid && c.valid);
    if (a.valid && b.valid && c.valid) {
      assert.ok(ex[0].result.includes(`${a.boards} boards`));
      assert.ok(ex[0].result.includes(`${a.joists} joists`));
      assert.ok(ex[0].result.includes(`${a.posts} posts`));
      assert.ok(ex[1].result.includes(`${b.boards} boards`));
      assert.ok(ex[1].result.includes(`${b.boardsWithWaste} with waste`));
      assert.ok(ex[2].result.includes(`${c.joists} joists`));
      assert.ok(ex[2].result.includes(`${c.posts} posts`));
      assert.ok(ex[2].result.includes(`${c.boardsWithWaste} boards`));
    }
  });
  it("worked examples carry no prices", () => {
    for (const e of EXAMPLES["deck-calculator"]) {
      assert.equal(/\$|dollar|cost|price/i.test(`${e.title} ${e.inputs} ${e.result} ${e.note}`), false);
    }
  });
  it("is registered in home with a title within the ladder", () => {
    const tool = TOOLS.find((t) => t.href === "/home/deck-calculator");
    assert.equal(tool?.category, "home");
    assert.equal(tool?.keyword, "deck calculator");
    assert.ok(keywordAlreadyPublished("deck calculator"));
    assert.ok(toolTitle("/home/deck-calculator").length <= 60);
  });
});
