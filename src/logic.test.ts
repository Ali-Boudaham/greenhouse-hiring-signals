import { describe, expect, it, vi } from 'vitest';
import { compare, fetchBoard, parseJobs, stateKey, validateInput } from './logic.js';
const raw = { id: 1, title: 'Engineer', absolute_url: 'https://example.com/1', location: { name: 'Remote' }, updated_at: '2026-01-01' };
describe('board monitoring', () => {
    it('validates and deduplicates tokens', () => { expect(validateInput({boards: ['GitLab', 'gitlab']})).toEqual({boards: ['gitlab'], monitorId: 'default'}); expect(() => validateInput({boards: []})).toThrow(); expect(() => validateInput({boards: ['https://x']})).toThrow(); });
    it('parses a valid empty board and rejects incomplete or large responses', () => { expect(parseJobs({jobs: []})).toEqual([]); expect(() => parseJobs({jobs: [{}]})).toThrow(); expect(() => parseJobs({jobs: Array(10001).fill(raw)})).toThrow(); });
    it('distinguishes baseline, new, changed and missing jobs', () => { const jobs = parseJobs({jobs: [raw]}); expect(compare(null, jobs).baseline).toBe(true); const out = compare({jobs, checkedAt:'x'}, [{...jobs[0], title:'Manager'}]); expect(out.changed).toHaveLength(1); expect(compare({jobs, checkedAt:'x'}, []).missing).toHaveLength(1); });
    it('isolates monitor state', () => { expect(stateKey('a','b')).not.toEqual(stateKey('b','a')); });
    it('rejects blocked boards', async () => { const f = vi.fn().mockResolvedValue(new Response('', {status:403})); await expect(fetchBoard('gitlab', f as typeof fetch)).rejects.toThrow('403'); expect(f).toHaveBeenCalledTimes(1); });
});
