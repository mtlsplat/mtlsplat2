import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CHIP_DENOMINATIONS,
  DECKS,
  MAX_HANDS,
  canDoubleHand,
  canSplitHand,
  chipsForAmount,
  createShoe,
  handLabel,
  handValue,
  isDealerNatural,
  isNatural,
  isValidBet,
  settleHand,
  settleInsurance,
  shouldDealerHit,
  splitHandInto,
} from '../src/rules.js';

const c = (rank, suit = 'spades') => ({ rank, suit, value: rank === 'A' ? 11 : ['K', 'Q', 'J'].includes(rank) ? 10 : Number(rank) });
const hand = (cards, bet = 25, extra = {}) => ({ id: 'h', cards, bet, status: 'active', fromSplit: false, splitAces: false, ...extra });

test('a six-deck shoe contains 312 unique cards with an even suit/rank distribution', () => {
  const shoe = createShoe(DECKS, () => 0.42);
  assert.equal(shoe.length, 312);
  assert.equal(new Set(shoe.map((card) => card.id)).size, 312);
  for (const rank of ['A', '2', '10', 'J', 'Q', 'K']) {
    assert.equal(shoe.filter((card) => card.rank === rank).length, 24);
  }
  for (const suit of ['spades', 'hearts', 'diamonds', 'clubs']) {
    assert.equal(shoe.filter((card) => card.suit === suit).length, 78);
  }
});

test('shuffle is deterministic for a deterministic rng and changes order', () => {
  const a = createShoe(1, () => 0.25);
  const b = createShoe(1, () => 0.25);
  assert.deepEqual(a.map((x) => x.rank + x.suit), b.map((x) => x.rank + x.suit));
  const c2 = createShoe(1, () => 0.75);
  assert.notDeepEqual(a.map((x) => x.id), c2.map((x) => x.id));
});

test('hand values handle hard, soft, multi-ace and bust hands', () => {
  assert.deepEqual(
    { total: handValue([c('A'), c('6')]).total, soft: handValue([c('A'), c('6')]).soft },
    { total: 17, soft: true },
  );
  assert.equal(handValue([c('A'), c('6'), c('10')]).total, 17);
  assert.equal(handValue([c('A'), c('6'), c('10')]).soft, false);
  assert.equal(handValue([c('A'), c('A')]).total, 12);
  assert.equal(handValue([c('A'), c('A'), c('A')]).total, 13);
  assert.equal(handValue([c('A'), c('A'), c('A')]).soft, true);
  assert.equal(handValue([c('A'), c('A'), c('A'), c('9')]).total, 12);
  assert.equal(handValue([c('K'), c('Q'), c('2')]).busted, true);
  const ten = handValue([c('10'), c('K')]);
  assert.equal(ten.total, 20);
  assert.equal(ten.busted, false);
});

test('naturals only count on the original two cards; dealer stands on soft 17', () => {
  assert.equal(isNatural(hand([c('A'), c('K')])), true);
  assert.equal(isNatural(hand([c('A'), c('K')], 25, { fromSplit: true })), false);
  assert.equal(isNatural(hand([c('7'), c('7'), c('7')])), false);
  assert.equal(isDealerNatural([c('A'), c('Q')]), true);
  assert.equal(shouldDealerHit([c('A'), c('6')]), false);
  assert.equal(shouldDealerHit([c('10'), c('6')]), true);
  assert.equal(shouldDealerHit([c('10'), c('7')]), false);
});

test('hitting, doubling and splitting obey bankroll and count limits', () => {
  assert.equal(canDoubleHand(hand([c('9'), c('2')]), 25), true);
  assert.equal(canDoubleHand(hand([c('9'), c('2')]), 24.99), false);
  const threeCards = { ...hand([c('9'), c('2'), c('3')]) };
  assert.equal(canDoubleHand(threeCards, 500), false);
  assert.equal(canSplitHand(hand([c('K'), c('Q')]), 1, 25), true);
  assert.equal(canSplitHand(hand([c('K'), c('9')]), 1, 25), false);
  assert.equal(canSplitHand(hand([c('8'), c('8')]), MAX_HANDS, 500), false);
  assert.equal(canSplitHand(hand([c('8'), c('8')]), 1, 5), false);
});

test('split aces receive one card and are locked after the split', () => {
  const original = hand([c('A'), c('A')], 25);
  const newHand = splitHandInto(original, 'h2');
  assert.equal(original.cards.length, 1);
  assert.equal(newHand.cards.length, 1);
  assert.equal(original.status, 'stand');
  assert.equal(newHand.status, 'stand');
  assert.equal(original.fromSplit, true);
  assert.equal(newHand.bet, 25);
  assert.equal(newHand.splitAces, true);
  assert.equal(canSplitHand({ ...newHand, status: 'active' }, 2, 500), false);
});

