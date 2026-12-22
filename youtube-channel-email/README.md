# YouTube Channel Email Finder - Public Business Contacts

Find public business emails from YouTube channel descriptions and verified official websites. One row per channel. No email, blocked and invalid channels are free; successful emails $0.05 each.

- Apify Store: [https://apify.com/tidytools/youtube-channel-email](https://apify.com/tidytools/youtube-channel-email)
- Actor ID: `tidytools/youtube-channel-email` (`fLaBziTtJzjfGXHFK`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/youtube-channel-email`

## Use case

Paste YouTube channel URLs or @handles to find one publicly displayed **business email** per channel. The Actor reads the channel description, then up to two external websites linked from the channel. A website email is delivered only when the site links back to the same channel or its domain matches the channel name and the email domain. Unattributed third-party addresses are discarded. For EU channels, only role mailboxes such as `contact@` or `business@` are kept. No login or interactive CAPTCHA solving.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Video | $1.00 |
| Video with full details | $2.00 |
| Channel info | $2.00 |
| Verified channel email | $50.00 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "urls": [
    "https://www.youtube.com/@mkbhd"
  ],
  "maxVideos": 0
}
```

## Sample output

See the output examples on the [Store page](https://apify.com/tidytools/youtube-channel-email).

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
