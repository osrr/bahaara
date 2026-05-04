import test from "node:test";
import assert from "node:assert";

import { add, divide } from "../src/math.ts";

test("Math suite", async (t) => {
  await t.test("add() cases", async (st) => {
    await st.test("correct value", () => {
      assert.strictEqual(add(2, 3), 5);
    });

    await st.test("negative values", () => {
      assert.strictEqual(add(-2, -2), -4);
    });
  });

  await t.test("divide() cases", async (st) => {
    await st.test("correct value", () => {
      assert.strictEqual(divide(6, 2), 3);
    });

    await st.test("should throw error by zero division", () => {
      assert.throws(() => {
        (divide(10, 0), /Division by zero/);
      });
    });
  });
});