test('a split non-ace hand stays active with one card each', () => {
  const original = hand([c('8'), c('8')], 25);
  const newHand = splitHandInto(original, 'h2');
  assert.equal(original.cards.length, 1);
  assert.equal(newHand.cards.length, 1);
  assert.equal(original.status, 'active');
  assert.equal(newHand.status, 'active');
  assert.equal(newHand.splitAces, false);
});

test('blackjack pays 3:2, a win pays 1:1, pushes return the stake', () => {
  const dealer20 = [c('K'), c('Q')];
  const dealer18 = [c('K'), c('8')];
  assert.deepEqual(settleHand(hand([c('A'), c('K')], 25), dealer20).result, 'blackjack');
  assert.equal(settleHand(hand([c('A'), c('K')], 25), dealer20).returnAmount, 62.5);
  assert.equal(settleHand(hand([c('A'), c('K')], 25), dealer20).net, 37.5);
  assert.equal(settleHand(hand([c('10'), c('9')], 25), dealer18).returnAmount, 50);
  assert.equal(settleHand(hand([c('10'), c('9')], 25), dealer18).net, 25);
  assert.equal(settleHand(hand([c('10'), c('10')], 25), dealer20).returnAmount, 25);
  assert.equal(settleHand(hand([c('10'), c('10')], 25), dealer20).net, 0);
  assert.equal(settleHand(hand([c('10'), c('8')], 25), dealer20).returnAmount, 0);
  assert.equal(settleHand(hand([c('10'), c('8')], 25), dealer20).net, -25);
});

test('dealer natural beats all non-natural hands, pushes a player natural', () => {
  const dealerNatural = [c('A'), c('K')];
  assert.equal(settleHand(hand([c('A'), c('K')], 25), dealerNatural).result, 'push');
  assert.equal(settleHand(hand([c('10'), c('10')], 25), dealerNatural).result, 'lose');
  assert.equal(settleHand(hand([c('10'), c('10')], 25), dealerNatural).net, -25);
});

test('player blackjack beats a dealer three-card 21; dealer bust pays winners', () => {
  const threeCard21 = [c('5'), c('6'), c('10')];
  assert.equal(settleHand(hand([c('A'), c('K')], 25), threeCard21).result, 'blackjack');
  const dealerBust = [c('K'), c('6'), c('K')];
  assert.equal(settleHand(hand([c('10'), c('2')], 25), dealerBust).result, 'win');
  assert.equal(settleHand(hand([c('10'), c('2'), c('K')], 25), dealerBust).result, 'lose');
});

test('doubled and split hands settle against their full wager', () => {
  const doubled = hand([c('5'), c('6'), c('10')], 50, { doubled: true });
  const outcome = settleHand(doubled, [c('10'), c('8')]);
  assert.equal(outcome.result, 'win');
  assert.equal(outcome.returnAmount, 100);
  assert.equal(outcome.net, 50);
});

test('insurance pays 2:1 on dealer natural and loses otherwise', () => {
  assert.deepEqual(settleInsurance(12.5, [c('A'), c('K')]), { result: 'win', returnAmount: 37.5, net: 25 });
  assert.deepEqual(settleInsurance(12.5, [c('A'), c('9')]), { result: 'lose', returnAmount: 0, net: -12.5 });
  assert.deepEqual(settleInsurance(0, [c('A'), c('K')]), { result: 'none', returnAmount: 0, net: 0 });
});

test('chip decomposition is complete, greedy and bounded by table denominations', () => {
  assert.deepEqual(CHIP_DENOMINATIONS, [5, 25, 100, 500, 1000]);
  assert.deepEqual(chipsForAmount(0), []);
  assert.deepEqual(chipsForAmount(5), [5]);
  assert.deepEqual(chipsForAmount(125), [100, 25]);
  assert.deepEqual(chipsForAmount(2680), [1000, 1000, 500, 100, 25, 25, 25, 5]);
  assert.equal(chipsForAmount(4995).reduce((sum, value) => sum + value, 0), 4995);
  assert.deepEqual(chipsForAmount(4.99), []);
  assert.deepEqual(chipsForAmount(-20), []);
});

test('wager validation and accessible labels are sensible', () => {
  assert.equal(isValidBet(5, 5), true);
  assert.equal(isValidBet(10, 5), false);
  assert.equal(isValidBet(4, 5000), false);
  assert.equal(isValidBet(5005, 6000), false);
  assert.equal(isValidBet(5000, 5000), true);
  assert.equal(isValidBet(25.5, 5000), false);
  assert.equal(handLabel([c('A'), c('6')]), 'SOFT 17');
  assert.equal(handLabel([c('10'), c('6')]), '16');
  assert.equal(handLabel([c('10'), c('6'), c('K')]), 'BUST · 26');
  assert.equal(handLabel([c('A'), c('K')]), 'BLACKJACK');
  assert.equal(handLabel([c('10'), c('K')], { hideHole: true }), '10 + ?');
});
