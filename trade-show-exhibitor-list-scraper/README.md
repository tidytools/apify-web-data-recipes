# Exhibitor List Scraper - Trade Show Exhibitors, Expo Directory

B2B trade show lead lists in CSV from Map Your Show, a2z, ExpoFP, Swapcard or AI for other expo lists: company, booth, hall, website, country when listed. $0.50/1,000 name-and-booth rows, lowest of 3 Store rates checked 21 Dec 2026; $3/1,000 detailed or AI rows. No start fee. No personal emails.

- Apify Store: [https://apify.com/tidytools/trade-show-exhibitor-list-scraper](https://apify.com/tidytools/trade-show-exhibitor-list-scraper)
- Actor ID: `tidytools/trade-show-exhibitor-list-scraper` (`kF9CLDGcwUS4BehnG`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/trade-show-exhibitor-list-scraper`

## Use case

**Turn a trade show's public exhibitor directory into a CSV prospect list: one row per exhibiting company, with booth, hall, website, country and categories when the show publishes them.**
Paste the directory or the event website; Map Your Show, a2z/Personify, ExpoFP and public Swapcard are read natively, other lists with AI. From $0.50 per 1,000 rows, no start fee; a directory that returns no exhibitor rows is free (cached `index_preview` rows are charged).

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Exhibitor | $3.00 |
| Exhibitor (name and booth only) | $0.50 |
| Exhibitor (AI-extracted) | $3.00 |
| AI enrichment (add-on) | $0.50 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "urls": [
    "https://slas2026.expofp.com/",
    "https://kbis.a2zinc.net/kbis2026/Public/Exhibitors.aspx?Index=All"
  ],
  "maxExhibitorsPerDirectory": 10
}
```

## Sample output

From the Actor's documentation (section "Output example (a2z, profile read)"):

```json
{
    "input": "https://s36.a2zinc.net/clients/SME/FABTECH2026/Public/Exhibitors.aspx?Index=All",
    "success": true,
    "source": "platform",
    "platform": "a2z (Personify)",
    "eventName": "FABTECH 2026",
    "name": "1960 SERAVESI",
    "booth": "C8119",
    "categories": ["Bending/Forming", "Flanging Machines", "Plate & Structural Fabricating", "Angle Bending Rolls"],
    "website": "https://www.1960seravesi.com/",
    "country": "Italy",
    "city": "Calcinato",
    "postalCode": "25011",
    "address": "Via Statale 10T",
    "companyPhone": "+39030-6091301",
    "profileUrl": "https://s36.a2zinc.net/clients/SME/FABTECH2026/Public/eBooth.aspx?BoothID=539883&EventID=128",
    "detailLevel": "full",
    "charged": true,
    "chargedEvent": "exhibitor"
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
