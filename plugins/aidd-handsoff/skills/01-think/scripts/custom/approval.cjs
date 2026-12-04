"use strict";
// An approved overview names the day of the yes; a draft one names none.
const DATE = /^\d{4}-\d{2}-\d{2}$/u;

module.exports = function approval(ctx) {
  const field = (name) => (ctx.fm.fields[name] ?? "").replace(/^["']|["']$/gu, "");
  const status = field("status");
  const approved = field("approved");
  const line = Math.max(1, ctx.lines.findIndex((l) => /^approved:/u.test(l)) + 1);
  if (status === "approved" && !DATE.test(approved)) return [{ line, offending: `approved: ${approved}` }];
  if (status === "draft" && approved !== "none") return [{ line, offending: `approved: ${approved}` }];
  return [];
};
