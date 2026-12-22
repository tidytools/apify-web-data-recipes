import { readFileSync, realpathSync } from 'node:fs';
import { isIP } from 'node:net';
import { pathToFileURL } from 'node:url';

function graphHostname(value) {
    if (typeof value !== 'string') return null;
    const input = value.trim();
    if (!input || /[\s\\]/u.test(input)) return null;
    const url = /^https?:\/\//i.test(input) ? input : `https://${input}`;
    const authority = url.split('/')[2].split(/[?#]/, 1)[0];
    if (!authority || authority.includes('@')) return null;

    try {
        const host = new URL(url).hostname.replace(/\.$/, '');
        const labels = host.split('.');
        if (isIP(host) || host.length > 253 || labels.length < 2) return null;
        return labels.every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)) ? host : null;
    } catch {
        return null;
    }
}

export function buildReviewReport(rows) {
    if (!Array.isArray(rows)) throw new TypeError('Expected an array of backlink-gap dataset rows.');
    const candidates = new Map();
    for (const [index, row] of rows.entries()) {
        if (!row || row.errorType) continue;
        const { mode } = row;
        if (mode !== 'linkGap' && mode !== 'referringDomains') continue;
        const targetDomain = graphHostname(mode === 'linkGap' ? row.yourDomain : row.domain);
        const referringDomain = graphHostname(mode === 'linkGap' ? row.prospect : row.referringDomain);
        if (!targetDomain || !referringDomain) continue;

        const key = `${mode}|${targetDomain}|${referringDomain}`;
        if (!candidates.has(key)) candidates.set(key, { key, mode, targetDomain, referringDomain, sources: [] });
        candidates.get(key).sources.push({ rowNumber: index + 1, row });
    }
    return [...candidates.values()];
}

if (process.argv[1] && pathToFileURL(realpathSync(process.argv[1])).href === import.meta.url) {
    try {
        const [, , filename] = process.argv;
        if (!filename || process.argv.length !== 3) throw new Error('Usage: node js/review.mjs <dataset.json>');
        const rows = JSON.parse(readFileSync(filename, 'utf8').replace(/^\uFEFF/, ''));
        process.stdout.write(`${JSON.stringify(buildReviewReport(rows), null, 2)}\n`);
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}
