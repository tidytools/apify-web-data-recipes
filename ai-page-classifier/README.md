# Website Classifier & Text Classifier - Industry & Sentiment

AI website categorization and text classification for URLs, domains or texts: industry with B2B/B2C and NAICS/SIC, page type, topic, IAB, sentiment or custom labels, each with a reason. Quick got 41 of 50 test sites' industry right vs 17 for a DIY Workers AI flow. Quick $3, Standard $4 per 1,000.

- Apify Store: [https://apify.com/tidytools/ai-page-classifier](https://apify.com/tidytools/ai-page-classifier)
- Actor ID: `tidytools/ai-page-classifier` (`6XEMjr8sYaAARYqyi`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/ai-page-classifier`

## Use case

Use the website classifier to group a lead list by industry and business model, sort URLs by page type, or route reviews by sentiment with the text classifier. Every successful row has the label, a confidence and a one-sentence reason you can spot-check, and pages that cannot be read come back as free rows instead of guesses.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Classified page | $4.00 |
| Classified page (quick) | $3.00 |
| Classified page (deep) | $8.00 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "domains": [
    "https://stripe.com/pricing",
    "https://docs.python.org/3/tutorial/index.html",
    "https://www.bbc.com/news",
    "https://www.allbirds.com/products/mens-tree-runners"
  ]
}
```

## Sample output

From the Actor's documentation (section "Output example (real results)"):

```json
[
    { "url": "https://stripe.com", "label": "financial-services", "businessModel": "B2B", "confidence": "high",
      "companySummary": "Stripe is a financial services platform that helps businesses accept payments, build flexible billing models, and manage money movement." },
    { "url": "https://allbirds.com", "label": "consumer-products", "businessModel": "B2C", "confidence": "high",
      "companySummary": "Allbirds is a company that designs and sells comfortable and sustainable shoes made from natural materials." },
    { "url": "https://redcross.org", "label": "nonprofit", "businessModel": "nonprofit", "confidence": "high" },
    { "url": "https://www.gov.uk", "label": "government-public-sector", "businessModel": "government", "confidence": "high" },
    { "url": "https://hubspot.com", "label": "software-saas", "businessModel": "B2B", "confidence": "high",
      "companySummary": "HubSpot provides software and tools for businesses to manage marketing, sales, customer service, and CRM" }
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
