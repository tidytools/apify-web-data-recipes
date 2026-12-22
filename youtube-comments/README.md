# YouTube Comments Scraper - Comments & Replies from Any Video

Export public YouTube comments and replies from video URLs, with author display names, text, likes and publish time. Top or newest sorting, continuation pages, and only-new monitoring. No login or API key; blocked and empty videos are free.

- Apify Store: [https://apify.com/tidytools/youtube-comments](https://apify.com/tidytools/youtube-comments)
- Actor ID: `tidytools/youtube-comments` (`pPt8G14c9l4ugu6ks`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/youtube-comments`

## Use case

Export public comments and replies from one or more YouTube video URLs. Each delivered row contains the video's ID, comment ID, text, author display name, likes, reply count, published time as YouTube displays it, whether it is a reply, parent comment ID, and a direct source link. Choose **top** or **newest** and a maximum count per video. No YouTube API key or login is used. When YouTube serves its ordinary consent form, the Actor follows the same `CONSENT=YES+<v>` cookie path as our YouTube transcript Actor and refetches the public page once.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Comment | $0.35 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "videos": [
    "https://www.youtube.com/watch?v=jNQXAC9IVRw"
  ],
  "maxComments": 3
}
```

## Sample output

From the Actor's documentation (section "Output example"):

```json
{
  "videoId": "jNQXAC9IVRw",
  "commentId": "example-comment-id",
  "text": "Example public comment",
  "authorName": "Viewer",
  "likeCount": 12,
  "replyCount": 1,
  "publishedTime": "2 days ago",
  "isReply": false,
  "parentId": null,
  "url": "https://www.youtube.com/watch?v=jNQXAC9IVRw&lc=example-comment-id",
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
