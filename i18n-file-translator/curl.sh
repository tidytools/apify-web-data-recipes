#!/usr/bin/env sh
# i18n File Translator - JSON, YAML, PO, Strings & Android XML: run the Actor, wait for it (up to 300 s) and print the dataset items as JSON.
# Store page: https://apify.com/tidytools/i18n-file-translator
# Usage: export APIFY_TOKEN=your_token && sh curl.sh
# maxTotalChargeUsd is a cost cap: the run stops charging at this amount.
: "${APIFY_TOKEN:?Set the APIFY_TOKEN environment variable first}"

curl -sS -X POST "https://api.apify.com/v2/acts/tidytools~i18n-file-translator/run-sync-get-dataset-items?maxTotalChargeUsd=1" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @- <<'JSON'
{
  "fileUrls": [
    "https://raw.githubusercontent.com/i18next/react-i18next/master/example/react/public/locales/en/translation.json"
  ],
  "targetLanguage": "Spanish"
}
JSON
