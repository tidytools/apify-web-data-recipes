# PTT Board Posts – Public Articles and Replies

Export recent public PTT posts with article text, timestamps and replies from up to five boards.

- Apify Store: [https://apify.com/tidytools/ptt-board-posts](https://apify.com/tidytools/ptt-board-posts)
- Actor ID: `tidytools/ptt-board-posts` (`PAHjS6NpIrTc6ENZs`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/ptt-board-posts`

## Use case

Enter a board such as Tech_Job to collect up to ten recent posts per board. Each article includes its link, public author handle, UTC timestamp, text and available replies. PTT IP metadata is omitted.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| PTT article | $1.00 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "boards": [
    "Tech_Job"
  ]
}
```

## Sample output

From the Actor's documentation (section "Output example"):

```json
{
  "board": "Tech_Job",
  "url": "https://www.ptt.cc/bbs/Tech_Job/M.1796008082.A.DC5.html",
  "title": "Re: [請益] 28歲電機學畢請益",
  "publishedAt": "2026-11-30T03:08:02.000Z",
  "pushCount": 0,
  "route": "smart-fetch-tw",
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
