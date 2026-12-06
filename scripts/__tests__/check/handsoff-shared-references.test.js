const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { describe, it } = require("node:test");

// A skill never links outside itself, so every aidd-handsoff skill carries its own copy of the
// references that decide how Claude speaks to the person. The copies must stay one text.
const SKILLS = path.resolve(__dirname, "../../../plugins/aidd-handsoff/skills");
const SHARED = ["tone.md", "lexicon.md", "profile.md"];

const skills = fs.readdirSync(SKILLS).filter((name) => fs.statSync(path.join(SKILLS, name)).isDirectory());

describe("aidd-handsoff shared references", () => {
  for (const file of SHARED) {
    it(`every skill carries the same ${file}`, () => {
      const texts = skills.map((skill) => {
        const copy = path.join(SKILLS, skill, "references", file);
        assert.ok(fs.existsSync(copy), `${skill} has no references/${file}`);
        return fs.readFileSync(copy, "utf8");
      });
      for (const [index, text] of texts.entries()) {
        assert.equal(text, texts[0], `${skills[index]}/references/${file} differs from ${skills[0]}'s`);
      }
    });
  }
});
