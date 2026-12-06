const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { describe, it } = require("node:test");

// A skill never links outside itself, so every aidd-handsoff skill carries its own copy of the
// references and templates. The copies must stay one text.
const SKILLS = path.resolve(__dirname, "../../../plugins/aidd-handsoff/skills");
const SHARED = [
  "references/tone.md",
  "references/lexicon.md",
  "references/profile.md",
  "references/entry-check.md",
  "assets/it-request-template.md",
];

const skills = fs.readdirSync(SKILLS).filter((name) => fs.statSync(path.join(SKILLS, name)).isDirectory());

describe("aidd-handsoff shared references", () => {
  for (const file of SHARED) {
    it(`every skill carries the same ${file}`, () => {
      const texts = skills.map((skill) => {
        const copy = path.join(SKILLS, skill, file);
        assert.ok(fs.existsSync(copy), `${skill} has no ${file}`);
        return fs.readFileSync(copy, "utf8");
      });
      for (const [index, text] of texts.entries()) {
        assert.equal(text, texts[0], `${skills[index]}/${file} differs from ${skills[0]}'s`);
      }
    });
  }
});
