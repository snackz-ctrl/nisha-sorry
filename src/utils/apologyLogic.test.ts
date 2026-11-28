import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getNextBandarMessage,
  getAngerResponse,
  getResponseFeedback,
  togglePromiseSeal,
  areAllPromisesSealed,
  formatShareableNote,
  BANDAR_MESSAGES,
  PROMISES,
} from './apologyLogic';

test('getNextBandarMessage wraps around smoothly', () => {
  const first = getNextBandarMessage(0);
  assert.equal(first.nextIndex, 1);
  assert.equal(first.message.id, BANDAR_MESSAGES[1].id);

  const lastIndex = BANDAR_MESSAGES.length - 1;
  const wrapped = getNextBandarMessage(lastIndex);
  assert.equal(wrapped.nextIndex, 0);
  assert.equal(wrapped.message.id, BANDAR_MESSAGES[0].id);
});

test('getAngerResponse maps scales correctly to human emotional states', () => {
  const fuming = getAngerResponse(10);
  assert.equal(fuming.mood, 'fuming');
  assert.equal(fuming.emoji, '😤');

  const grumpy = getAngerResponse(35);
  assert.equal(grumpy.mood, 'grumpy');

  const softening = getAngerResponse(60);
  assert.equal(softening.mood, 'softening');

  const smiling = getAngerResponse(85);
  assert.equal(smiling.mood, 'smiling');

  const melted = getAngerResponse(100);
  assert.equal(melted.mood, 'melted');
  assert.equal(melted.emoji, '🥰');
});

test('getResponseFeedback returns valid responses for all options', () => {
  const forgiven = getResponseFeedback('forgiven');
  assert.equal(forgiven.choice, 'forgiven');
  assert.ok(forgiven.headline.includes('BANDAR'));

  const angry = getResponseFeedback('still_angry');
  assert.equal(angry.choice, 'still_angry');
  assert.ok(angry.body.includes('time'));

  const makeItUp = getResponseFeedback('make_it_up');
  assert.equal(makeItUp.choice, 'make_it_up');
  assert.ok(makeItUp.body.includes('princess'));
});

test('togglePromiseSeal manages promise sealing and validation', () => {
  const p1 = PROMISES[0].id;
  const p2 = PROMISES[1].id;

  let sealed: string[] = [];
  sealed = togglePromiseSeal(sealed, p1);
  assert.deepEqual(sealed, [p1]);

  sealed = togglePromiseSeal(sealed, p2);
  assert.deepEqual(sealed, [p1, p2]);

  assert.equal(areAllPromisesSealed(sealed), false);

  // Seal remaining
  for (const p of PROMISES) {
    if (!sealed.includes(p.id)) {
      sealed = togglePromiseSeal(sealed, p.id);
    }
  }
  assert.equal(areAllPromisesSealed(sealed), true);

  // Toggle off
  sealed = togglePromiseSeal(sealed, p1);
  assert.equal(areAllPromisesSealed(sealed), false);
});

test('formatShareableNote formats whatsapp ready message correctly', () => {
  const note = formatShareableNote('forgiven', 'You are forgiven, but I want waffles tomorrow!');
  assert.ok(note.includes('Hey Bandar'));
  assert.ok(note.includes('I forgive you'));
  assert.ok(note.includes('waffles tomorrow'));
});
