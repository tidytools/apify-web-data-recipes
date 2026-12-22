# Hiring Change Monitor - New Jobs and Job Categories

Track company hiring changes across 21 ATSs. First run creates a free baseline; scheduled runs return and charge only new job postings, with newly seen job categories marked.

- Apify Store: [https://apify.com/tidytools/hiring-change-monitor](https://apify.com/tidytools/hiring-change-monitor)
- Actor ID: `tidytools/hiring-change-monitor` (`WqKiLlXxp6gv6btxa`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/hiring-change-monitor`

## Use case

Create a daily or weekly monitor in [Apify Console → Schedules](https://console.apify.com/schedules): choose this Actor, paste company websites or ATS board URLs into **Companies**, set a stable **Monitor name**, then save the schedule. Run the Actor once with the same input to establish a free baseline; that run returns one free summary row per board. Every later run with that monitor name compares against the prior snapshot and returns a row for each new job. A board with no new jobs returns one free status row and no job charge.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| New job | $1.00 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "companies": [
    "greenhouse:reddit",
    "https://jobs.lever.co/leverdemo"
  ]
}
```

## Sample output

See the output examples on the [Store page](https://apify.com/tidytools/hiring-change-monitor).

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
