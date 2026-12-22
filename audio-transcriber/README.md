# Audio Transcription - Video to Text, Audio to Text, Whisper

Whisper speech to text for audio, video, YouTube, TikTok, Reels and podcast RSS. MP3 to text, SRT/VTT subtitles, timestamps. 2.07% avg word error on 20 short one-speaker English clips vs 3.22% for faster-whisper small. $0.006/started minute with speaker labels. Failed/silent files free.

- Apify Store: [https://apify.com/tidytools/audio-transcriber](https://apify.com/tidytools/audio-transcriber)
- Actor ID: `tidytools/audio-transcriber` (`3W2KtIbvHitDH8GCc`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/audio-transcriber`

## Use case

Turn audio files, video links, TikTok videos, Instagram Reels and podcast RSS feeds into text, with SRT and VTT subtitles for timed speech. Send a link instead of a file: each file can be up to 2 GB, so a long MP3 does not have to be split first. You pay $0.006 per started audio minute on the Free and Starter plans. Failed, silent and skipped files are free, and there is no start fee.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Audio minute | $6.00 |
| Audio minute with speaker labels | $15.00 |
| AI summary and chapters | $10.00 |
| Podcast content pack | $100.00 |
| Translated subtitles (per minute and language) | $2.00 |
| Meeting notes Plus (Claude Haiku) | $4.50 |
| Meeting notes Pro (Claude Sonnet) | $40.00 |
| Transcript translation (per minute) | $0.90 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "urls": [
    "https://webcapture-api.yukailin.workers.dev/samples/speech-sample.wav"
  ],
  "maxEpisodesPerFeed": 1,
  "contentPackSubtitleLanguages": [],
  "speakerQuality": "standard",
  "subtitleLanguages": []
}
```

## Sample output

From the Actor's documentation (section "Output (real result, shortened)"):

```json
{
    "success": true,
    "durationSeconds": 500.1,
    "billedMinutes": 9,
    "language": "en",
    "text": "Mr. Chief Justice, my dear friends, my fellow Americans, the oath that I have taken is the same oath that was taken by George Washington...",
    "segments": [
        { "start": 1.36, "end": 20.4, "text": "Mr. Chief Justice, my dear friends, my fellow Americans, the oath that I have taken ..." }
    ],
    "chapters": [{ "start": "0:00", "title": "Introduction and Compact with the Nation" }, { "start": "5:04", "title": "Message of Hope and Unity" }],
    "srtUrl": "https://api.apify.com/v2/key-value-stores/.../records/0000-Gerald-20Ford-...mp4.srt",
    "txtUrl": "https://api.apify.com/v2/key-value-stores/.../records/0000-Gerald-20Ford-...mp4.txt"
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
