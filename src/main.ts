import { Actor, log } from 'apify';
import { compare, fetchBoard, stateKey, validateInput, type Snapshot } from './logic.js';

await Actor.init();
let aborting = false;
let successes = 0;
let budgetStopped = false;
Actor.on('aborting', async () => { aborting = true; });
try {
    const { boards, monitorId } = validateInput(await Actor.getInput());
    const store = await Actor.openKeyValueStore('greenhouse-hiring-signals-v1');
    let firstBoard = true;
    for (const board of boards) {
        if (aborting) break;
        const manager = Actor.getChargingManager();
        if (manager.getPricingInfo().isPayPerEvent && manager.calculateMaxEventChargeCountWithinLimit('board-checked') < 1) { log.info('Maximum charge reached; stopping before the next board'); budgetStopped = true; break; }
        if (!firstBoard) await new Promise(resolve => setTimeout(resolve, 1000));
        firstBoard = false;
        try {
            const jobs = await fetchBoard(board);
            const key = stateKey(monitorId, board);
            const previous = await store.getValue<Snapshot>(key);
            if (previous && previous.jobs.length > 0 && jobs.length === 0) { log.warning(`Board ${board} unexpectedly returned zero jobs; state unchanged`); continue; }
            const diff = compare(previous, jobs);
            const checkedAt = new Date().toISOString();
            const result = { board, checkedAt, previousCheckedAt: previous?.checkedAt ?? null, openJobs: jobs.length, baseline: diff.baseline, added: diff.added, changed: diff.changed, missing: diff.missing };
            if (Buffer.byteLength(JSON.stringify(result)) > 8_000_000) throw new Error('Result exceeds the safe output size; state unchanged');
            const charged = await Actor.pushData(result, 'board-checked');
            if (charged.eventChargeLimitReached && charged.chargedCount === 0 && manager.getPricingInfo().isPayPerEvent) { log.info('Maximum charge reached; stopping without changing state'); budgetStopped = true; break; }
            await store.setValue(key, { jobs, checkedAt });
            successes++;
            log.info(`Checked ${board}: ${jobs.length} open jobs`);
            if (charged.eventChargeLimitReached) break;
        } catch (error) { log.warning(`Board ${board} not checked: ${error instanceof Error ? error.message : 'unknown error'}`); }
    }
    if (successes === 0 && !budgetStopped && !aborting) throw new Error('No boards could be checked successfully; inspect the log for details.');
} catch (error) {
    await Actor.fail(error instanceof Error ? error.message : 'Actor failed');
} finally { await Actor.exit(); }
