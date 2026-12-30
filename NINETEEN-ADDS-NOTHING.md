# 19 into a dex adds nothing. A wallet send of 100 delivers 99.

The sell rate in the lab config is `500` bps. The wallet rate is `100` bps. Both use `floor(amount * bps / 10000)`.

| Path | Amount | Tax | Sender pays | Recipient gets |
| --- | --- | --- | --- | --- |
| dex | `19` | `0` | `19` | `19` |
| dex | `20` | `1` | `21` | `20` |
| wallet | `99` | `0` | `99` | `99` |
| wallet | `100` | `1` | `100` | `99` |

`20` is the first dex amount that adds a tax. The sender pays `21` and the pool still receives `20`. On the wallet path, `99` and `100` deliver the same `99`. The extra unit is the tax, not a larger receipt.

This file does not send a transfer.
