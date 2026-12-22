# Collectibles Sold Prices & Price History

Export eBay sold listings tracked by PriceCharting for trading cards, video games, comics, and other collectibles. Get current guide prices by condition and monthly price history. Look up an item by product URL or keyword. No start fee. Failed lookups are free.

- Apify Store: [https://apify.com/tidytools/collectibles-sold-prices](https://apify.com/tidytools/collectibles-sold-prices)
- Actor ID: `tidytools/collectibles-sold-prices` (`Segd3I6mYPXYFcQdZ`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/collectibles-sold-prices`

## Use case

Export eBay sold listings tracked by PriceCharting, current guide prices by condition, and monthly price history. Use a product URL or keyword to look up a trading card, video game, comic, or other collectible in the guide. Sales coverage depends on the listings shown on the product page and varies by item and date.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Product price guide | $2.50 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "productUrl": "https://www.pricecharting.com/game/pokemon-base-set/charizard-4"
}
```

## Sample output

See the output examples on the [Store page](https://apify.com/tidytools/collectibles-sold-prices).

## Run it

Set your Apify API token first (Apify Console > Settings > API & Integrations):

```bash
export APIFY_TOKEN=your_token      # PowerShell: $env:APIFY_TOKEN="your_token"
```

| Language | File | Command |
|---|---|---|
| Python | [`python/run.py`](python/run.py) | `pip install apify-client && python python/run.py` |
| JavaScript (Node.js 18+) | [`js/run.mjs`](js/run.mjs) | `npm install apify-client && node js/run.mjs` |
| curl | [`curl.sh`](curl.sh) | `sh curl.sh` |

Python and JavaScript save all rows to `results.json`. The curl recipe uses `run-sync-get-dataset-items`, which waits up to 300 seconds; use the Python or JavaScript client for longer runs.
Every recipe sets a cost cap (`maxTotalChargeUsd`, $1.00): the run stops charging at that amount. Change it for bigger inputs.
