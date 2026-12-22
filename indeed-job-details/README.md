# Indeed Job Details Scraper - Title, Company, Salary by URL

Extract Indeed job details from individual job URLs (viewjob?jk=): title, company, location, job type, plus salary and job description text when readable. Run daily on new links. Not a job search. $10 per 1,000 jobs; failed or blocked pages are free.

- Apify Store: [https://apify.com/tidytools/indeed-job-details](https://apify.com/tidytools/indeed-job-details)
- Actor ID: `tidytools/indeed-job-details` (`o4deaiM9lVhg9SBT0`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/indeed-job-details`

## Use case

Paste public **Indeed job detail URLs you already have** (the `viewjob?jk=…` links, on any Indeed country site) and get one JSON row per job with fixed fields: job title, employer, location, job type, salary text, description, the job URL, nullable salary range fields and the Indeed job key (`jobKey`, for matching the same job across daily runs). Same columns on every row, nothing to configure.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Extracted page | $10.00 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "urls": [
    "https://www.indeed.com/viewjob?jk=4f33002e695fbda3"
  ]
}
```

## Sample output

From the Actor's documentation (section "Real output from a mixed batch"):

```json
{ "errorType": "invalid_input", "charged": false }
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
