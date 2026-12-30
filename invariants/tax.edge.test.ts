import { test } from "node:test";
import assert from "node:assert/strict";
import { applyTax } from "./tax.ts";

const cfg = {
  admin: "guardian",
  issuer: "issueracct",
  sell_bps: 500,
  transfer_bps: 100,
  dex_accounts: ["swap.alcor", "swap.taco"],
  supply: 0n,
  max_supply: 1_000_000n,
};

test("19 into a dex adds no tax, and 20 adds 1", () => {
  const small = applyTax(19n, "swap.alcor", "", cfg);
  assert.equal(small.tax, 0n);
  assert.equal(small.sender_debit, 19n);
  assert.equal(small.delivered, 19n);

  const first = applyTax(20n, "swap.alcor", "", cfg);
  assert.equal(first.tax, 1n);
  assert.equal(first.sender_debit, 21n);
  assert.equal(first.delivered, 20n);
});

test("a wallet send of 100 delivers the same 99 as a send of 99", () => {
  const under = applyTax(99n, "alice", "", cfg);
  const exact = applyTax(100n, "alice", "", cfg);
  assert.equal(under.tax, 0n);
  assert.equal(under.delivered, 99n);
  assert.equal(exact.tax, 1n);
  assert.equal(exact.delivered, 99n);
});
