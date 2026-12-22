---
type: reference
title: Verify web page summaries against conflicting sources
created: 2026-12-01
tags:
  - web-page-summarizer
  - source-verification
related:
  - '[[demand-method]]'
---

# Verify web page summaries against conflicting sources

These hand-checked reference summaries use public Go release notes. You can review them without an account. Each pair gives different answers about the same feature because the pages describe different versions.

## Run the checks

1. For each pair below, paste the two source URLs on separate lines into [Web Page Summarizer](https://apify.com/tidytools/web-page-summarizer). For a basic run, use `{"urlsText":"<first URL>\n<second URL>","style":"executive","evidence":true}` and leave Deep mode off. Run each pair separately.
2. Open the original page for each successful summary row using its `url`. Find the passage listed below by searching the page for the locator. You can use a returned `evidence[].quote` as a starting point. Its `verified` flag indicates that the quote occurs in the text read by the Actor, and `position` is an offset into that text.
3. Compare the source passage with the exact wording you plan to use. Check the version, feature status, flags, and API name. Record the result as **supported**, **contradicted**, or **unverified**. Record missing or failed rows as **unverified** and inspect the original page directly.
4. Reject any sentence that drops a condition and changes the meaning. If two pages still disagree after aligning their date and scope, report both readings with their sources. Require a source for every core claim before accepting the summary.

## A. Range over iterator functions

- **A1.** Go 1.22 offered range over functions as a preview enabled by `GOEXPERIMENT=rangefunc`.
- **A2.** Go 1.23 added iterator functions as supported `for-range` expressions.

The apparent conflict is preview versus language support. Reject “Go 1.22 supports range over iterator functions by default.”

## B. Generic type aliases

- **B1.** Go 1.23 previewed generic type aliases within a package under `GOEXPERIMENT=aliastypeparams`.
- **B2.** Go 1.23's preview lacked cross-package support.
- **B3.** Go 1.24 fully supports generic type aliases.

The apparent conflict is package-local preview versus full support. Reject “Go 1.23 supports generic aliases across packages.”

## C. Testing concurrent code with `testing/synctest`

- **C1.** Go 1.24 provided `testing/synctest` as an experiment that required `GOEXPERIMENT=synctest` at build time.
- **C2.** Go 1.24 exposed `synctest.Run` to start an isolated group of goroutines.
- **C3.** Go 1.25 made `testing/synctest` generally available and documents `synctest.Test` for running a test inside the isolated environment.

The apparent conflict is experimental versus generally available, with an API change. Reject “Go 1.24 provides the generally available `synctest.Test` API.”

## Source checklist

| Claim | Original page | Section and find-in-page text | Manual check |
| --- | --- | --- | --- |
| A1 | [Go 1.22 release notes](https://go.dev/doc/go1.22) | Changes to the language · `GOEXPERIMENT=rangefunc` | Supported |
| A2 | [Go 1.23 release notes](https://go.dev/doc/go1.23) | Changes to the language · `accepts iterator functions` | Supported |
| B1 | [Go 1.23 release notes](https://go.dev/doc/go1.23) | Changes to the language · `GOEXPERIMENT=aliastypeparams` | Supported |
| B2 | [Go 1.23 release notes](https://go.dev/doc/go1.23) | Changes to the language · `across package boundaries` | Supported |
| B3 | [Go 1.24 release notes](https://go.dev/doc/go1.24) | Changes to the language · `fully supports` | Supported |
| C1 | [Go 1.24 release notes](https://go.dev/doc/go1.24) | New experimental testing/synctest package · `GOEXPERIMENT=synctest` | Supported |
| C2 | [Go 1.24 release notes](https://go.dev/doc/go1.24) | New experimental testing/synctest package · `synctest.Run` | Supported |
| C3 | [Go 1.25 release notes](https://go.dev/doc/go1.25) | New testing/synctest package · `graduated to general availability` and `The Test function` | Supported |

On 2026-12-01, all 8 reference claims were checked against the original passages, and the three example shortcuts above were rejected. The checks cover the reference summaries. A live Actor run requires an Apify account.
