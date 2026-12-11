import { createHash } from 'node:crypto';

export type Job = { id: string; title: string; location: string; url: string; updatedAt: string | null };
export type Snapshot = { jobs: Job[]; checkedAt: string };
export function validateInput(input: unknown): { boards: string[]; monitorId: string } {
    if (!input || typeof input !== 'object') throw new Error('Input must be an object');
    const { boards, monitorId = 'default' } = input as Record<string, unknown>;
    if (!Array.isArray(boards) || boards.length < 1 || boards.length > 50 || boards.some(x => typeof x !== 'string' || !/^[a-zA-Z0-9_-]{1,100}$/.test(x))) throw new Error('Provide 1–50 valid Greenhouse board tokens');
    if (typeof monitorId !== 'string' || !/^[a-zA-Z0-9_-]{1,60}$/.test(monitorId)) throw new Error('monitorId must contain only letters, numbers, hyphen or underscore');
    return { boards: [...new Set(boards.map(x => x.toLowerCase()))], monitorId };
}
export function parseJobs(body: unknown): Job[] {
    if (!body || typeof body !== 'object' || !Array.isArray((body as any).jobs)) throw new Error('Invalid board response');
    const source = (body as any).jobs as any[];
    if (source.length > 10000) throw new Error('Board exceeds 10000 jobs; snapshot was not saved');
    const jobs: Job[] = source.map(j => {
        if (!j || !Number.isSafeInteger(j.id) || typeof j.title !== 'string' || typeof j.absolute_url !== 'string') throw new Error('Invalid job record; snapshot was not saved');
        return { id: String(j.id), title: j.title.slice(0, 500), location: typeof j.location?.name === 'string' ? j.location.name.slice(0, 500) : '', url: j.absolute_url.slice(0, 2000), updatedAt: typeof j.updated_at === 'string' ? j.updated_at : null };
    });
    if (new Set(jobs.map(j => j.id)).size !== jobs.length) throw new Error('Duplicate job IDs; snapshot was not saved');
    return jobs;
}
export function compare(previous: Snapshot | null, jobs: Job[]) {
    if (!previous) return { baseline: true, added: [], changed: [], missing: [] };
    const old = new Map(previous.jobs.map(j => [j.id, j]));
    const current = new Map(jobs.map(j => [j.id, j]));
    return { baseline: false, added: jobs.filter(j => !old.has(j.id)), changed: jobs.filter(j => old.has(j.id) && JSON.stringify(old.get(j.id)) !== JSON.stringify(j)), missing: previous.jobs.filter(j => !current.has(j.id)) };
}
export function stateKey(monitorId: string, board: string) { return `S-${createHash('sha256').update(`${monitorId}:${board}`).digest('hex')}`; }
export async function fetchBoard(board: string, fetcher: typeof fetch = fetch): Promise<Job[]> {
    for (let attempt = 0; attempt < 3; attempt++) {
        let response: Response;
        try { response = await fetcher(`https://boards-api.greenhouse.io/v1/boards/${encodeURIComponent(board)}/jobs`, { signal: AbortSignal.timeout(12000), redirect: 'error', headers: { 'User-Agent': 'HiringSignalsActor/0.1 (public job board monitor)' } }); }
        catch (error) { if (attempt === 2) throw error; await new Promise(r => setTimeout(r, 1000 * 2 ** attempt)); continue; }
        if ((response.status === 429 || response.status >= 500) && attempt < 2) { await new Promise(r => setTimeout(r, 1000 * 2 ** attempt)); continue; }
        if (!response.ok) throw new Error(`Board request returned HTTP ${response.status}`);
        if (Number(response.headers.get('content-length')) > 10_000_000) throw new Error('Board response exceeds 10 MB');
        const reader = response.body?.getReader();
        if (!reader) throw new Error('Board response is empty');
        let size = 0; const chunks: Uint8Array[] = [];
        while (true) { const { value, done } = await reader.read(); if (done) break; size += value.byteLength; if (size > 10_000_000) { await reader.cancel(); throw new Error('Board response exceeds 10 MB'); } chunks.push(value); }
        const text = Buffer.concat(chunks).toString('utf8');
        return parseJobs(JSON.parse(text));
    }
    throw new Error('Board request failed after retries');
}
