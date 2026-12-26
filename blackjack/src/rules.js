/**
 * SALON 21 — pure blackjack rules.
 *
 * No DOM, no Three.js, no timers. Everything here is deterministic given a shoe
 * and is covered by the node test suite in ../tests/rules.test.mjs.
 */

export const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
export const SUITS = ['spades', 'hearts', 'diamonds', 'clubs'];
export const RED_SUITS = new Set(['hearts', 'diamonds']);
export const SUIT_GLYPHS = { spades: '♠', hearts: '♥', diamonds: '♦', clubs: '♣' };

export const DECKS = 6;
export const STARTING_BANKROLL = 2500;
export const MIN_BET = 5;
export const MAX_BET = 5000;
export const MAX_HANDS = 4;
export const CHIP_DENOMINATIONS = [5, 25, 100, 500, 1000];
export const RESHUFFLE_AT = 78;

export function rankValue(rank) {
  if (rank === 'A') return 11;
  if (rank === 'K' || rank === 'Q' || rank === 'J' || rank === '10') return 10;
  return Number(rank);
}

/**
 * A six-deck shoe, shuffled with Fisher–Yates. `rng` must return [0, 1).
 */
export function createShoe(decks = DECKS, rng = Math.random) {
  const cards = [];
  let uid = 0;
  for (let deck = 0; deck < decks; deck += 1) {
    for (const suit of SUITS) {
      for (const rank of RANKS) {
        cards.push({
          id: `${deck}-${suit}-${rank}-${uid}`,
          uid: uid++,
          rank,
          suit,
          value: rankValue(rank),
        });
      }
    }
  }
  for (let i = cards.length - 1; i > 0; i -= 1) {
    const j = Math.min(i, Math.floor(rng() * (i + 1)));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

/**
 * Best blackjack total. Aces count 11 when possible, otherwise 1.
 * `soft` means an ace is still being counted as 11 without busting.
 */
export function handValue(cards) {
  let total = 0;
  let softAces = 0;
  for (const card of cards) {
    if (card.rank === 'A') {
      total += 11;
      softAces += 1;
    } else {
      total += card.value ?? rankValue(card.rank);
    }
  }
  while (total > 21 && softAces > 0) {
    total -= 10;
    softAces -= 1;
  }
  return {
    total,
    soft: softAces > 0 && total <= 21,
    busted: total > 21,
    softAces,
  };
}

export function isDealerNatural(cards) {
  return cards.length === 2 && handValue(cards).total === 21;
}

export function isNatural(hand) {
  return Boolean(hand) && !hand.fromSplit && hand.cards.length === 2 && handValue(hand.cards).total === 21;
}

/** Dealer stands on every 17, including soft 17. */
export function shouldDealerHit(cards) {
  return handValue(cards).total < 17;
}

/** US peek rule: the dealer checks for blackjack with an ace or ten showing. */
export function dealerShouldPeek(cards) {
  if (!cards.length) return false;
  const up = cards[0];
  return up.rank === 'A' || up.value === 10;
}

export function canHitHand(hand) {
  return Boolean(hand) && hand.status === 'active' && hand.cards.length >= 2;
}

/** Double on any first two cards; double after split is allowed. */
export function canDoubleHand(hand, bankroll) {
  return canHitHand(hand) && hand.cards.length === 2 && bankroll >= hand.bet;
}

/**
 * Split equal blackjack values (so K + Q may be split), up to four hands.
 * Split aces receive one card each and cannot be split again.
 */
export function canSplitHand(hand, handCount, bankroll) {
  if (!canHitHand(hand) || hand.cards.length !== 2 || handCount >= MAX_HANDS) return false;
  if (hand.splitAces) return false;
  const [a, b] = hand.cards;
  return (a.value ?? rankValue(a.rank)) === (b.value ?? rankValue(b.rank)) && bankroll >= hand.bet;
}

/**
 * Settle one hand against the dealer. `hand.bet` is the total wager on the
 * hand at settlement time (already doubled if the player doubled).
 * Returns the amount returned to the bankroll (stake included) and net profit.
 */
export function settleHand(hand, dealerCards) {
  const player = handValue(hand.cards);
  const dealer = handValue(dealerCards);
  const dealerNatural = isDealerNatural(dealerCards);
  const natural = isNatural(hand);
  let result;

  if (player.busted) {
    result = 'lose';
  } else if (natural) {
    result = dealerNatural ? 'push' : 'blackjack';
  } else if (dealerNatural) {
    result = 'lose';
  } else if (dealer.busted) {
    result = 'win';
  } else if (player.total > dealer.total) {
    result = 'win';
  } else if (player.total === dealer.total) {
    result = 'push';
  } else {
    result = 'lose';
  }

  let returnAmount = 0;
  if (result === 'blackjack') returnAmount = hand.bet * 2.5;
  else if (result === 'win') returnAmount = hand.bet * 2;
  else if (result === 'push') returnAmount = hand.bet;

  return {
    result,
    returnAmount,
    net: returnAmount - hand.bet,
    playerTotal: player.total,
    dealerTotal: dealer.total,
  };
}

/**
 * Insurance pays 2:1 when the dealer has a natural. The returned `returnAmount`
 * includes the original insurance stake.
 */
export function settleInsurance(insuranceBet, dealerCards) {
  if (!insuranceBet) return { result: 'none', returnAmount: 0, net: 0 };
  const won = isDealerNatural(dealerCards);
  return {
    result: won ? 'win' : 'lose',
    returnAmount: won ? insuranceBet * 3 : 0,
    net: won ? insuranceBet * 2 : -insuranceBet,
  };
}

/**
 * Split one hand into two. The caller is responsible for dealing the two new
 * cards afterwards. Returns the two hands (mutates the original hand cards).
 */
export function splitHandInto(hand, newId) {
  const [first, second] = hand.cards;
  const isAces = first.rank === 'A' && second.rank === 'A';
  hand.cards = [first];
  hand.natural = false;
  hand.fromSplit = true;
  hand.splitAces = isAces;
  hand.status = 'active';

  const split = {
    id: newId,
    cards: [second],
    bet: hand.bet,
    status: 'active',
    result: null,
    returnAmount: 0,
    net: 0,
    doubled: false,
    fromSplit: true,
    splitAces: isAces,
  };

  if (isAces) {
    hand.status = 'stand';
    split.status = 'stand';
  }

  return split;
}

/** Convert a wager into a high-to-low chip stack. Cents are ignored. */
export function chipsForAmount(amount) {
  let remaining = Math.max(0, Math.floor(Number(amount) || 0));
  const chips = [];
  for (const denomination of [...CHIP_DENOMINATIONS].sort((a, b) => b - a)) {
    while (remaining >= denomination) {
      chips.push(denomination);
      remaining -= denomination;
    }
  }
  return chips;
}

/** Validate a wager against the table limits and the player's bankroll. */
export function isValidBet(amount, bankroll) {
  return Number.isFinite(amount) && Number.isInteger(amount) && amount >= MIN_BET && amount <= MAX_BET && amount <= bankroll;
}

/** Simple, readable label for an in-progress hand. */
export function handLabel(cards, { hideHole = false } = {}) {
  if (hideHole && cards.length >= 2) {
    const visible = handValue([cards[0]]).total;
    return `${visible} + ?`;
  }
  const value = handValue(cards);
  if (value.busted) return `BUST · ${value.total}`;
  if (value.total === 21 && cards.length === 2) return 'BLACKJACK';
  return value.soft ? `SOFT ${value.total}` : `${value.total}`;
}
