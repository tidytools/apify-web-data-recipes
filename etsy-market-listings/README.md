# Etsy Market Listings

Scan Etsy market pages for product prices, shops, ratings and ranks. Get price quartiles and shop concentration in the run summary.

- Apify Store: [https://apify.com/tidytools/etsy-market-listings](https://apify.com/tidytools/etsy-market-listings)
- Actor ID: `tidytools/etsy-market-listings` (`sxhWIS5NAV2n751tO`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/etsy-market-listings`

## Use case

Scan the product grid of a public Etsy market page for price and shop research.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Listing | $0.40 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "market": "handmade mug"
}
```

## Sample output

See the output examples on the [Store page](https://apify.com/tidytools/etsy-market-listings).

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
