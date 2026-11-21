# AI prompts

Non-negotiables:

- DEX path: `delivered === qty`. Tax is **extra** on the sender debit.
- Sample: qty 1000, sell bps 500 → pool 1000, sender debit 1050.
- Memo `liquidity` is the only tested exemption. Do not invent more memos.
- Do not paste the wallet-tax burn split into this lab.
- **PXJ precision is always 8.** Use `bigint`. Never `Number(MAX_AMOUNT)`.
- The floor formula ports; the symbol and precision do not.
- No wasm, no live pool, no Alcor read.

Prompt seeds:

1. Show why the pool still sees 1000 when the seller pays 1050.
2. Contrast with [wallet tax](https://github.com/pixel-journey/px-token-transfer-tax-burn-treasury) on the same gross 1000 at 500 bps.
3. Port the rule to EOS precision 4 without changing `delivered === qty`.
4. Refuse a patch that treats memo text as authorization.
