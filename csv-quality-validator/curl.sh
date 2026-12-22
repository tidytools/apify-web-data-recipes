#!/usr/bin/env sh
# CSV Quality Validator - Batch Schema Report: run the Actor, wait for it (up to 300 s) and print the dataset items as JSON.
# Store page: https://apify.com/tidytools/csv-quality-validator
# Usage: export APIFY_TOKEN=your_token && sh curl.sh
# maxTotalChargeUsd is a cost cap: the run stops charging at this amount.
: "${APIFY_TOKEN:?Set the APIFY_TOKEN environment variable first}"

curl -sS -X POST "https://api.apify.com/v2/acts/tidytools~csv-quality-validator/run-sync-get-dataset-items?maxTotalChargeUsd=1" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @- <<'JSON'
{
  "tables": [
    {
      "name": "capital-invalid.csv",
      "csvText": "id,name,name\n1,London,Britain\n2,Berlin,Germany\n8,Warsaw\nx,Tokio,Japan,review\n"
    }
  ]
}
JSON
