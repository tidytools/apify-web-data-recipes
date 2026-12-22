# Vinted Search & Price Drop Alerts

Search Vinted in 26 countries by keyword or catalog URL. Get price, brand, size, condition, photo and link, or only new and price-dropped listings since your last run.

- Apify Store: [https://apify.com/tidytools/vinted-search](https://apify.com/tidytools/vinted-search)
- Actor ID: `tidytools/vinted-search` (`tQHokiMENn6HH6xL7`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/vinted-search`

## Use case

Search one Vinted country site (vinted.fr, vinted.de, vinted.co.uk and 23 more) by keyword or by a catalog URL copied from your browser. Each listing comes back with its price and currency, brand, size, condition, photo, link and seller ID.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Listing | $0.60 |
| Tracked search | $3.00 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "searchQuery": "levi's 501",
  "maxItems": 20
}
```

## Sample output

From the Actor's documentation (section "Output example"):

```json
{
  "itemId": "11264779941",
  "title": "Lego Ninjago 71700 Buggy",
  "price": 5,
  "currency": "EUR",
  "totalPrice": 5.95,
  "serviceFee": 0.95,
  "brand": "LEGO Ninjago",
  "size": "7 ans / 122 cm",
  "condition": "Très bon état",
  "url": "https://www.vinted.fr/items/11264779941-lego-ninjago-71700-buggy",
  "photoUrl": "https://images1.vinted.net/t/05_01f82_mQ9GXqv6QMjzt8WygfLWiK7n/f800/6c739cae.webp?s=cd481b141e37cf64cf179545183d0f7f7652d6bd",
  "sellerId": "900000",
  "sellerIsBusiness": false,
  "sellerRating": null,
  "firstSeenAt": "2026-12-19T12:00:00.000Z",
  "previousPrice": null,
  "priceDropped": false,
  "changeType": "new"
}
```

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
