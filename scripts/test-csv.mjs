// Exported cells must not run as spreadsheet formulas.   node scripts/test-csv.mjs
import assert from "node:assert";
import { readFileSync } from "node:fs";
const page = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const src = page.match(/const q=(v=>\{let s=[\s\S]*?:s\});/)[1];
const q = new Function("return " + src)();
assert.equal(q("=1+1"), "'=1+1");
assert.equal(q("-1.25"), "-1.25");
assert.equal(q("-"), "-");
assert.equal(q('12 A, "B"'), '"12 A, ""B"""');
assert.equal(q(null), "");
console.log("ok");
