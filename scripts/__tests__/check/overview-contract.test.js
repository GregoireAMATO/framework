const assert = require("node:assert/strict");
const path = require("node:path");
const { describe, it } = require("node:test");
const { validate } = require("./helpers.js");

const SKILL = path.resolve(__dirname, "../../../plugins/aidd-handsoff/skills/01-think");
const SCRIPT = path.join(SKILL, "scripts/validate-overview.cjs");

const GOOD = `---
status: draft
approved: none
---

# Prévenir quand le stock est bas

## What you get

Un message vous prévient dès qu'un article passe sous dix unités.

## Steps

1. La page des articles affiche le seuil de chaque article.
2. Un message apparaît quand un article passe sous son seuil.

## What may change elsewhere

- La page des commandes affiche aussi l'alerte.

## Your decisions

- Le seuil est-il le même pour tous les articles ?
`;

const APPROVED = GOOD.replace("status: draft\napproved: none", "status: approved\napproved: 2026-12-04");

/** The verdict on an overview.md holding `text`. */
const check = (text) => validate(SCRIPT, "overview.md", text);

/** Asserts `text` is refused by `id` and by no other rule. */
function refusedOnlyBy(text, id) {
  const { code, out } = check(text);
  assert.equal(code, 1, out);
  const ids = [...new Set(out.trim().split("\n").map((line) => line.split(" ")[1]))];
  assert.deepEqual(ids, [id], out);
}

describe("overview contract", () => {
  it("accepts a draft and an approved overview, and one without its optional sections", () => {
    assert.deepEqual(check(GOOD), { code: 0, out: "", err: "" });
    assert.deepEqual(check(APPROVED), { code: 0, out: "", err: "" });
    const lean = GOOD.replace(/## What may change elsewhere[\s\S]*$/u, "");
    assert.deepEqual(check(lean), { code: 0, out: "", err: "" });
  });

  it("OVERVIEW-01 refuses a missing section, an unknown status and a placeholder left", () => {
    refusedOnlyBy(GOOD.replace(/## Steps[\s\S]*?(?=## What may)/u, ""), "OVERVIEW-01");
    refusedOnlyBy(GOOD.replace("status: draft", "status: done"), "OVERVIEW-01");
    refusedOnlyBy(GOOD.replace("Le seuil est-il le même pour tous les articles ?", "{{a question only the person can answer}}"), "OVERVIEW-01");
  });

  it("OVERVIEW-02 refuses code", () => {
    refusedOnlyBy(GOOD.replace("sous dix unités", "sous `threshold`"), "OVERVIEW-02");
  });

  it("OVERVIEW-03 refuses a file name or a path", () => {
    refusedOnlyBy(GOOD.replace("La page des commandes", "La page orders.html"), "OVERVIEW-03");
    refusedOnlyBy(GOOD.replace("La page des commandes", "La page src/pages/orders"), "OVERVIEW-03");
  });

  it("OVERVIEW-04 refuses an approval without its day, and a draft that names one", () => {
    refusedOnlyBy(GOOD.replace("status: draft", "status: approved"), "OVERVIEW-04");
    refusedOnlyBy(GOOD.replace("approved: none", "approved: 2026-12-04"), "OVERVIEW-04");
  });
});
