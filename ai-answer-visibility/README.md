# AI Visibility Tracker & Brand Mention Monitor | GPT + Claude

Track AI answer visibility, brand mentions, competitors and cited URLs in official API answers. OpenAI and Claude cost $0.06 per saved cited answer. Gemini defaults to $0.12 per success. Failures are free.

- Apify Store: [https://apify.com/tidytools/ai-answer-visibility](https://apify.com/tidytools/ai-answer-visibility)
- Actor ID: `tidytools/ai-answer-visibility` (`BedxKIqujmhiwJ4vg`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/ai-answer-visibility`

## Use case

Schedule the same monitor weekly to compare brand mentions and order per engine. Monitoring adds no extra fee.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Cited GPT or Claude answer | $60.00 |
| Successful AI engine query | $120.00 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "brand": "Cloudflare",
  "domain": "cloudflare.com",
  "competitors": [
    "Akamai",
    "Fastly"
  ]
}
```

## Sample output

See the output examples on the [Store page](https://apify.com/tidytools/ai-answer-visibility).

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
