# Tripadvisor Hotel Reviews

Export public hotel reviews, ratings, trip details, and management responses from Tripadvisor.

- Apify Store: [https://apify.com/tidytools/tripadvisor-reviews](https://apify.com/tidytools/tripadvisor-reviews)
- Actor ID: `tidytools/tripadvisor-reviews` (`qLrdBNHjvzlXTrYea`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/tripadvisor-reviews`

## Use case

Export public reviews for one hotel on `tripadvisor.com`. The Actor follows the hotel's review pagination and returns each review ID once per run.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Review | $0.40 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "hotelUrl": "https://www.tripadvisor.com/Hotel_Review-g60763-d93589-Reviews-The_Michelangelo_New_York-New_York_City_New_York.html"
}
```

## Sample output

From the Actor's documentation (section "Output"):

```json
{"hotelId":"93589","reviewId":"1080164424","rating":5,"title":"Beyond Expectation.. Highly Recommended..","date":"Oct 2026","stayDate":"October 2026","tripType":"Traveled with family","reviewerLocation":null}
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
