# LinkedIn Jobs Scraper - Public Search, No Login

Public LinkedIn jobs by keyword, location or company ID. No cookies, login, recruiter names or personal profiles. Blocked and empty searches are free.

- Apify Store: [https://apify.com/tidytools/linkedin-jobs-public](https://apify.com/tidytools/linkedin-jobs-public)
- Actor ID: `tidytools/linkedin-jobs-public` (`0NZuKhCN88OLfPPqs`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/linkedin-jobs-public`

## Use case

Search LinkedIn's public guest job pages by keyword and location, or by the numeric company ID from a LinkedIn jobs URL's `f_C` parameter. Each delivered row has a job title, company, location and LinkedIn link. The Actor reads the public detail page before delivering a job.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Job | $1.00 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "keywords": "software engineer",
  "location": "United States",
  "maxJobs": 3
}
```

## Sample output

See the output examples on the [Store page](https://apify.com/tidytools/linkedin-jobs-public).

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
