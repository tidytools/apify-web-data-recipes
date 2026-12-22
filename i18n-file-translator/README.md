# i18n File Translator - JSON, YAML, PO, Strings & Android XML

Translate app localization files: JSON (i18next, ARB), YAML (Rails), gettext .po, iOS .strings and Android strings.xml. Keys, placeholders and HTML tags kept; same file format back plus a list of strings left untranslated. $1.50 per 1M characters.

- Apify Store: [https://apify.com/tidytools/i18n-file-translator](https://apify.com/tidytools/i18n-file-translator)
- Actor ID: `tidytools/i18n-file-translator` (`W9EXmamVkLCtyYc5w`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/i18n-file-translator`

## Use case

**Translate your app's localization files and get the same file back, ready to drop into your project.** Give links to (or paste) resource files and choose one or more languages. Only the text values are translated. Keys, structure, comments and placeholders are kept, and every string that could not be translated safely is listed.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| 1,000 source characters | $1.50 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "fileUrls": [
    "https://raw.githubusercontent.com/i18next/react-i18next/master/example/react/public/locales/en/translation.json"
  ],
  "targetLanguage": "Spanish"
}
```

## Sample output

From the Actor's documentation (section "Output example"):

```json
{
    "inputIndex": 0,
    "sourceUrl": "https://raw.githubusercontent.com/rails/rails/main/activemodel/lib/active_model/locale/en.yml",
    "fileName": "en.yml",
    "format": "yaml",
    "targetLanguage": "Spanish",
    "targetLocale": "es",
    "success": true,
    "strings": 27,
    "stringsTranslated": 27,
    "stringsKept": 1,
    "untranslatedCount": 0,
    "untranslated": [],
    "sourceCharacters": 687,
    "translatedFileUrl": "https://api.apify.com/v2/key-value-stores/STORE_ID/records/en-es.yml",
    "translatedFileKey": "en-es.yml",
    "translatedFile": "es:\n  errors:\n    # The default format to use in full error messages.\n    format: \"%{attribute} %{message}\"\n    ...",
    "localeChange": { "field": "root key", "from": "en", "to": "es" },
    "engine": "fast",
    "charged": true,
    "errorType": null,
    "error": null,
    "translatedAt": "2026-11-06T12:00:00.000Z"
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
