# CSV Quality Validator - Batch Schema Report

Validate pasted CSV tables with Frictionless. Row, field and error codes only; no raw CSV or cell values in reports. Completed checks are billable even when CSV has errors; input and technical failures are free.

- Apify Store: [https://apify.com/tidytools/csv-quality-validator](https://apify.com/tidytools/csv-quality-validator)
- Actor ID: `tidytools/csv-quality-validator` (`zkLxpSeyabtCBD1kT`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/csv-quality-validator`

## Use case

Validate 1–20 pasted CSV tables with Frictionless. This Actor accepts CSV text only: no URLs, uploads, paths, remote schemas, profiles, references, or plugins. Each CSV is limited to 256 KiB and the entire input to 1 MiB. A table can have an optional schema with field `name`, `type` (`string`, `integer`, `number`, `date`), `required` and `unique`.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Validated table | $5.00 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "tables": [
    {
      "name": "capital-invalid.csv",
      "csvText": "id,name,name\n1,London,Britain\n2,Berlin,Germany\n8,Warsaw\nx,Tokio,Japan,review\n"
    }
  ]
}
```

## Sample output

From the Actor's documentation (section "Output example"):

```json
{
    "inputIndex": 1,
    "name": "customers.csv",
    "valid": false,
    "success": true,
    "errorCount": 1,
    "errors": [{"rowNumber": 2, "fieldName": "id", "code": "type-error"}],
    "truncatedErrors": 0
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
