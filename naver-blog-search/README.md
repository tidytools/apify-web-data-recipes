# Naver Blog Search & RSS

Find public Naver Blog posts by Korean keyword or blog ID. Export titles, links, dates, summaries and optional post text and image URLs.

- Apify Store: [https://apify.com/tidytools/naver-blog-search](https://apify.com/tidytools/naver-blog-search)
- Actor ID: `tidytools/naver-blog-search` (`nMGJfdqpawgyBl2f0`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/naver-blog-search`

## Use case

Find public Naver Blog posts by Korean keyword or read the recent RSS feed for one blog. Export titles, links, publication information and summaries. Turn on **Include post content** to also collect text and image URLs from each public mobile post.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Post | $0.40 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "keyword": "애플워치"
}
```

## Sample output

From the Actor's documentation (section "Output example"):

```json
{
  "title": "에눌X) 애플워치 울트라 3 사십만원",
  "url": "https://blog.naver.com/maand54/224495987821",
  "blogName": "Edith",
  "publishedAt": null,
  "publishedLabel": "3분 전",
  "success": true,
  "charged": null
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
