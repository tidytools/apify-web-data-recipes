# Website to Markdown Crawler - Content Crawler for LLM & RAG

Website to Markdown crawler for RAG and LLMs: crawl a website or docs site into clean Markdown (URL to Markdown, HTML to Markdown) with RAG chunks. Sitemaps, JavaScript pages, linked PDFs and Word. $1/1k pages.

- Apify Store: [https://apify.com/tidytools/website-markdown-crawler](https://apify.com/tidytools/website-markdown-crawler)
- Actor ID: `tidytools/website-markdown-crawler` (`TpZrf66Jvgs26hMby`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/website-markdown-crawler`

## Use case

**Website to Markdown Crawler converts a website to Markdown for RAG: turn a docs site, help center or blog into clean, LLM-ready Markdown: one row per page, RAG chunks with heading paths and one combined `OUTPUT.md` for the whole site.** It costs $1 per 1,000 pages ($2.50 when a real browser is needed), compute included, and failed, blocked and duplicate pages are free.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Page (fast mode) | $1.00 |
| Page (browser mode) | $2.50 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "urls": [
    "https://docs.apify.com/academy"
  ],
  "maxPages": 10,
  "requestHeaders": {},
  "removeBoilerplate": true
}
```

## Sample output

From the Actor's documentation (section "Output (real result, shortened)"):

```json
{
    "url": "https://docs.apify.com/academy/actor-marketing-playbook/actor-basics/actor-description",
    "startUrl": "https://docs.apify.com/academy",
    "title": "Actor description & SEO description | Academy | Apify Documentation",
    "mode": "fast",
    "success": true,
    "charged": true,
    "wordCount": 1205,
    "markdown": "# Actor description & SEO description\n\nCopy for LLM\n\nLearn about Actor description and meta description. …\n\n## What is an Actor description?\n\n…",
    "contentDigestKind": "markdown:v1",
    "contentDigest": "sha256:…",
    "chunks": [
        { "index": 1, "text": "… ### Is there any benefit in the description and meta description being different?\n\n…", "headingPath": ["Actor description & SEO description", "Regular description vs. SEO description", "Is there any benefit in the description and meta description being different?"], "charCount": 1850 }
    ],
    "crawledAt": "2026-09-29T03:56:19.278Z"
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
