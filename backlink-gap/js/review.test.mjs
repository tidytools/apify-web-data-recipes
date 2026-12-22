import assert from 'node:assert/strict';
import test from 'node:test';
import { buildReviewReport } from './review.mjs';

test('IDN aliases share a key and retain each source, while a different IDN stays separate', () => {
    const rows = [
        { mode: 'linkGap', yourDomain: 'example.com', prospect: 'bücher.de', dataRelease: 'release-a', linksToCompetitors: ['rival.com'] },
        { mode: 'linkGap', yourDomain: 'example.com', prospect: 'xn--bcher-kva.de', dataRelease: 'release-b', linksToCompetitors: ['other.com'] },
        { mode: 'linkGap', yourDomain: 'example.com', prospect: 'bucher.de' },
    ];
    const report = buildReviewReport(rows);
    assert.deepEqual(report.map(({ key }) => key), [
        'linkGap|example.com|xn--bcher-kva.de',
        'linkGap|example.com|bucher.de',
    ]);
    assert.deepEqual(report[0].sources, [{ rowNumber: 1, row: rows[0] }, { rowNumber: 2, row: rows[1] }]);
});

test('case variants merge within the same target, with zero merges across targets or subdomains', () => {
    const rows = [
        { mode: 'referringDomains', input: 'SHOP.EXAMPLE.COM', domain: 'EXAMPLE.COM', referringDomain: 'NEWS.Example.NET' },
        { mode: 'referringDomains', input: 'example.com', domain: 'example.com', referringDomain: 'news.example.net' },
        { mode: 'referringDomains', domain: 'other.com', referringDomain: 'news.example.net' },
        { mode: 'referringDomains', domain: 'example.com', referringDomain: 'example.net' },
    ];
    const report = buildReviewReport(rows);
    assert.deepEqual(report.map(({ key, sources }) => [key, sources.length]), [
        ['referringDomains|example.com|news.example.net', 2],
        ['referringDomains|other.com|news.example.net', 1],
        ['referringDomains|example.com|example.net', 1],
    ]);
    assert.deepEqual(report[0].sources.map(({ row }) => row.input), ['SHOP.EXAMPLE.COM', 'example.com']);
});

test('ports do not change graph identity, and diagnostics or invalid authorities do not become candidates', () => {
    const rows = [
        { mode: 'linkGap', yourDomain: 'example.com:8443', prospect: 'reviews.example.org:8443' },
        { mode: 'linkGap', yourDomain: 'example.com', prospect: 'https://reviews.example.org:443/path' },
        { mode: 'linkGap', yourDomain: 'example.com', prospect: 'reviews.example.org:99999' },
        { mode: 'linkGap', yourDomain: 'example.com', prospect: 'reviews.example.org@other.org' },
        { mode: 'linkGap', yourDomain: 'example.com', prospect: null, errorType: 'invalid_input' },
        { mode: 'referringDomains', domain: 'example.com', referringDomain: 'reviews.example.org' },
    ];
    const report = buildReviewReport(rows);
    assert.deepEqual(report.map(({ key, sources }) => [key, sources.map(({ rowNumber }) => rowNumber)]), [
        ['linkGap|example.com|reviews.example.org', [1, 2]],
        ['referringDomains|example.com|reviews.example.org', [6]],
    ]);
});
