# Website Traffic Rank Checker - Similarweb Alternative, Bulk

Bulk website traffic rank from Chrome's real-user data: global Top 1K-1M rank, rank in each of 238 countries, top country and 12-month trend for any list of domains. No Similarweb login or proxies. $1.50 per 1,000 domains.

- Apify Store: [https://apify.com/tidytools/website-traffic-rank](https://apify.com/tidytools/website-traffic-rank)
- Actor ID: `tidytools/website-traffic-rank` (`QTlig3gBQedJW1HV4`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/website-traffic-rank`

## Use case

**Input:** a list of domains (or URLs, or e-mail addresses). **Output:** one row per domain with its worldwide rank tier (Top 1K ... Top 1M), its rank in each country, its top country and a 12-month global history and a 6-month trend. **Price:** $1.50 per 1,000 domains found; domains that are not listed, duplicates and invalid lines are free. No start fee.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Domain checked | $1.50 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "domains": [
    "apify.com",
    "notion.so",
    "shopify.com",
    "bbc.co.uk",
    "python.org"
  ],
  "countries": [
    "us",
    "gb"
  ]
}
```

## Sample output

From the Actor's documentation (section "Output example"):

```json
[
  {"domain":"present.test","found":true,"globalRank":10000,"dataMonth":"2026-10","dataRelease":"crux-test-2026-10","charged":true},
  {"domain":"stale.test","found":true,"globalRank":50000,"dataMonth":"2026-08","dataRelease":"crux-test-2026-08","charged":true},
  {"domain":"absent.test","found":false,"globalRank":null,"dataMonth":"2026-10","dataRelease":"crux-test-2026-10","charged":false},
  {"domain":"malformed.test","found":false,"errorType":"backend_error","charged":false}
]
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
