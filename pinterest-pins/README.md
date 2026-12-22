# Pinterest Pin Details

Read public Pinterest Pin details from up to 10 Pin URLs. Export titles, images and source links.

- Apify Store: [https://apify.com/tidytools/pinterest-pins](https://apify.com/tidytools/pinterest-pins)
- Actor ID: `tidytools/pinterest-pins` (`4GdzaEDMwOEftwrv9`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/pinterest-pins`

## Use case

Read individual public Pinterest Pins. Each saved result includes a Pin ID, canonical Pin URL, title, image URL and outbound source link. The description and board URL are included when available.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Saved Pin | $0.70 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "urls": [
    "https://www.pinterest.com/pin/142567144449081155/"
  ]
}
```

## Sample output

From the Actor's documentation (section "Output example"):

```json
{
  "type": "pin",
  "input": "https://www.pinterest.com/pin/142567144449081155/",
  "inputIndex": 0,
  "sourceUrl": "https://www.pinterest.com/pin/142567144449081155/",
  "pinId": "142567144449081155",
  "pinUrl": "https://www.pinterest.com/pin/142567144449081155/",
  "boardUrl": null,
  "title": "A view of Earth",
  "description": null,
  "imageUrl": "https://i.pinimg.com/originals/example.jpg",
  "outboundUrl": "https://www.nasa.gov/",
  "success": true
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
