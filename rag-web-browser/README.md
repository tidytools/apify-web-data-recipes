# RAG Web Browser - URLs to Markdown for AI

Read public URLs as Markdown for LLMs and RAG. Keyword search is temporarily unavailable. Failed pages and keyword-only runs are free.

- Apify Store: [https://apify.com/tidytools/rag-web-browser](https://apify.com/tidytools/rag-web-browser)
- Actor ID: `tidytools/rag-web-browser` (`fKOhB9ri7Mo9XsfqC`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/rag-web-browser`

## Use case

Keyword search is temporarily unavailable. Keyword-only runs return a free `search_blocked` row. You can still read public URLs as clean Markdown for LLMs, AI agents and RAG pipelines.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Page | $1.30 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "query": "https://example.com/"
}
```

## Sample output

See the output examples on the [Store page](https://apify.com/tidytools/rag-web-browser).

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
