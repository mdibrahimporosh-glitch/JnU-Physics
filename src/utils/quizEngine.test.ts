import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_TYPES, CHAPTERS, TYPES_BY_CHAPTER } from '../data/index';
import {
  ALL_GENERATORS,
  createSessionTracker,
  generateNextQuestion,
  MAX_RECENT_Q,
  uniqueOpts,
} from './quizEngine';
import { MASTERY_KEY } from './storage';
import { formatTimerBengali } from './timerHelpers';

function makeSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

test('Part 2 dataset contains 6 chapters (5 types each = 30 master types) and isolated storage key', () => {
  assert.equal(MASTERY_KEY, 'jnu_physics_part2_v1');
  assert.equal(CHAPTERS.length, 6);
  assert.equal(ALL_TYPES.length, 30);

  const chapterIds = CHAPTERS.map((c) => c.id);
  assert.deepEqual(chapterIds, [
    'magnetism',
    'periodic_motion',
    'ideal_gas',
    'matter_properties',
    'physical_optics',
    'semiconductor',
  ]);
  assert.ok(!chapterIds.includes('waves' as never));
  assert.ok(!chapterIds.includes('vector' as never));

  const counts = CHAPTERS.map((ch) => TYPES_BY_CHAPTER[ch.id].length);
  assert.deepEqual(counts, [5, 5, 5, 5, 5, 5]);

  const ids = ALL_TYPES.map((t) => t.id).sort((a, b) => a - b);
  assert.deepEqual(
    ids,
    Array.from({ length: 30 }, (_, i) => i + 1)
  );

  for (const item of ALL_TYPES) {
    assert.ok(item.formulas.length >= 2, `Type #${item.id} needs >= 2 formula cards`);
    assert.ok(item.whenAndUnits.length >= 2, `Type #${item.id} needs whenAndUnits`);
    assert.ok(item.basicDerivation.length > 30, `Type #${item.id} needs basicDerivation`);
    assert.ok(item.solvedExamples.length >= 1, `Type #${item.id} needs solvedExamples`);
    assert.ok(item.jnuTrap.length > 20, `Type #${item.id} needs jnuTrap`);
  }
});

test('Chorcha Part 2 fidelity: Written tips, Geo-magnetism H & V, Kelvin, Poisson, YDSE 4x, and SiAs vs As trap', () => {
  // Written tips on Hysteresis (#2) and y = 20 sin(10t - pi/6) (#7)
  const hyst = ALL_TYPES.find((t) => t.id === 2)!;
  assert.ok(hyst.writtenTip && hyst.writtenTip.includes('24-25'), 'Type #2 must include JnU Written tip');

  const shmEq = ALL_TYPES.find((t) => t.id === 7)!;
  assert.ok(shmEq.writtenTip && shmEq.writtenTip.includes('20'), 'Type #7 must include y = 20 sin(10t - pi/6) Written tip');

  // Geo-magnetism (#3) must generate both B cos delta and B sin delta questions
  const geoPrompts = new Set<string>();
  const rng = makeSeededRng(101);
  for (let i = 0; i < 60; i++) {
    geoPrompts.add(ALL_GENERATORS[3][0].generate(rng).prompt);
  }
  const geoJoined = [...geoPrompts].join(' ');
  assert.ok(geoJoined.includes('উলম্ব উপাংশ'), 'Geo-magnetism MCQs must include vertical component (B sin δ)');
  assert.ok(geoJoined.includes('অনুভূমিক উপাংশ'), 'Geo-magnetism MCQs must include horizontal component (B cos δ)');

  // Ideal gas (#11) Kelvin trap, Matter (#16) Poisson trap, Optics (#22) 4x trap, Semiconductor (#26) SiAs vs As trap
  const gas11 = ALL_TYPES.find((t) => t.id === 11)!;
  assert.ok(gas11.jnuTrap.includes('273'), 'Type #11 must warn about Kelvin (+273) conversion');

  const matter16 = ALL_TYPES.find((t) => t.id === 16)!;
  assert.ok(matter16.title.includes('পয়সনের অনুপাত'), 'Type #16 must cover Poisson ratio');

  const ydse22 = ALL_TYPES.find((t) => t.id === 22)!;
  assert.ok(ydse22.jnuTrap.includes('4'), 'Type #22 must highlight 4x fringe width trap');

  const semi26Prompts = new Set<string>();
  for (let i = 0; i < 60; i++) {
    semi26Prompts.add(ALL_GENERATORS[26][0].generate(rng).prompt);
  }
  const semiJoined = [...semi26Prompts].join(' ');
  assert.ok(semiJoined.includes('24-25 S3') && semiJoined.includes('15-16'), 'Type #26 MCQs must cover both SiAs (24-25 S3) and As/None (15-16) traps');
});

test('every one of the 30 master types has >= 10 unique MCQs (300 total) with 4 unique options and 6-Q anti-repeat', () => {
  assert.equal(MAX_RECENT_Q, 6);
  const rng = makeSeededRng(2026);
  let totalUniqueCount = 0;

  for (const item of ALL_TYPES) {
    const gens = ALL_GENERATORS[item.id];
    assert.ok(gens && gens.length >= 2, `Type #${item.id} must have >= 2 sub-formula generators`);

    // Verify >= 10 unique question signatures per type
    const seenSigs = new Set<string>();
    for (const g of gens) {
      for (let i = 0; i < 60; i++) {
        const raw = g.generate(rng);
        seenSigs.add(raw.signature);
      }
    }
    assert.ok(
      seenSigs.size >= 10,
      `Type #${item.id} (${item.title}) must have >= 10 unique MCQs, got ${seenSigs.size}`
    );
    totalUniqueCount += seenSigs.size;

    // Verify round-robin rotation, 4 unique options, and zero repeats inside the 6-question window
    const tracker = createSessionTracker();
    const recentWindow: string[] = [];
    for (let step = 0; step < 12; step++) {
      const q = generateNextQuestion(item.id, tracker, rng);
      assert.equal(q.formulaIndex, step % gens.length, `Type #${item.id} round-robin mismatch`);
      assert.equal(q.options.length, 4);
      assert.equal(new Set(q.options.map((o) => o.trim())).size, 4, `Type #${item.id} duplicate options`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
      assert.ok(!recentWindow.includes(q.signature), `Type #${item.id} repeated ${q.signature} within 6-Q buffer`);
      recentWindow.push(q.signature);
      if (recentWindow.length > MAX_RECENT_Q) recentWindow.shift();
    }
  }

  assert.equal(totalUniqueCount, 300);
});

test('uniqueOpts deduplicates distractors and always returns 4 distinct options', () => {
  const rng = makeSeededRng(42);
  const res = uniqueOpts('$25\\,\\mu\\text{T}$', ['$25\\,\\mu\\text{T}$', '$43.3\\,\\mu\\text{T}$', '$50\\,\\mu\\text{T}$', '$100\\,\\mu\\text{T}$'], rng);
  assert.equal(res.options.length, 4);
  assert.equal(new Set(res.options).size, 4);
  assert.equal(res.options[res.correctIndex], '$25\\,\\mu\\text{T}$');
});

test('timer Bengali formatter handles countdown, zero, and negative overtime accurately', () => {
  assert.equal(formatTimerBengali(45), '৪৫ সে.');
  assert.equal(formatTimerBengali(5), '৫ সে.');
  assert.equal(formatTimerBengali(0), '০ সে.');
  assert.equal(formatTimerBengali(-7), '−৭ সে.');
  assert.equal(formatTimerBengali(-72), '−৭২ সে.');
});
