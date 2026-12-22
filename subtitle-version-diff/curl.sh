#!/usr/bin/env sh
# Subtitle Version Diff - Compare SRT and WebVTT: run the Actor, wait for it (up to 300 s) and print the dataset items as JSON.
# Store page: https://apify.com/tidytools/subtitle-version-diff
# Usage: export APIFY_TOKEN=your_token && sh curl.sh
# maxTotalChargeUsd is a cost cap: the run stops charging at this amount.
: "${APIFY_TOKEN:?Set the APIFY_TOKEN environment variable first}"

curl -sS -X POST "https://api.apify.com/v2/acts/tidytools~subtitle-version-diff/run-sync-get-dataset-items?maxTotalChargeUsd=1" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @- <<'JSON'
{
  "pairs": [
    {
      "before": {
        "text": "3\n00:00:01,000 --> 00:00:03,000\nThe show starts Monday.\n"
      },
      "after": {
        "text": "WEBVTT\n\n00:01.500 --> 00:03.500\nThe show starts Tuesday.\n"
      }
    }
  ]
}
JSON
