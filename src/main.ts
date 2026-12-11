import { Actor, log } from 'apify';
import { compare, fetchBoard, stateKey, validateInput, type Snapshot } from './logic.js';

await Actor.init();
let aborting = false;
Actor.on('aborting', async () => { aborting = true; });
try {
    const { boards, monitorId } = validateInput(await Actor.getInput());
    const store = await Actor.openKeyValueStore('greenhouse-hiring-signals-v1');
    for (const board of boards) {
        if (aborting) break;
        const manager = Actor.getChargingManager();
        if (manager.getPricingInfo().isPayPerEvent && manager.calculateMaxEventChargeCountWithinLimit('board-checked') < 1) { log.info('Maximum charge reached; stopping before the next board'); break; }
        try {
            const jobs = await fetchBoard(board);
            const key = stateKey(monitorId, board);
            const previous = await store.getValue<Snapshot>(key);
            if (previous && previous.jobs.length > 0 && jobs.length === 0) { log.warning(`Board ${board} unexpectedly returned zero jobs; state unchanged`); continue; }
            const diff = compare(previous, jobs);
            const checkedAt = new Date().toISOString();
            const result = { board, checkedAt, previousCheckedAt: previous?.checkedAt ?? null, openJobs: jobs.length, baseline: diff.baseline, added: diff.added, changed: diff.changed, missing: diff.missing };
            const charged = await Actor.pushData(result, 'board-checked');
            if (charged.eventChargeLimitReached && charged.chargedCount === 0 && Actor.getChargingManager().getPricingInfo().isPayPerEvent) { log.info('Maximum charge reached; stopping without changing state'); break; }
            await store.setValue(key, { jobs, checkedAt });
            log.info(`Checked ${board}: ${jobs.length} open jobs`);
            if (charged.eventChargeLimitReached) break;
        } catch (error) { log.warning(`Board ${board} not checked: ${error instanceof Error ? error.message : 'unknown error'}`); }
    }
} finally { await Actor.exit(); }
