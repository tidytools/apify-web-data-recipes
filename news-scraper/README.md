# News Scraper - Keyword News Search & Monitoring API

Google News results with real publisher URLs: headline, original article link, publisher domain and time, by keyword, country, language and time range. Or search 250+ publishers' own feeds. Only-new alerts. $1 per 1,000 articles, unresolved links free.

- Apify Store: [https://apify.com/tidytools/news-scraper](https://apify.com/tidytools/news-scraper)
- Actor ID: `tidytools/news-scraper` (`c8LZvugrqlfaTaBDe`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/news-scraper`

## Use case

**Type a search, get Google News results where every link is the publisher's own article URL, not a `news.google.com/rss/articles/...` redirect.** Each row has the headline, publisher, publisher domain, publication time and both links (`originalUrl` and `googleNewsUrl`), at **$1 per 1,000 articles** with the URL resolution included. A result whose publisher URL cannot be resolved is returned **free**. No start fee.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Article | $1.00 |
| Article details | $0.50 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "keywords": [
    "OpenAI OR Anthropic",
    "\"electric vehicle\" battery -recall"
  ],
  "newsSource": "googleNews",
  "languages": [
    "en"
  ],
  "maxArticles": 50
}
```

## Sample output

From the Actor's documentation (section "Output example"):

```json
{
    "type": "article",
    "rank": 1,
    "title": "Introducing GPT-Live-1.2 with full-duplex video",
    "url": "https://openai.com/index/introducing-gpt-live-1-2/",
    "originalUrl": "https://openai.com/index/introducing-gpt-live-1-2/",
    "publisherDomain": "openai.com",
    "urlResolution": "decoded",
    "googleNewsUrl": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE5HMGFwSXJlaGdjcTh2Q01aVkR4QnhUMnRpejMwajNTdnhVeENZTUlSbEstb1pKZ2M2Vl9NX1VFNXljZHFnQ3ExWTRURmJOeXhBWkoxTXRhMmtobllzbENV?oc=5",
    "publisher": "OpenAI",
    "sourceDomain": "openai.com",
    "publishedAt": "2026-12-19T08:08:17.000Z",
    "country": "US",
    "language": "en",
    "matchedQueries": ["OpenAI OR Anthropic"],
    "matchedInTitle": false,
    "foundVia": ["google-news"],
    "success": true,
    "charged": true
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
