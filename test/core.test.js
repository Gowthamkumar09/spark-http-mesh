import test from "node:test";
import assert from "node:assert/strict";
import { createEngine } from "../src/index.js";

test("spark-http-mesh processes steps and produces summary", () => {
  const engine = createEngine({ mode: "test" });
  const record = engine.step({ probe: true });
  assert.equal(record.step, 1);
  assert.equal(record.mode, "test");
  const out = engine.summary();
  assert.equal(out.processed, 1);
  assert.equal(out.project, "spark-http-mesh");
});
