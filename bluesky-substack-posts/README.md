# Bluesky & Substack Posts Scraper

Search public Bluesky posts, read author feeds, and export Substack publication archives with optional comments.

- Apify Store: [https://apify.com/tidytools/bluesky-substack-posts](https://apify.com/tidytools/bluesky-substack-posts)
- Actor ID: `tidytools/bluesky-substack-posts` (`FWnvclfSV4M8uiJdF`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/bluesky-substack-posts`

## Use case

Search public Bluesky posts, read a Bluesky author feed, or list posts from a Substack publication on `*.substack.com`. You can combine all three sources in one run. Substack rows carry archive previews where available. Turn on `includeSubstackComments` to attach public comments and replies to each Substack post.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Post | $0.50 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "blueskyQuery": "apify"
}
```

## Sample output

From the Actor's documentation (section "Output example"):

```json
{
  "platform": "substack",
  "postId": "224972682",
  "author": "Lenny Rachitsky",
  "likeCount": 231,
  "commentCount": 17,
  "repostCount": 2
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
