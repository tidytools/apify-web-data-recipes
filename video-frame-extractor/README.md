# Video Frame Extractor - MP4 & TikTok to Images with Timestamps

Video frame extractor: turn an MP4 or other video file link, or a TikTok video link, into JPEG images at a fixed interval or as a number of evenly spaced frames, each with its timestamp. $0.002 per frame; invalid links and unreadable videos are free.

- Apify Store: [https://apify.com/tidytools/video-frame-extractor](https://apify.com/tidytools/video-frame-extractor)
- Actor ID: `tidytools/video-frame-extractor` (`QPT9NhFJuJUlHvErg`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/video-frame-extractor`

## Use case

**Turn a video link into JPEG images, each with its timestamp.** Paste links to video files (MP4, MOV, WEBM, MKV, HLS `.m3u8`...) or TikTok video pages, then choose one frame every N seconds or a number of evenly spaced frames. Each frame is one dataset row with a link to the image.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Extracted frame | $2.00 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "videoUrls": [
    "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
  ],
  "intervalSeconds": 2
}
```

## Sample output

From the Actor's documentation (section "Output example"):

```json
{
    "inputIndex": 0,
    "sourceUrl": "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    "sourceType": "direct",
    "videoTitle": null,
    "videoDurationSeconds": 5.312,
    "frameIndex": 1,
    "timestampSeconds": 2.656,
    "timestampText": "00:00:02.656",
    "imageUrl": "https://api.apify.com/v2/key-value-stores/STORE_ID/records/frame-000-0001.jpg",
    "fileKey": "frame-000-0001.jpg",
    "width": 960,
    "height": 540,
    "bytes": 84213,
    "success": true,
    "charged": true,
    "errorType": null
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
