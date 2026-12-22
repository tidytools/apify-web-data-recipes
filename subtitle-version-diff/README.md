# Subtitle Version Diff - Compare SRT and WebVTT

Compare two subtitle revisions for text edits, timing shifts, splits and merges. Export HTML or CSV reports.

- Apify Store: [https://apify.com/tidytools/subtitle-version-diff](https://apify.com/tidytools/subtitle-version-diff)
- Actor ID: `tidytools/subtitle-version-diff` (`H1ZuY68VKJnIdueNy`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/subtitle-version-diff`

## Use case

Paste two subtitle tracks or supply public file URLs. Compare up to ten pairs per run, even across formats. Review the affected time ranges in the dataset or open a side-by-side HTML report.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Changed subtitle pair | $1.50 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "pairs": [
    {
      "before": {
        "text": "3\n00:00:01,000 --> 00:00:03,000\nThe show starts Monday.\n"
      },
      "after": {
        "text": "WEBVTT\n\n00:01.500 --> 00:03.500\nThe show starts Tuesday.\n"
      }
    }
  ]
}
```

## Sample output

From the Actor's documentation (section "Output example"):

```json
{
  "pairIndex": 1,
  "success": true,
  "beforeFormat": "srt",
  "afterFormat": "vtt",
  "maxShiftMs": 500,
  "affectedRanges": [{ "startMs": 1000, "endMs": 3500 }],
  "reports": { "csv": "PAIR-1.csv", "html": "PAIR-1.html" }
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
