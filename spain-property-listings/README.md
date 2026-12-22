# Spain Property Listings — Fotocasa & Pisos

Search public Spanish homes for sale or rent and export listing prices, floor areas, rooms, locations, agencies, and URLs.

- Apify Store: [https://apify.com/tidytools/spain-property-listings](https://apify.com/tidytools/spain-property-listings)
- Actor ID: `tidytools/spain-property-listings` (`lzvAA4ecOaaaBNq9U`)
- MCP (AI agents): `https://mcp.apify.com/?tools=tidytools/spain-property-listings`

## Use case

Export public home listings from Fotocasa and pisos.com. Each listing can include the advertised price in euros, floor area, room count, address or area, coordinates, agency, and listing URL.

## Price (pay per event, Apify Free plan)

| Event | Price per 1,000 |
|---|---|
| Property listing | $0.70 |

Paid plans get the same or lower prices. See the Store page for what is and is not charged.

## Minimal input

This is the Actor's prefilled example input. All other fields have defaults; the full list is on the Store page (Input tab).

```json
{
  "searchUrl": "https://www.pisos.com/venta/pisos-madrid/"
}
```

## Sample output

From the Actor's documentation (section "Output example"):

```json
{
  "success": true,
  "via": "backend",
  "currency": "EUR",
  "source": "pisos",
  "operation": "buy",
  "id": "65053946428.440000",
  "url": "https://www.pisos.com/comprar/piso-guindalera28028-65053946428_440000/",
  "price": 715000,
  "areaM2": 104,
  "areaPing": 31.46,
  "rooms": 3,
  "address": null,
  "area": "Guindalera (Distrito Barrio de Salamanca. Madrid Capital)",
  "latitude": 40.4311396,
  "longitude": -3.6691599,
  "agency": "tengacasa"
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
