# DEX differentiated tax (exact pool delivery)

Educational split: sells into listed DEX accounts deliver **exact** qty (tax on sender top-up); wallet transfers shrink delivery. Liquidity memo exempt.

`19` into a listed dex adds no tax. `20` adds `1`, so the sender pays `21` and the pool receives `20`. A wallet send of `100` delivers the same `99` as a send of `99`. [NINETEEN-ADDS-NOTHING.md](NINETEEN-ADDS-NOTHING.md).

| Doc | Role |
| --- | --- |
| [EDUCATION.md](EDUCATION.md) | Beginner → masterclass |
| [WORKED-EXAMPLES.md](WORKED-EXAMPLES.md) | 1000/1050 tables |
| [TIPS.md](TIPS.md) | UI and mistakes |
| [SECURITY.md](SECURITY.md) | Gaps |
| [SOURCES.md](SOURCES.md) | Links |

```bash
npm test
```

MIT — Pixel Journey
