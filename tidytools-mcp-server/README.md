# Web Data MCP Server - Markdown, Contacts, SEO, Email

Four web-data tools for agents: read URL as Markdown, extract website contacts, check technical SEO, validate email. Pay only for usable tool results.

- Apify Store: [https://apify.com/tidytools/tidytools-mcp-server](https://apify.com/tidytools/tidytools-mcp-server)
- Actor ID: `tidytools/tidytools-mcp-server` (`EBfYRbZ86S25dPzA5`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/tidytools-mcp-server`

## Use case

This Standby Actor gives AI agents four read-only tools through one Streamable HTTP MCP endpoint. It calls TidyTools' existing Worker API and returns the Worker result as MCP `structuredContent` and JSON text.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Successful tool call | $20.00 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "tool": "read_url",
  "arguments": {
    "url": "https://example.com/"
  }
}
```

## Sample output

From the Actor's documentation (section "Output example"):

```json
{"jsonrpc":"2.0","id":1,"result":{"content":[{"type":"text","text":"{\"success\":true,\"url\":\"https://example.com/\",\"content\":\"# Example Domain\"}"}],"structuredContent":{"success":true,"url":"https://example.com/","content":"# Example Domain"}}}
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
