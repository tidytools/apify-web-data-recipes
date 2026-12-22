# YouTube Search Scraper - Keyword to Videos & Shorts

Search YouTube by keyword and get videos and Shorts as rows: title, channel, URL, views, publish date, duration, search term. Sort by relevance or views, or filter by upload date. No login. $1 per 1,000 results; no results and blocked searches are free.

- Apify Store: [https://apify.com/tidytools/youtube-search-scraper](https://apify.com/tidytools/youtube-search-scraper)
- Actor ID: `tidytools/youtube-search-scraper` (`MVVqYaysgC6OBlYwP`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/youtube-search-scraper`

## Use case

**Type keywords, get YouTube's results as rows: title, channel, URL, views, publish date, duration and the search term, for $1 per 1,000 results, with no start fee.** Keywords with no results, searches YouTube refuses and duplicates are free.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Video | $1.00 |
| Video with full details | $2.00 |
| Channel info | $2.00 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "keywords": [
    "n8n tutorial"
  ],
  "maxResultsPerKeyword": 20
}
```

## Sample output

From the Actor's documentation (section "Output example"):

```json
{
    "type": "video",
    "detailLevel": "list",
    "searchQuery": "n8n tutorial",
    "position": 1,
    "videoId": "a0000000001",
    "url": "https://www.youtube.com/watch?v=a0000000001",
    "title": "Example video title",
    "channel": "Example Channel",
    "publishedAt": "2026-10-11T08:00:00.000Z",
    "publishedText": "3 weeks ago",
    "descriptionSnippet": "Build your first workflow with n8n…",
    "duration": "10:47",
    "durationSeconds": 647,
    "viewCount": 1234,
    "viewCountText": "1,234 views",
    "isShort": false,
    "contentType": "video",
    "channelId": "UC0000000000000000000000",
    "channelHandle": "@example",
    "thumbnailUrl": "https://i.ytimg.com/vi/a0000000001/hqdefault.jpg",
    "source": "search",
    "input": "n8n tutorial",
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
